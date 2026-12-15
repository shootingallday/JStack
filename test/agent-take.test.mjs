import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { pathToFileURL } from 'node:url'

const cli = resolve(import.meta.dirname, '../tools/agent-take/agent-take.mjs')

function fixture(t, parent = tmpdir()) {
  const cwd = mkdtempSync(join(parent, 'take test-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const options = { cwd, windowsHide: true, stdio: 'pipe' }
  const run = (...args) => execFileSync(process.execPath, [cli, ...args], { ...options, encoding: 'utf8' })
  const write = (name, content) => writeFileSync(join(cwd, name), content)
  const read = name => readFileSync(join(cwd, name), 'utf8')
  return { cwd, options, run, write, read }
}

test('help and argument checks work outside the kit without media tools', t => {
  const { cwd, options, run } = fixture(t)
  const result = spawnSync(process.execPath, [cli, '--help'], { ...options, env: { PATH: '' }, encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /browser .*steps\.mjs/)
  assert.match(result.stdout, /window .*seconds/)
  assert.match(result.stdout, /review .*local-video/)
  assert.throws(() => run('window', '0', '1', 'clip'), /positive window ID/)
  assert.throws(() => run('browser', 'index.html', 'steps.mjs', 'clip', '--size', '321x240'), /even WIDTH/)
  assert.throws(() => run('review', 'input.mp4', 'clip', '--scale', '2'), /Check command/)
  assert.deepEqual(readdirSync(cwd), [])
})

test('invalid edits and existing destinations are rejected before capture', t => {
  const { cwd, run, read, write } = fixture(t)
  write('edits.json', JSON.stringify({ cuts: [[0, 2], [1, 3]] }))
  assert.throws(() => run('review', 'input.mp4', 'clip', '--notes', 'edits.json'), /non-overlapping/)
  assert.ok(!existsSync(join(cwd, 'clip')))
  mkdirSync(join(cwd, 'clip'))
  write('clip/clean.mp4', 'original')
  assert.throws(() => run('review', 'input.mp4', 'clip'), /EEXIST/)
  assert.equal(read('clip/clean.mp4'), 'original')
})

test('missing tools fail clearly without leaving an empty output folder', t => {
  const { cwd, options, write } = fixture(t)
  write('input.mp4', '')
  const result = spawnSync(process.execPath, [cli, 'review', 'input.mp4', 'clip'], {
    ...options, env: { PATH: '' }, encoding: 'utf8'
  })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /ffprobe on PATH/)
  assert.ok(!existsSync(join(cwd, 'clip')))
})

const media = process.env.AGENT_TAKE_TEST
if (media === 'review' || media === 'browser') {
  test('review cuts the timeline, removes audio and masks both the clip and the marked still', t => {
    const { cwd, options, run, read, write } = fixture(t)
    const ffmpeg = (...args) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', ...args], options)
    ffmpeg('-f', 'lavfi', '-i', 'color=white:s=160x90:r=30:d=2', '-f', 'lavfi', '-i', 'sine=duration=2', 'input.mp4')
    const title = '</script><script>unexpected()</script>'
    write('edits.json', JSON.stringify({
      masks: [[0, 0, 80, 90]],
      cuts: [[0.5, 1]],
      marks: [{ at: 0.7, title: 'Removed' }, { at: 1.25, title }]
    }))
    run('review', 'input.mp4', 'result', '--notes', 'edits.json', '--inline', '--stills')
    const report = JSON.parse(read('result/report.json'))
    assert.equal(report.seconds, 1.5)
    assert.equal(report.frames, 90)
    assert.equal(report.fps, 60)
    assert.deepEqual(report.marks, [{ at: 0.75, title, duration: 2.5, still: 'moment-01.png' }])
    const html = read('result/review.html')
    assert.ok(!html.includes(title))
    assert.ok(html.includes('data:video/mp4;base64,' + readFileSync(join(cwd, 'result/clean.mp4'), 'base64')))
    const streams = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'json', 'result/clean.mp4'], options)
    assert.deepEqual(JSON.parse(streams).streams, [{ codec_type: 'video' }])
    for (const name of ['clean.mp4', 'moment-01.png']) {
      const frame = ffmpeg('-i', 'result/' + name, '-frames:v', '1', '-pix_fmt', 'gray', '-f', 'rawvideo', '-')
      assert.ok(frame[40] < 5 && frame[120] > 250)
    }
  })
}

if (media === 'browser') {
  test('headless browser records a click and plays it back with the right highlight and caption', async t => {
    const { cwd, run, write, read } = fixture(t, process.cwd())
    write('page.html', '<button style="position:fixed;left:10px;top:20px;width:80px;height:30px" onclick="this.textContent=123">Go</button>')
    write('steps.mjs', `export default async ({ page, click, point }) => {
      await click("button")
      await page.getByText("123").waitFor()
      await point("button", "Result", "Updated", "spotlight")
    }`)
    run('browser', 'page.html', 'steps.mjs', 'result', '--size', '640x360', '--scale', '2')
    const report = JSON.parse(read('result/report.json'))
    assert.equal(report.width, 640)
    assert.equal(report.height, 360)
    assert.ok(report.frames > 60)
    assert.deepEqual(report.marks[0].box, [20, 40, 160, 60])
    assert.equal(report.marks[0].style, 'spotlight')
    const { chromium } = createRequire(join(cwd, 'steps.mjs'))('playwright-core')
    const browser = await chromium.launch({ channel: 'chrome', headless: true })
    try {
      const page = await browser.newPage()
      page.setDefaultTimeout(5000)
      await page.goto(pathToFileURL(join(cwd, 'result/review.html')).href)
      await page.getByRole('button', { name: 'Explained' }).click()
      await page.getByRole('button', { name: 'Play', exact: true }).click()
      await page.getByText('Updated').waitFor()
      assert.ok(await page.locator('#box.spotlight').isVisible())
      assert.ok(await page.locator('video').evaluate(video => video.currentTime > 0 && !video.error))
    } finally {
      await browser.close()
    }
  })
}
