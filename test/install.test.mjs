import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, chmodSync, cpSync, existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'

const source = resolve(import.meta.dirname, '..')
const read = file => readFileSync(file, 'utf8')
const write = (file, text) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'jstack-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const home = join(root, 'home')
  const project = join(root, 'new app')
  const kit = join(root, 'kit')
  for (const dir of [home, project, kit]) mkdirSync(dir)
  for (const file of ['workflow.md', 'preferences.md', 'jstack.mjs', 'skills']) {
    cpSync(join(source, file), join(kit, file), { recursive: true })
  }
  const env = { HOME: home, USERPROFILE: home, SystemRoot: process.env.SystemRoot, PATH: kit }
  const run = (...args) => spawnSync(process.execPath, [join(kit, 'jstack.mjs'), ...args], {
    cwd: project, env, encoding: 'utf8', windowsHide: true
  })
  function preview(...args) {
    const result = run(...args)
    assert.equal(result.status, 0, result.stderr)
    return result.stdout
  }
  function apply(...args) {
    const plan = preview(...args)
    const token = plan.match(/--apply (\w+)/)?.[1]
    assert.ok(token, plan)
    const output = preview(...args, '--apply', token)
    assert.match(output, /Applied\./)
    return output
  }
  return { home, project, kit, env, run, preview, apply, prefs: join(home, '.jstack', 'preferences.md') }
}

const local = ['--project', '.']

function checkSkills(root) {
  const names = readdirSync(root).filter(name => name.startsWith('jstack-'))
  assert.equal(names.length, 20)
  for (const name of names) {
    const file = join(root, name, 'SKILL.md')
    const header = read(file).replaceAll('\r\n', '\n').split('\n')
    assert.deepEqual(header.slice(0, 2), ['---', 'name: ' + name])
    assert.ok(JSON.parse(header[2].replace(/^description: /, '')).length > 20)
    assert.equal(header[3], '---')
    for (const path of readdirSync(dirname(file), { recursive: true }).filter(p => p.endsWith('.md'))) {
      const doc = join(dirname(file), path)
      for (const [, target] of read(doc).matchAll(/\]\(([^)]+)\)/g)) {
        assert.ok(existsSync(resolve(dirname(doc), target)), doc + ': ' + target)
      }
    }
  }
}

test('preview is read-only and approval is specific to the current files and scope', t => {
  const { home, project, preview, run } = fixture(t)
  const plan = preview('install', ...local)
  const token = plan.match(/--apply (\w+)/)[1]
  assert.deepEqual(readdirSync(project), [])
  assert.deepEqual(readdirSync(home), [])
  assert.match(run('install', '--global', '--apply', token).stderr, /Plan changed/)
  write(join(project, 'AGENTS.md'), 'I started editing')
  assert.match(run('install', ...local, '--apply', token).stderr, /Plan changed/)
  assert.deepEqual(readdirSync(home), [])
  assert.equal(read(join(project, 'AGENTS.md')), 'I started editing')
})

