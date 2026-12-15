import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { setTimeout as wait } from "node:timers/promises";

const help = `node <kit>/tools/agent-take/agent-take.mjs <command>
  browser <url-or-html> <steps.mjs> <new-folder> [--size 2560x1440] [--scale 2] [--chrome <executable>]
  window <window-id> <seconds> <new-folder>
  review <local-video> <new-folder>

All commands: [--notes edits.json] [--stills] [--inline]
Output: silent clean.mp4, interactive review.html and report.json.
--stills saves one PNG per mark. --inline embeds the MP4 in the review.

Requires ffmpeg with libx264 and ffprobe. Browser capture uses headless Chrome
and playwright-core installed in the steps project. Only use trusted steps.
Window capture needs permission and a numeric application window ID, not a
display number. On Linux, use an isolated X11 display. See README.md.`;

function usage(message) {
  throw Object.assign(new Error(message + "\n" + help), { code: "ERR_PARSE_ARGS" });
}

function command(program, args, cwd, timeout) {
  return execFileSync(program, args, {
    cwd,
    windowsHide: true,
    timeout,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 16 << 20,
  });
}

function ffmpeg(dir, args, timeout) {
  return command("ffmpeg", ["-nostdin", "-hide_banner", "-v", "error", "-xerror", "-n", ...args], dir, timeout);
}

function checkEncoder(dir) {
  command("ffprobe", ["-version"]);
  ffmpeg(dir, ["-f", "lavfi", "-i", "color=s=16x16", "-frames:v", "1", "-c:v", "libx264", "-f", "null", "-"]);
}

const codec = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart"];
function probe(file) {
  const info = JSON.parse(
    command("ffprobe", [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height,duration,avg_frame_rate,nb_frames:format=duration",
      "-of",
      "json",
      file,
    ]),
  );
  const stream = info.streams[0];
  if (!stream) throw new Error("No video stream");
  const [n, d] = stream.avg_frame_rate.split("/").map(Number);
  return {
    width: stream.width,
    height: stream.height,
    seconds: Number(stream.duration ?? info.format.duration),
    fps: n / d,
    frames: Number(stream.nb_frames),
  };
}

const positive = (x) => Number.isFinite(x) && x > 0;
const time = (x) => Number.isFinite(x) && x >= 0;
function validate(data, width = Infinity, height = Infinity, seconds = Infinity) {
  const rect = (b) =>
    Array.isArray(b) &&
    b.length === 4 &&
    b.every(Number.isInteger) &&
    b[0] >= 0 &&
    b[1] >= 0 &&
    b[2] > 0 &&
    b[3] > 0 &&
    b[0] + b[2] <= width &&
    b[1] + b[3] <= height;
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    Object.keys(data).some((k) => !["marks", "masks", "cuts"].includes(k))
  )
    throw new Error("Expected an object with marks, masks or cuts");
  const { marks = [], masks = [], cuts = [] } = data;
  if (!Array.isArray(masks) || !masks.every(rect)) throw new Error("Mask must be inside the video in whole pixels");
  if (
    !Array.isArray(cuts) ||
    !cuts.every(
      (c, i) =>
        Array.isArray(c) &&
        c.length === 2 &&
        time(c[0]) &&
        positive(c[1]) &&
        c[1] > c[0] &&
        c[1] <= seconds &&
        (!i || cuts[i - 1][1] <= c[0]),
    )
  )
    throw new Error("Use ordered, non-overlapping cuts within the recording");
  if (
    !Array.isArray(marks) ||
    !marks.every(
      (m) =>
        m &&
        time(m.at) &&
        m.at < seconds &&
        typeof m.title === "string" &&
        m.title.trim() &&
        (m.text === undefined || typeof m.text === "string") &&
        (m.box === undefined || rect(m.box)) &&
        (m.duration === undefined || positive(m.duration)) &&
        (m.style === undefined || ["box", "arrow", "spotlight"].includes(m.style)),
    )
  )
    throw new Error("Invalid mark: check time, title, text, box, style and duration");
  return { marks, masks, cuts };
}

function timeline({ marks, cuts }) {
  return marks
    .filter((m) => !cuts.some(([a, b]) => m.at >= a && m.at < b))
    .map((m) => {
      const removed = cuts.reduce((t, [a, b]) => t + (b <= m.at ? b - a : 0), 0);
      const next = cuts.find(([a]) => a > m.at)?.[0] ?? Infinity;
      return { ...m, at: Math.round((m.at - removed) * 1000) / 1000, duration: Math.min(m.duration ?? 2.5, next - m.at) };
    })
    .sort((a, b) => a.at - b.at);
}

