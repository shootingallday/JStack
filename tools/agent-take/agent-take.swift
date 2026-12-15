import ScreenCaptureKit
import AVFoundation

func fail(_ reason: String) -> Never {
    FileHandle.standardError.write(Data((reason + "\n").utf8))
    exit(1)
}

final class Recording: NSObject, SCRecordingOutputDelegate {
    func recordingOutput(_ output: SCRecordingOutput, didFailWithError error: Error) {
        fail(error.localizedDescription)
    }

    func recordingOutputDidFinishRecording(_ output: SCRecordingOutput) {
        exit(0)
    }
}

guard CGPreflightScreenCaptureAccess() else {
    fail("This Mac cannot record windows from this host. Screen Recording permission is missing.")
}
let id = UInt32(CommandLine.arguments[1])
let seconds = Double(CommandLine.arguments[2])!
let content = try await SCShareableContent.excludingDesktopWindows(true, onScreenWindowsOnly: false)
guard let window = content.windows.first(where: { $0.windowID == id }) else {
    fail("No matching window")
}
let filter = SCContentFilter(desktopIndependentWindow: window)
let config = SCStreamConfiguration()
config.width = Int(filter.contentRect.width * CGFloat(filter.pointPixelScale))
config.height = Int(filter.contentRect.height * CGFloat(filter.pointPixelScale))
config.minimumFrameInterval = CMTime(value: 1, timescale: 60)
config.ignoreShadowsSingleWindow = true
config.capturesAudio = false
config.showsCursor = false
let stream = SCStream(filter: filter, configuration: config, delegate: nil)
let settings = SCRecordingOutputConfiguration()
settings.outputURL = URL(fileURLWithPath: CommandLine.arguments[3])
let delegate = Recording()
let output = SCRecordingOutput(configuration: settings, delegate: delegate)
try stream.addRecordingOutput(output)
stream.startCapture { error in
    if let error { fail(error.localizedDescription) }
    DispatchQueue.main.asyncAfter(deadline: .now() + seconds) {
        stream.stopCapture { error in
            if let error { fail(error.localizedDescription) }
        }
    }
}
try await Task.sleep(for: .seconds(seconds + 20))
fail("ScreenCaptureKit did not finish saving the clip")
