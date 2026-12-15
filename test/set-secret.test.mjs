import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { parseEnv } from 'node:util'

const cli = resolve(import.meta.dirname, '../tools/set-secret/set-secret.mjs')
const dummy = '  dummy #= $& "Ü" \\n  '
const read = file => readFileSync(file, 'utf8')

function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'set-secret-'))
  t.after(() => rmSync(home, { recursive: true, force: true }))
  const project = join(home, 'new project')
  mkdirSync(project)
  const file = join(home, 'delivery file')
  writeFileSync(file, dummy + '\r\n')
  const target = join(project, '.env')
  const options = {
    cwd: project, encoding: 'utf8', windowsHide: true,
    env: { HOME: home, USERPROFILE: home, PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, GIT_CONFIG_NOSYSTEM: '1' }
  }
  function run(...args) {
    const result = spawnSync(process.execPath, [cli, ...args], options)
    assert.ifError(result.error)
    assert.doesNotMatch(result.stdout + result.stderr, /dummy|delivery file|old-value/)
    return result
  }
  const save = () => run('API_KEY', '--file', file)
  return { home, project, file, target, options, run, save }
}

test('the project receives the exact value without exposing it or consuming the delivery file', t => {
  const { project, file, target, options, save } = fixture(t)
  const result = save()
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(readdirSync(project), ['.env'])
  assert.equal(read(file), dummy + '\r\n')
  if (process.platform !== 'win32') assert.equal(statSync(target).mode & 0o777, 0o600)
  const loaded = spawnSync(process.execPath, ['--env-file=.env', '-e', 'process.exit(process.env.API_KEY === require("node:fs").readFileSync(process.argv[1], "utf8").slice(0, -2) ? 0 : 1)', file], options)
  assert.equal(loaded.status, 0, loaded.stderr)
})

test('replaces duplicate and exported assignments without changing unrelated lines', t => {
  const { file, target, save } = fixture(t)
  const keep = '# API_KEY=example\r\nAPI_KEY_EXTRA=one\r\n\r\nOTHER="two # three"\r\n'
  writeFileSync(target, 'API_KEY=old-value\r\n' + keep + '  export API_KEY = "old-value"')
  writeFileSync(file, "dummy's #1")
  const result = save()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(read(target), keep + 'API_KEY="dummy\'s #1"\r\n')
  assert.equal(parseEnv(read(target)).API_KEY, "dummy's #1")
})

test('refuses raw arguments, references, invalid names, redirected destinations and home directories', t => {
  const { run, file, home, project, save, options } = fixture(t)
  assert.equal(run('API_KEY', 'dummy').status, 2)
  assert.equal(run('API_KEY', '--file', 'secret-ref:dummy').status, 2)
  assert.equal(run('BAD-NAME', '--file', file).status, 2)
  assert.equal(run('API_KEY', '--file', file, '../.env').status, 2)
  assert.deepEqual(readdirSync(project), [])
  options.cwd = home
  assert.equal(save().status, 1)
  assert.ok(!existsSync(join(home, '.env')))
})

test('rejects invalid deliveries and ambiguous existing files without partial edits', t => {
  const { save, project, file, target } = fixture(t)
  const before = 'API_KEY=old-value\n'
  writeFileSync(target, before)
  for (const value of ['', 'dummy\nSECOND=bad', 'dummy\0', Buffer.from([0xff]), "dummy`'\"#"]) {
    writeFileSync(file, value)
    assert.equal(save().status, 1)
    assert.equal(read(target), before)
  }
  writeFileSync(file, dummy)
  const multiline = 'OTHER="first\nAPI_KEY=old-value\nlast"\n'
  writeFileSync(target, multiline)
  assert.equal(save().status, 1)
  assert.equal(read(target), multiline)
  assert.deepEqual(readdirSync(project), ['.env'])
})

test('refuses shared files, linked destinations and an active writer', t => {
  const { save, home, project, file, target } = fixture(t)
  const shared = join(home, 'shared')
  writeFileSync(shared, 'API_KEY=old-value\n')
  linkSync(shared, target)
  assert.equal(save().status, 1)
  assert.equal(read(shared), 'API_KEY=old-value\n')
  rmSync(target)
  linkSync(file, join(home, 'copy'))
  assert.equal(save().status, 1)
  rmSync(join(home, 'copy'))
  const outside = join(home, 'outside')
  mkdirSync(outside)
  symlinkSync(outside, target, 'junction')
  assert.equal(save().status, 1)
  assert.deepEqual(readdirSync(outside), [])
  rmSync(target)
  const lock = join(project, '.env.lock')
  mkdirSync(lock)
  assert.equal(save().status, 1)
  assert.ok(existsSync(lock))
  assert.ok(!existsSync(target))
})

test('in a Git worktree only writes ignored, untracked .env files', t => {
  const { save, home, project, target, options } = fixture(t)
  function git(...args) {
    const result = spawnSync('git', args, { ...options, cwd: home })
    assert.equal(result.status, 0, result.stderr)
  }
  git('init', '--quiet')
  assert.equal(save().status, 1)
  assert.ok(!existsSync(target))
  writeFileSync(join(project, '.gitignore'), '/.env\n')
  const result = save()
  assert.equal(result.status, 0, result.stderr)
  writeFileSync(target, 'API_KEY=old-value\n')
  git('add', '--force', '--', 'new project/.env')
  assert.equal(save().status, 1)
  assert.equal(read(target), 'API_KEY=old-value\n')
})