function movie(file) {
  return { ...probe(file), input: ["-noautorotate", "-i", file] };
}

function sequence(dir, frames, end, width, height) {
  if (frames[0] !== 0) throw new Error("Missing first frame");
  const parts = frames.flatMap((tick, i) => [
    "file " + tick + ".jpg",
    "option framerate 60",
    "duration " + ((frames[i + 1] ?? end) - tick) / 60,
  ]);
  parts.push("file " + frames.at(-1) + ".jpg", "option framerate 60");
  writeFileSync(join(dir, "frames.txt"), parts.join("\n") + "\n");
  return { width, height, seconds: end / 60, end, input: ["-f", "concat", "-safe", "0", "-i", "frames.txt"] };
}

function captureWindow(id, duration, dir) {
  const seconds = Number(duration);
  const handle = Number(id);
  if (
    !/^(?:\d+|0x[\da-f]+)$/i.test(id) ||
    !Number.isSafeInteger(handle) ||
    handle < 1 ||
    handle > 0xffffffff ||
    !positive(seconds)
  )
    usage("Use a positive window ID and duration");
  checkEncoder(dir);
  const file = join(dir, "window.mp4");
  const timeout = Math.ceil(seconds * 1000) + 45000;
  if (process.platform === "darwin") {
    command("swift", [join(import.meta.dirname, "agent-take.swift"), String(handle), String(seconds), file], dir, timeout);
  } else if (process.platform === "win32") {
    const end = Math.ceil(seconds * 60);
    command(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-File", join(import.meta.dirname, "agent-take-window.ps1"), String(handle), String(end)],
      dir,
      timeout,
    );
    const frames = readdirSync(dir)
      .filter((name) => /^\d+\.jpg$/.test(name))
      .map((name) => parseInt(name, 10))
      .sort((a, b) => a - b);
    const { width, height } = probe(join(dir, "0.jpg"));
    return { ...sequence(dir, frames, end, width, height), windowSamples: frames.length };
  } else if (process.platform === "linux") {
    if (!process.env.DISPLAY) throw new Error("Set DISPLAY to an isolated X11 display");
    const tree = command("xwininfo", ["-tree", "-id", String(handle)]);
    const root = tree.match(/Root window id: (0x[\da-f]+)/i)?.[1];
    if (!root || Number(root) === handle) throw new Error("Select an app window, not the root display");
    ffmpeg(
      dir,
      [
        "-f",
        "x11grab",
        "-window_id",
        String(handle),
        "-draw_mouse",
        "0",
        "-framerate",
        "60",
        "-i",
        process.env.DISPLAY,
        "-t",
        String(seconds),
        "-vf",
        "pad=ceil(iw/2)*2:ceil(ih/2)*2",
        "-r",
        "60",
        ...codec,
        file,
      ],
      timeout,
    );
  } else throw new Error("Window capture supports Windows, macOS and Linux X11");
  const info = movie(file);
  if (!positive(info.seconds) || info.seconds < seconds - 0.25) throw new Error("Window recording ended early");
  return info;
}

function pointer() {
  if (window !== top) return;
  const host = document.createElement("div");
  host.style.cssText =
    "all:initial;position:fixed;z-index:2147483647;left:0;top:0;pointer-events:none;transform:translate(-100px,-100px);will-change:transform";
  host.setAttribute("aria-hidden", "true");
  const layer = host.attachShadow({ mode: "closed" });
  layer.innerHTML = `<svg width="25" height="30" viewBox="-2 -2 25 30" style="display:block;filter:drop-shadow(0 1px 2px #0009)">
    <path d="M0 0L19 14L10.6 15.2L6 23Z" stroke="#17181b" stroke-width="1.7" stroke-linejoin="round" fill="white"/></svg>
    <div style="position:absolute;top:-19px;left:-19px;width:36px;height:36px;border:3px solid #68caff;background:#4faaff44;border-radius:50%;opacity:0"></div>`;
  const position = (e) => {
    if (!host.isConnected) document.documentElement.append(host);
    host.style.transform = "translate3d(" + (e.clientX - 2) + "px," + (e.clientY - 2) + "px,0)";
  };
  window.addEventListener("pointermove", position, true);
  window.addEventListener(
    "pointerdown",
    (e) => {
      position(e);
      layer.lastElementChild.animate(
        [
          { opacity: 1, transform: "scale(.45)" },
          { opacity: 0, transform: "scale(1.35)" },
        ],
        360,
      );
      layer.firstElementChild.animate([{ transform: "scale(1)" }, { transform: "scale(.82)" }, { transform: "scale(1)" }], 180);
    },
    true,
  );
}