test('Codex alone, then Claude, with private choices and real kit updates', t => {
  const { home, project, kit, prefs, preview, apply } = fixture(t)
  const doc = join(project, 'AGENTS.md')
  const skills = join(project, '.agents', 'skills')
  const original = '\uFEFFExisting\r\nRules without a final newline'
  write(doc, original)
  write(join(project, 'CLAUDE.md'), 'Previous Claude rules\n')
  apply('install', ...local, '--style', 'brief', '--pace', 'confirm')
  assert.match(read(prefs), /wait for my agreement/)
  assert.ok(!read(doc).includes('wait for my agreement'))
  assert.ok(!read(doc).includes(home))
  assert.ok(!existsSync(join(home, '.codex')))
  assert.ok(!existsSync(join(project, '.claude')))
  assert.equal(read(join(project, 'CLAUDE.md')), 'Previous Claude rules\n')
  checkSkills(skills)
  assert.match(preview('update', ...local), /No changes/)
  appendFileSync(prefs, '\nPrivate preference')
  appendFileSync(doc, 'New team rule')
  const modified = join(skills, 'jstack-build', 'SKILL.md')
  appendFileSync(modified, '\nLocal build note')
  const originalEdit = read(modified)
  for (const name of ['build', 'perf']) appendFileSync(join(kit, 'skills', 'jstack-' + name, 'SKILL.md'), '\nNew release')
  appendFileSync(join(kit, 'workflow.md'), '\nImproved default')
  assert.match(apply('update', ...local, '--claude'), /KEEP local change/)
  checkSkills(join(project, '.claude', 'skills'))
  assert.equal(read(modified), originalEdit)
  assert.match(read(join(skills, 'jstack-perf', 'SKILL.md')), /New release/)
  assert.match(read(doc), /Improved default/)
  assert.ok(read(doc).endsWith('New team rule'))
  assert.match(read(prefs), /Private preference/)
  assert.match(preview('update', ...local), /No changes/)
  const output = apply('uninstall', ...local)
  const backup = output.match(/SAVE local edit before removal: (.+)/)[1]
  assert.equal(read(backup), originalEdit)
  assert.equal(read(doc), original + '\r\nNew team rule')
  assert.equal(read(join(project, 'CLAUDE.md')), 'Previous Claude rules\n')
  assert.match(read(prefs), /Private preference/)
  assert.deepEqual(readdirSync(project).sort(), ['AGENTS.md', 'CLAUDE.md'])
})

test('account install respects overrides, other skills and provider settings', t => {
  const { home, project, apply, prefs } = fixture(t)
  const codex = join(home, '.codex')
  const claude = join(home, '.claude')
  const unrelated = join(home, '.agents', 'skills', 'custom', 'SKILL.md')
  const override = join(codex, 'AGENTS.override.md')
  const existing = [join(codex, 'AGENTS.md'), join(codex, 'config.toml'), unrelated, join(claude, 'settings.json')]
  for (const file of existing) write(file, 'Untouched')
  write(override, 'Active override')
  apply('install', '--global', '--claude')
  assert.match(read(override), /JStack defaults/)
  checkSkills(join(home, '.agents', 'skills'))
  checkSkills(join(claude, 'skills'))
  assert.deepEqual(readdirSync(project), [])
  apply('uninstall', '--global')
  assert.equal(read(override), 'Active override')
  assert.ok(existsSync(prefs))
  for (const file of existing) assert.equal(read(file), 'Untouched')
  assert.deepEqual(readdirSync(claude), ['settings.json'])
})

test('a blank account override must not hide existing instructions', t => {
  const { home, apply } = fixture(t)
  const override = join(home, '.codex', 'AGENTS.override.md')
  const doc = join(home, '.codex', 'AGENTS.md')
  write(override, '')
  write(doc, 'Keep the existing rule')
  apply('install', '--global')
  assert.equal(read(override), '')
  assert.match(read(doc), /Keep the existing rule[\s\S]+JStack defaults/)
  apply('uninstall', '--global')
  assert.equal(read(doc), 'Keep the existing rule')
})

test('refuses conflicting skills and ambiguous edits without partial writes', t => {
  const { project, run, apply, home } = fixture(t)
  const skill = join(project, '.agents', 'skills', 'jstack-pr', 'SKILL.md')
  write(skill, 'User skill')
  assert.match(run('install', ...local).stderr, /not owned/)
  assert.deepEqual(readdirSync(home), [])
  rmSync(skill)
  apply('install', ...local)
  const doc = join(project, 'AGENTS.md')
  write(doc, read(doc).replace('JStack defaults', 'Custom defaults'))
  assert.match(run('uninstall', ...local).stderr, /edited JStack section/)
  assert.match(read(doc), /Custom defaults/)
  assert.ok(existsSync(skill))
})

