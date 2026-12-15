param([long]$WindowId, [int]$Frames)
$ErrorActionPreference = "Stop"
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;


public static class WindowRecorder {
    [DllImport("winmm")] static extern uint timeBeginPeriod(uint period);
    [DllImport("winmm")] static extern uint timeEndPeriod(uint period);
    [DllImport("user32")] static extern bool PrintWindow(IntPtr hwnd, IntPtr dc, uint flags);
    [DllImport("user32")] static extern bool GetWindowRect(IntPtr hwnd, out Rectangle rect);
    [DllImport("user32")] static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);
    [DllImport("user32")] static extern IntPtr GetDesktopWindow();
    [DllImport("user32")] static extern IntPtr GetShellWindow();
    [DllImport("user32")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr context);
    [DllImport("user32")] static extern bool IsIconic(IntPtr hwnd);

    static Rectangle Bounds(IntPtr hwnd, out uint pid) {
        Rectangle r;
        if (hwnd == GetDesktopWindow() || hwnd == GetShellWindow() || IsIconic(hwnd) ||
            GetWindowThreadProcessId(hwnd, out pid) == 0 || !GetWindowRect(hwnd, out r))
            throw new Exception("Choose one non-minimized application window.");
        return new Rectangle(0, 0, r.Width - r.X, r.Height - r.Y);
    }

    sealed class Frame : IDisposable {
        [DllImport("gdi32")] static extern IntPtr CreateCompatibleDC(IntPtr device);
        [DllImport("gdi32")] static extern IntPtr CreateDIBSection(IntPtr dc, int[] header, uint usage, out IntPtr bits, IntPtr section, uint offset);
        [DllImport("gdi32")] static extern IntPtr SelectObject(IntPtr dc, IntPtr bitmap);
        [DllImport("gdi32")] static extern bool DeleteObject(IntPtr bitmap);
        [DllImport("gdi32")] static extern bool DeleteDC(IntPtr dc);
        readonly IntPtr dc, surface;
        readonly Bitmap image;
        Task saving = Task.CompletedTask;

        public Frame(int width, int height) {
            dc = CreateCompatibleDC(IntPtr.Zero);
            var header = new int[] { 40, width, -height, 1 | (32 << 16), 0, 0, 0, 0, 0, 0 };
            IntPtr pixels;
            surface = CreateDIBSection(dc, header, 0, out pixels, IntPtr.Zero, 0);
            if (surface == IntPtr.Zero || SelectObject(dc, surface) == IntPtr.Zero)
                throw new Exception("Cannot allocate a window capture buffer.");
            image = new Bitmap(width, height, width * 4, PixelFormat.Format32bppRgb, pixels);
        }

        public void Capture(IntPtr hwnd) {
            saving.Wait();
            if (!PrintWindow(hwnd, dc, 2)) throw new Exception("Cannot capture this window.");
        }

        public void Save(int tick, ImageCodecInfo jpeg) {
            saving = Task.Run(() => {
                using (var settings = new EncoderParameters(1)) {
                    settings.Param[0] = new EncoderParameter(Encoder.Quality, 92L);
                    image.Save(tick + ".jpg", jpeg, settings);
                }
            });
        }

        public void Dispose() {
            try { saving.Wait(); }
            finally {
                image.Dispose();
                DeleteDC(dc);
                DeleteObject(surface);
            }
        }
    }

    public static void Record(IntPtr hwnd, int frames) {
        SetThreadDpiAwarenessContext(new IntPtr(-4));
        uint pid;
        var bounds = Bounds(hwnd, out pid);
        var jpeg = Array.Find(ImageCodecInfo.GetImageEncoders(), codec => codec.MimeType == "image/jpeg");
        using (var a = new Frame(bounds.Width, bounds.Height))
        using (var b = new Frame(bounds.Width, bounds.Height)) {
            bool fineTimer = timeBeginPeriod(1) == 0;
            try {
                a.Capture(hwnd);
                var next = a;
                var clock = new Stopwatch();
                int previous = -1;
                while (previous < frames - 1) {
                    uint current;
                    if (Bounds(hwnd, out current) != bounds || current != pid)
                        throw new Exception("The selected window changed or resized.");
                    next.Capture(hwnd);
                    clock.Start();
                    int tick = (int)Math.Round(clock.Elapsed.TotalSeconds * 60);
                    if (tick >= frames) break;
                    if (tick <= previous) {
                        Thread.Sleep(Math.Max(1, (int)((previous + 0.5) * 1000 / 60 - clock.Elapsed.TotalMilliseconds)));
                        continue;
                    }
                    next.Save(tick, jpeg);
                    next = next == a ? b : a;
                    previous = tick;
                }
            } finally {
                if (fineTimer) timeEndPeriod(1);
            }
        }
    }
}
'@
[WindowRecorder]::Record([IntPtr]$WindowId, $Frames)