async function captureBrowser(source, script, options, dir, edits) {
  const [width, height] = (options.size ?? "2560x1440").split("x").map(Number);
  const scale = Number(options.scale ?? 2);
  if (
    !/^\d+x\d+$/.test(options.size ?? "2560x1440") ||
    !positive(scale) ||
    ![width, height].every((n) => positive(n) && n % 2 === 0 && Number.isInteger(n / scale))
  )
    usage("Use even WIDTHxHEIGHT and a scale that divides both dimensions");
  const steps = resolve(script);
  const require = createRequire(steps);
  let driver;
  try {
    driver = require.resolve("playwright-core");
  } catch (error) {
    if (error.code !== "MODULE_NOT_FOUND") throw error;
    throw new Error("Browser capture requires playwright-core in the project containing the steps file. See README.md.");
  }
  const { chromium } = require(driver);
  checkEncoder(dir);
  const { default: run } = await import(pathToFileURL(steps).href);
  if (typeof run !== "function") throw new Error("Export a default async function from the steps file");
  const url = /^https?:\/\//.test(source) ? source : pathToFileURL(resolve(source)).href;
  const viewport = { width: width / scale, height: height / scale };
  const frames = [],
    motion = [];
  const browser = await chromium.launch({
    ...(options.chrome ? { executablePath: resolve(options.chrome) } : { channel: "chrome" }),
    headless: true,
    args: ["--force-device-scale-factor=" + scale, "--mute-audio"],
  });
  try {
    const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
    page.setDefaultTimeout(10000);
    await page.addInitScript(pointer);
    const response = await page.goto(url);
    if (response && !response.ok()) throw new Error("Page returned HTTP " + response.status());
    await page.evaluate(() => document.fonts.ready.then(() => true));
    let x = Math.round(viewport.width * 0.8),
      y = Math.round(viewport.height * 0.8);
    await page.mouse.move(x, y);
    const session = await page.context().newCDPSession(page);
    const first = Promise.withResolvers();
    let start, failure;
    const elapsed = () => Date.now() / 1000 - start;
    const capture = ({ data, metadata, sessionId }) => {
      session.send("Page.screencastFrameAck", { sessionId }).catch((e) => {
        failure = e;
      });
      if (failure) return;
      try {
        start ??= metadata.timestamp;
        const tick = Math.round((metadata.timestamp - start) * 60);
        if (frames.length && tick <= frames.at(-1)) return;
        writeFileSync(join(dir, tick + ".jpg"), Buffer.from(data, "base64"));
        frames.push(tick);
        first.resolve();
      } catch (e) {
        failure = e;
        first.reject(e);
      }
    };
    session.on("Page.screencastFrame", capture);
    await session.send("Page.startScreencast", {
      format: "jpeg",
      quality: 90,
      maxWidth: width,
      maxHeight: height,
      everyNthFrame: 1,
    });
    await Promise.race([
      first.promise,
      wait(5000, null, { ref: false }).then(() => {
        throw new Error("No browser frames");
      }),
    ]);
    const mark = (title, details = {}) => {
      const item = { ...details, title, at: elapsed() };
      validate({ marks: [item] }, width, height);
      edits.marks.push(item);
    };
    const point = async (target, title, text, style = "box", duration = 2.5) => {
      const el = typeof target === "string" ? page.locator(target) : target;
      await el.waitFor({ state: "visible" });
      const bounds = await el.boundingBox();
      if (!bounds) throw new Error("Missing annotation target: " + target);
      const { x, y, width: w, height: h } = bounds;
      const left = Math.max(0, Math.floor(x * scale));
      const top = Math.max(0, Math.floor(y * scale));
      const right = Math.min(width, Math.ceil((x + w) * scale));
      const bottom = Math.min(height, Math.ceil((y + h) * scale));
      if (right <= left || bottom <= top) throw new Error("Outside viewport: " + target);
      mark(title, { text, box: [left, top, right - left, bottom - top], style, duration });
    };
    const move = async (toX, toY, ms = 330 + Math.hypot(toX - x, toY - y) * 0.56) => {
      if (![toX, toY].every(Number.isFinite) || !positive(ms)) throw new Error("Invalid move");
      const before = elapsed();
      const start = performance.now();
      const fromX = x,
        fromY = y;
      for (;;) {
        const t = Math.min(1, (performance.now() - start) / ms);
        const f = t * t * (3 - 2 * t);
        x = fromX + (toX - fromX) * f;
        y = fromY + (toY - fromY) * f;
        await page.mouse.move(x, y);
        if (t === 1) break;
        await wait(3);
      }
      motion.push([before, elapsed()]);
    };
    const click = async (selector) => {
      const el = typeof selector === "string" ? page.locator(selector) : selector;
      await el.scrollIntoViewIfNeeded();
      const box = await el.boundingBox();
      if (!box) throw new Error("No visible target: " + selector);
      await move(box.x + box.width / 2, box.y + box.height / 2);
      await wait(130);
      await el.click({ delay: 80 });
      await wait(300);
    };
    const type = async (text) => {
      for (const ch of text) {
        await page.keyboard.type(ch);
        await wait(/[.,!?]/.test(ch) ? 180 : ch === " " ? 102 : 66);
      }
    };
    const scroll = async (pixels, ms = 650) => {
      const start = performance.now();
      if (!Number.isFinite(pixels) || !positive(ms)) throw new Error("Invalid scroll");
      let sent = 0;
      do {
        const t = Math.min(1, (performance.now() - start) / ms);
        const target = Math.round(pixels * t * t * (3 - 2 * t));
        if (target !== sent) await page.mouse.wheel(0, target - sent);
        sent = target;
        if (t === 1) break;
        await wait(5);
      } while (true);
    };

    await wait(450);
    await run({ page, click, move, scroll, type, mark, point, wait });
    await wait(900);
    session.off("Page.screencastFrame", capture);
    await session.send("Page.stopScreencast");
    if (failure) throw failure;
    const end = Math.max(frames.at(-1) + 1, Math.round(elapsed() * 60));
    return { ...sequence(dir, frames, end, width, height), motion };
  } finally {
    await browser.close();
  }
}