test('rejects redirects, shared files and private storage in a checkout', t => {
  const { project, home, run } = fixture(t)
  const outside = join(home, 'outside')
  mkdirSync(outside)
  symlinkSync(outside, join(project, '.agents'), 'junction')
  assert.match(run('install', ...local).stderr, /Linked path/)
  assert.deepEqual(readdirSync(outside), [])
  write(join(home, 'original'), 'Only copy')
  linkSync(join(home, 'original'), join(project, 'AGENTS.md'))
  assert.match(run('install', ...local).stderr, /unshared file/)
  mkdirSync(join(home, '.git'))
  assert.match(run('install', ...local).stderr, /Git working tree/)
  assert.equal(read(join(home, 'original')), 'Only copy')
})

test('uninstall recovers a reverted or interrupted first install without touching restored rules', t => {
  const { project, apply } = fixture(t)
  const doc = join(project, 'AGENTS.md')
  apply('install', ...local)
  rmSync(doc)
  rmSync(join(project, '.agents'), { recursive: true })
  const recovery = apply('uninstall', ...local)
  assert.match(recovery, /already absent/)
  assert.match(recovery, /Already removed:/)
  assert.doesNotMatch(recovery, /KEEP local change/)
  apply('install', ...local)
  write(doc, 'Restored from version control')
  rmSync(join(project, '.agents', 'skills', 'jstack-build'), { recursive: true })
  apply('uninstall', ...local)
  assert.deepEqual(readdirSync(project), ['AGENTS.md'])
  assert.equal(read(doc), 'Restored from version control')
})

test('repeating an interrupted update recognizes the incoming section and owned skills', t => {
  const { home, kit, project, apply, preview } = fixture(t)
  apply('install', ...local)
  const folder = join(home, '.jstack', 'installs')
  const record = join(folder, readdirSync(folder)[0])
  const previous = read(record)
  appendFileSync(join(kit, 'workflow.md'), '\nNew workflow')
  appendFileSync(join(kit, 'skills', 'jstack-perf', 'SKILL.md'), '\nNew measurement')
  apply('update', ...local)
  write(record, previous)
  assert.doesNotMatch(apply('update', ...local), /KEEP local change/)
  assert.match(preview('update', ...local), /No changes/)
  assert.doesNotMatch(apply('uninstall', ...local), /SAVE local edit/)
  assert.deepEqual(readdirSync(project), [])
})

if (process.platform === 'win32') {
  test('custom provider folders keep their identity when path casing changes', t => {
    const { home, env, apply, preview } = fixture(t)
    env.CODEX_HOME = join(home.toUpperCase(), 'MyCodex')
    env.CLAUDE_CONFIG_DIR = join(home, 'MyClaude')
    apply('install', '--global', '--claude')
    env.CODEX_HOME = env.CODEX_HOME.toLowerCase()
    env.CLAUDE_CONFIG_DIR = env.CLAUDE_CONFIG_DIR.toUpperCase()
    assert.match(preview('update', '--global'), /No changes/)
    apply('uninstall', '--global')
  })

  test('Windows uses one record for different casing of the same folder', t => {
    const { project, apply, preview } = fixture(t)
    apply('install', '--project', project.toUpperCase())
    assert.match(preview('update', '--project', project.toLowerCase()), /No changes/)
    apply('uninstall', ...local)
    assert.deepEqual(readdirSync(project), [])
  })

  test('a read-only Claude file rolls back every earlier write and directory', t => {
    const { project, home, preview, run } = fixture(t)
    const file = join(project, 'CLAUDE.md')
    write(file, 'Keep this')
    chmodSync(file, 0o444)
    const args = ['install', ...local, '--claude']
    const token = preview(...args).match(/--apply (\w+)/)[1]
    const result = run(...args, '--apply', token)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /EPERM|EACCES/)
    assert.deepEqual(readdirSync(project), ['CLAUDE.md'])
    assert.deepEqual(readdirSync(home), [])
    assert.equal(read(file), 'Keep this')
  })
}
