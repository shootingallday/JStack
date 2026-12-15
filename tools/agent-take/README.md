# Agent Take

Record a short browser flow or one app window, or edit an existing local
video. The recorder writes files locally. It does not install anything,
upload clips or start recording when you set up the kit.

## Requirements

- All modes: Node.js 22+ and a recent FFmpeg build with `ffmpeg` (including
  `libx264`) and `ffprobe` on your PATH.
- Browser only: Google Chrome and `playwright-core` in the project containing
  your steps file. If needed, run `npm install --save-dev playwright-core`
  **in that project**. For another compatible Chromium build, pass
  `--chrome <path-to-executable>`. The browser runs headless with a fresh
  profile. It does not use your open tabs or desktop.
- Window only: see the platform requirements below.

Replace `<kit>` with the path to the kit. You can run these commands from
any folder. Inputs and outputs are relative to your current folder. Each
output folder must be new.

## Record a browser flow

For a local example, save this as `page.html`:

```html
<button onclick="this.textContent='Saved'">Save</button>
```

Save the following as `steps.mjs`:

```js
export default async ({ page, click, point, wait }) => {
  await click('button')
  await point(page.getByText('Saved'), 'Saved', 'The label changed', 'spotlight')
  await wait(1000)
}
```

```sh
node "<kit>/tools/agent-take/agent-take.mjs" browser page.html steps.mjs take --stills
```

You can replace the HTML path with an HTTP or HTTPS URL. **Only run trusted
steps.** The module runs as Node.js code and its actions on the site are
real. Use test data. Only the first tab is recorded.

Use Playwright's `page` for checks. The helpers include `click(selectorOrLocator)`,
`type(text)` in the focused field, `move(x, y)` and `scroll(pixels)` in CSS
pixels, and `wait(ms)`. The default `--size 2560x1440 --scale 2` records a
1280×720 layout at double density. Use `--scale 1` for a full-width layout.

`mark('Saved')` adds a timestamp. `await point(target, title, text, style, duration)`
also measures the visible part of a selector or locator. The highlight stays
at those coordinates for the specified seconds (default 2.5) or until the
next mark or cut.

## Record one window

Get permission first. Supply the numeric ID of the **app window**, not a
display or process ID. The example records for 12 seconds. Keep the window
at a fixed size and drive the app separately. There is no full-screen fallback.

```sh
node "<kit>/tools/agent-take/agent-take.mjs" window <window-id> 12 window-take
```

- Windows: a non-minimized HWND and Windows PowerShell with permission to run
  the bundled script. Some GPU-rendered apps do not support PrintWindow.
- macOS 15+: a CGWindowID, Swift with the macOS 15+ SDK and Screen Recording
  permission for the calling host. The helper uses ScreenCaptureKit.
- Linux: an X11 window ID, `xwininfo` and FFmpeg with `x11grab`. Set `DISPLAY`
  to an isolated X display such as Xvfb. Keep the window unobstructed.

## Edit and review

```sh
node "<kit>/tools/agent-take/agent-take.mjs" review existing.mp4 edit --notes edits.json --inline --stills
```

All three modes accept these options. Use original seconds for times and
`[left, top, width, height]` in video pixels for rectangles. Example for a
clip longer than six seconds:

```json
{
  "marks": [{"at": 1, "title": "Saved", "box": [40, 60, 200, 80], "style": "arrow"}],
  "masks": [[10, 20, 110, 35]],
  "cuts": [[4, 6]]
}
```

Marks can include `text`, `duration` and a style of `box`, `arrow` or
`spotlight`. Use ordered, non-overlapping cuts. Marks inside cuts disappear.
Later marks move with the edit. Masks black out fixed rectangles throughout
the export. They **do not** protect originals, temporary captures or notes.
An abrupt process kill can leave raw files in the system temp folder.

- `clean.mp4`: silent 60 fps video without callouts. `--stills` adds one
  PNG per remaining mark from the edited, masked video.
- `review.html`: open alongside the video. Click to play or pause. Use
  arrow keys to step a frame. Switch from Clean to Guided for highlights
  or Explained for captions. `--inline` embeds a copy of the video so the
  review can travel alone.
- `report.json`: dimensions, timing, marks and warnings. Watch the clip
  before sharing. Check for black frames and unintended pauses. Repeated
  frames cannot restore missed motion.

## Test locally

Run `node --test "<kit>/test/agent-take.test.mjs"` for dependency-free checks.
Set the environment variable `AGENT_TAKE_TEST` to `review` for an additional
FFmpeg test or `browser` for both media and headless playback tests. Run the
latter from a project with `playwright-core` and installed Chrome. Tests do
not record the desktop.