function verify(dir, source, cuts, marks) {
  const video = join(dir, "clean.mp4");
  const info = probe(video);
  const { width, height, seconds, frames } = info;
  const expected = source.seconds - cuts.reduce((sum, [a, b]) => sum + b - a, 0);
  if (
    !positive(seconds) ||
    !positive(frames) ||
    info.fps !== 60 ||
    Math.abs(seconds - expected) > 0.15 ||
    width !== source.width + (source.width % 2) ||
    height !== source.height + (source.height % 2)
  )
    throw new Error(
      "Expected " +
        source.width +
        "x" +
        source.height +
        " for " +
        expected.toFixed(2) +
        " seconds, got " +
        JSON.stringify(info),
    );
  const changes = ffmpeg(dir, [
    "-i",
    video,
    "-vf",
    "scale=960:-2,blackdetect=d=0.5:pix_th=0.015:pic_th=0.998,metadata=mode=print:file=black.txt,mpdecimate",
    "-fps_mode",
    "passthrough",
    "-f",
    "framecrc",
    "-",
  ]);
  const times = changes
    .split("\n")
    .filter((line) => line.startsWith("0,"))
    .map((line) => Number(line.split(",")[2]) / 60);
  const warnings = [];
  const dark = readFileSync(join(dir, "black.txt"), "utf8");
  for (const match of dark.matchAll(/lavfi\.black_start=([\d.]+)(?:[\s\S]*?lavfi\.black_end=([\d.]+)|[\s\S]*$)/g)) {
    if (Number(match[2] ?? seconds) - Number(match[1]) >= 0.5) warnings.push("Near-black video at " + match[1] + "s");
  }
  let longestHold = 0;
  for (const [i, t] of times.entries()) longestHold = Math.max(longestHold, (times[i + 1] ?? seconds) - t);
  if (longestHold >= 3) warnings.push("Check " + longestHold.toFixed(1) + "s without visible change");
  if (times.length < 2) warnings.push("No visible motion detected");
  if (source.windowSamples < source.end)
    warnings.push(source.end - source.windowSamples + " of " + source.end + " source frames repeated during window capture");
  if (source.fps < 50) warnings.push("Original averages " + source.fps.toFixed(1) + " fps; extra frames repeat");
  const moves = source.motion
    ?.filter(([a, b]) => b - a >= 0.4 && !cuts.some(([s, e]) => s < b && e > a))
    .map(([a, b]) => {
      const offset = cuts.reduce((t, [s, e]) => t + (e <= a ? e - s : 0), 0);
      return {
        at: +(a - offset).toFixed(2),
        changesPerSecond: Math.round(times.filter((t) => t >= a - offset && t < b - offset).length / (b - a)),
      };
    });
  for (const move of moves ?? [])
    if (move.changesPerSecond < 50)
      warnings.push("Check motion at " + move.at + "s: about " + move.changesPerSecond + " visible changes/s");
  return { ...info, windowSamples: source.windowSamples, marks, moves, warnings };
}

function finish(dir, source, edits, out, options) {
  const { width, height, seconds, input } = source;
  if (!positive(seconds) || !positive(width) || !positive(height))
    throw new Error("Need video with known dimensions and duration");
  const { masks, cuts } = validate(edits, width, height, seconds);
  const filters = [
    "setpts=PTS-STARTPTS",
    "fps=60",
    ...masks.map(([x, y, w, h]) => "drawbox=x=" + x + ":y=" + y + ":w=" + w + ":h=" + h + ":c=black:t=fill"),
  ];
  if (source.end) filters.push("trim=end_frame=" + source.end);
  if (cuts.length)
    filters.push(
      "select='not(" + cuts.map(([a, b]) => "gte(t," + a + ")*lt(t," + b + ")").join("+") + ")'",
      "setpts=N/(60*TB)",
    );
  filters.push("pad=ceil(iw/2)*2:ceil(ih/2)*2");
  ffmpeg(dir, [
    ...input,
    "-map",
    "0:v:0",
    "-map_metadata",
    "-1",
    "-map_chapters",
    "-1",
    "-vf",
    filters.join(","),
    "-r",
    "60",
    ...codec,
    "clean.mp4",
  ]);
  const report = verify(dir, source, cuts, timeline(edits));
  const files = ["clean.mp4", "report.json", "review.html"];
  if (options.stills)
    for (const [i, mark] of report.marks.entries()) {
      const frame = Math.min(report.frames - 1, Math.floor(mark.at * 60));
      mark.still = "moment-" + String(i + 1).padStart(2, "0") + ".png";
      ffmpeg(dir, ["-ss", String(frame / 60), "-i", "clean.mp4", "-frames:v", "1", mark.still]);
      files.push(mark.still);
    }
  const template = readFileSync(join(import.meta.dirname, "agent-take.html"), "utf8");
  const src = options.inline ? "data:video/mp4;base64," + readFileSync(join(dir, "clean.mp4"), "base64") : "clean.mp4";
  const html = template
    .replace("VIDEO_SOURCE", () => src)
    .replace("REPORT_JSON", () => JSON.stringify(report).replaceAll("<", "\\u003c"));
  writeFileSync(join(dir, "review.html"), html);
  writeFileSync(join(dir, "report.json"), JSON.stringify(report, null, 2) + "\n");
  for (const name of files) copyFileSync(join(dir, name), join(out, name));
  console.log(JSON.stringify({ output: out, ...report }, null, 2));
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes("--help") || args.includes("-h")) return console.log(help);
  const { positionals, values } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      chrome: { type: "string" },
      size: { type: "string" },
      scale: { type: "string" },
      notes: { type: "string" },
      inline: { type: "boolean" },
      stills: { type: "boolean" },
    },
  });
  const [mode, target, param] = positionals;
  if (
    !["browser", "window", "review"].includes(mode) ||
    positionals.includes("") ||
    positionals.length !== (mode === "review" ? 3 : 4) ||
    Object.values(values).includes("") ||
    (mode !== "browser" && (values.size || values.scale || values.chrome))
  )
    usage("Check command and arguments");
  const out = resolve(positionals.at(-1));
  const edits = validate(values.notes ? JSON.parse(readFileSync(values.notes, "utf8")) : {});
  mkdirSync(dirname(out), { recursive: true, mode: 0o700 });
  mkdirSync(out, { mode: 0o700 });
  let dir;
  let complete = false;
  const cleanup = () => {
    if (dir) rmSync(dir, { recursive: true, force: true });
    if (!complete && !readdirSync(out).length) rmdirSync(out);
  };
  const interrupt = () => {
    cleanup();
    process.exit(1);
  };
  process.once("SIGINT", interrupt);
  process.once("SIGTERM", interrupt);
  try {
    dir = mkdtempSync(join(tmpdir(), "agent-take-"));
    let source;
    if (mode === "browser") source = await captureBrowser(target, param, values, dir, edits);
    else if (mode === "window") source = captureWindow(target, param, dir);
    else source = movie(resolve(target));
    finish(dir, source, edits, out, values);
    complete = true;
  } finally {
    process.off("SIGINT", interrupt);
    process.off("SIGTERM", interrupt);
    cleanup();
  }
}

main().catch((error) => {
  const missing = error.code === "ENOENT" && error.syscall?.startsWith("spawnSync");
  const reason = missing ? "Cannot find " + error.path + " on PATH. See README.md." : error.stderr?.toString().trim() || error.message;
  console.error("agent-take: " + reason);
  process.exitCode = error.code?.startsWith?.("ERR_PARSE_ARGS") ? 2 : 1;
});
