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
  for (const file of ['workflow.md', 'tools', 'jstack.mjs', 'skills']) {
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
  return { home, project, kit, env, run, preview, apply, models: join(home, '.jstack', 'models.md') }
}

const local = ['--project', '.']

function starter() {
  return JSON.parse(read(join(source, 'START.md')).match(/\x60{3}json\r?\n([\s\S]*?)\x60{3}/)[1])
}

test('the published starter creates an independent brief and skills, not private model allocation', t => {
  const { project, kit, models, apply, preview, run } = fixture(t)
  const file = join(kit, 'project draft.json')
  const draft = starter()
  write(file, JSON.stringify(draft))
  const args = ['install', ...local, '--claude', '--start', file]
  const output = preview(...args)
  const token = output.match(/--apply (\w+)/)[1]
  assert.deepEqual(readdirSync(project), [])
  assert.ok(!existsSync(models))
  draft.pilot = 'Late scan → verify with dispatch.'
  write(file, '\uFEFF' + JSON.stringify(draft))
  assert.match(run(...args, '--apply', token).stderr, /Plan changed/)
  assert.deepEqual(readdirSync(project), [])
  apply(...args)
  const doc = join(project, 'JSTACK.md')
  const skills = ['.agents', '.claude'].map(dir => join(project, dir, 'skills', draft.skill.name, 'SKILL.md'))
  for (const part of [draft.pilot, draft.outcome, draft.evidence, draft.skill.name]) {
    assert.ok(read(doc).includes(part))
    assert.ok(!read(models).includes(part))
    assert.ok(!read(join(project, 'AGENTS.md')).includes(part))
  }
  assert.equal(read(skills[0]), read(skills[1]))
  assert.equal(JSON.parse(read(skills[0]).split('\n')[2].slice('description: '.length)), draft.skill.description)
  assert.ok(read(skills[1]).includes(draft.skill.instructions))
  appendFileSync(doc, '\nLater observation')
  appendFileSync(skills[0], '\nNew decision rule')
  const expected = [doc, ...skills].map(read)
  appendFileSync(join(kit, 'workflow.md'), '\nUpdate')
  apply('update', ...local)
  apply('uninstall', ...local)
  assert.deepEqual([doc, ...skills].map(read), expected)
})

test('a project can add a first pilot later without inventing a specialized skill', t => {
  const { project, kit, apply, run } = fixture(t)
  apply('install', ...local)
  const file = join(kit, 'draft.json')
  const draft = starter()
  delete draft.skill
  write(file, JSON.stringify(draft))
  const args = ['update', ...local, '--start', file]
  apply(...args)
  assert.match(run(...args).stderr, /already exists/)
  apply('uninstall', ...local)
  assert.deepEqual(readdirSync(project), ['JSTACK.md'])
  assert.ok(read(join(project, 'JSTACK.md')).includes(draft.pilot))
})

test('project instructions cannot escape the selected folder or replace an existing skill', t => {
  const { home, project, kit, run } = fixture(t)
  const file = join(kit, 'draft.json')
  const draft = starter()
  const args = ['install', ...local, '--start', file]
  assert.match(run('install', '--global', '--start', file).stderr, /requires a project/)
  write(file, JSON.stringify({ ...draft, secret: 'private content' }))
  assert.match(run(...args).stderr, /Expected nonempty/)
  write(file, JSON.stringify({ ...draft, skill: { ...draft.skill, name: 'project-../../other' } }))
  assert.match(run(...args).stderr, /skill name/)
  write(file, JSON.stringify(draft))
  const own = join(project, '.agents', 'skills', draft.skill.name, 'SKILL.md')
  write(own, 'Previous instructions')
  assert.match(run(...args).stderr, /Existing project skill/)
  assert.equal(read(own), 'Previous instructions')
  assert.ok(!existsSync(join(project, 'JSTACK.md')))
  assert.deepEqual(readdirSync(home), [])
})

test('a second machine can personalize a shared checkout without taking ownership', t => {
  const original = fixture(t)
  original.apply('install', ...local)
  const second = fixture(t)
  cpSync(original.project, second.project, { recursive: true })
  const sharedDoc = join(second.project, 'AGENTS.md')
  const before = read(sharedDoc)
  assert.match(second.run('install', ...local).stderr, /Unowned/)
  assert.match(second.preview('models'), /Private model allocation only/)
  assert.deepEqual(readdirSync(second.home), [])
  const choices = join(second.kit, 'routes.md')
  write(choices, 'Reviewer: independent session using provider B')
  second.apply('models', '--models', choices)
  assert.notEqual(read(second.models), read(original.models))
  assert.deepEqual(readdirSync(second.home), ['.jstack'])
  assert.deepEqual(readdirSync(join(second.home, '.jstack')), ['models.md'])
  assert.equal(read(sharedDoc), before)
  assert.match(second.preview('models'), /No changes/)
  assert.match(second.run('uninstall', ...local).stderr, /No installation record/)
})

test('maintain a merged T3 worktree from a different machine using its original kit', t => {
  const original = fixture(t)
  const second = fixture(t)
  const draft = join(original.kit, 'draft.json')
  write(draft, JSON.stringify(starter()))
  write(join(original.project, 'AGENTS.md'), 'Project rule\n')
  original.apply('install', ...local, '--claude', '--start', draft)
  cpSync(original.project, second.project, { recursive: true })
  rmSync(original.project, { recursive: true })
  appendFileSync(join(second.kit, 'workflow.md'), '\nNew release')
  const doc = join(second.project, 'AGENTS.md')
  const before = read(doc)
  const args = ['adopt', ...local, '--claude']
  assert.match(second.run('adopt', ...local).stderr, /--claude/)
  assert.match(second.run(...args).stderr, /Cannot adopt/)
  const from = [...args, '--from', original.kit]
  assert.match(second.preview(...from), /Only the local installation record/)
  assert.deepEqual(readdirSync(second.home), [])
  second.apply(...from)
  assert.equal(read(doc), before)
  assert.ok(!existsSync(second.models))
  assert.match(second.run(...from).stderr, /already has/)
  second.apply('update', ...local)
  assert.match(read(doc), /New release/)
  second.apply('uninstall', ...local)
  assert.equal(read(doc).trim(), 'Project rule')
  assert.ok(existsSync(join(second.project, 'JSTACK.md')))
  for (const dir of ['.agents', '.claude']) {
    const skills = join(second.project, dir, 'skills')
    assert.ok(existsSync(join(skills, starter().skill.name, 'SKILL.md')))
    assert.ok(!existsSync(join(skills, 'jstack-discovery', 'SKILL.md')))
  }
})

test('adoption cannot claim changed or missing files, even after preview', t => {
  const original = fixture(t)
  original.apply('install', ...local)
  const second = fixture(t)
  cpSync(original.project, second.project, { recursive: true })
  const args = ['adopt', ...local]
  const token = second.preview(...args).match(/--apply (\w+)/)[1]
  const skill = join(second.project, '.agents', 'skills', 'jstack-pr', 'SKILL.md')
  appendFileSync(skill, '\nTeam note')
  assert.match(second.run(...args, '--apply', token).stderr, /Cannot adopt/)
  assert.match(read(skill), /Team note/)
  rmSync(skill)
  assert.match(second.run(...args).stderr, /Cannot adopt/)
  assert.deepEqual(readdirSync(second.home), [])
})

test('setup detects Aside and Cua Driver without running them or claiming account access', t => {
  const { kit, preview, project } = fixture(t)
  const before = preview('install', ...local)
  assert.match(before, /cua-driver not found/)
  assert.match(before, /aside not found/)
  for (const name of ['aside', 'cua-driver']) {
    const command = join(kit, process.platform === 'win32' ? name + '.cmd' : name)
    write(command, process.platform === 'win32' ? 'echo ran > ran' : '#!/bin/sh\necho ran > ran')
    chmodSync(command, 0o755)
  }
  const after = preview('install', ...local)
  assert.match(after, /PATH only.*aside found.*not verified/)
  assert.match(after, /cua-driver found/)
  assert.deepEqual(readdirSync(project), [])
  assert.ok(!existsSync(join(kit, 'ran')))
})

function checkSkills(root) {
  const names = readdirSync(root).filter(name => name.startsWith('jstack-'))
  assert.equal(names.length, 21)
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
  const { home, project, kit, models, preview, apply } = fixture(t)
  const doc = join(project, 'AGENTS.md')
  const skills = join(project, '.agents', 'skills')
  const original = '\uFEFFExisting\r\nRules without a final newline'
  write(doc, original)
  write(join(project, 'CLAUDE.md'), 'Previous Claude rules\n')
  const choices = join(kit, 'routes.md')
  write(choices, 'Use secret-free local choices: test builder')
  apply('install', ...local, '--models', choices)
  assert.match(read(models), /test builder/)
  assert.ok(!read(doc).includes('test builder'))
  assert.ok(!read(doc).includes(home))
  assert.ok(!existsSync(join(home, '.codex')))
  assert.ok(!existsSync(join(project, '.claude')))
  assert.equal(read(join(project, 'CLAUDE.md')), 'Previous Claude rules\n')
  checkSkills(skills)
  assert.match(preview('update', ...local), /No changes/)
  appendFileSync(models, '\nPrivate preference')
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
  assert.match(read(models), /Private preference/)
  assert.match(preview('update', ...local), /No changes/)
  const output = apply('uninstall', ...local)
  const backup = output.match(/SAVE local edit before removal: (.+)/)[1]
  assert.equal(read(backup), originalEdit)
  assert.equal(read(doc), original + '\r\nNew team rule')
  assert.equal(read(join(project, 'CLAUDE.md')), 'Previous Claude rules\n')
  assert.match(read(models), /Private preference/)
  assert.deepEqual(readdirSync(project).sort(), ['AGENTS.md', 'CLAUDE.md'])
})

test('account install respects overrides, other skills and provider settings', t => {
  const { home, project, apply, models } = fixture(t)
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
  assert.ok(existsSync(models))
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

test('a T3 host can install only the selected instruction targets, back up rules and add others later', t => {
  const { home, project, apply, preview, models, run, kit, env } = fixture(t)
  env.XDG_CONFIG_HOME = 'relative-path'
  const rules = join(home, '.claude', 'CLAUDE.md')
  const localTools = join(home, '.jstack', 'tools')
  write(rules, 'My existing instructions')
  const args = ['install', '--global', '--providers', 'claude']
  const plan = preview(...args)
  const backup = plan.match(/Backup: (.+)/)[1]
  assert.equal(existsSync(backup), false)
  apply(...args)
  assert.equal(read(backup), 'My existing instructions')
  assert.match(read(rules), /JStack defaults/)
  assert.ok(!existsSync(join(home, '.codex')))
  checkSkills(join(home, '.claude', 'skills'))
  for (const name of ['agent-take', 'set-secret']) {
    const file = join(name, name + '.mjs')
    assert.equal(read(join(localTools, file)), read(join(kit, 'tools', file)))
  }
  assert.match(read(models), /Fallbacks: none/)
  assert.match(run('update', '--global', '--providers', 'opencode').stderr, /absolute XDG_CONFIG_HOME/)
  assert.ok(!existsSync(join(home, '.config', 'opencode')))
  delete env.XDG_CONFIG_HOME
  apply('update', '--global', '--providers', 'opencode,codex,antigravity')
  checkSkills(join(home, '.agents', 'skills'))
  checkSkills(join(home, '.gemini', 'antigravity-cli', 'skills'))
  assert.match(read(join(home, '.config', 'opencode', 'AGENTS.md')), /JStack defaults/)
  assert.match(read(join(home, '.gemini', 'GEMINI.md')), /JStack defaults/)
  assert.match(preview('update', '--global'), /No changes/)
  assert.match(run('update', '--global', '--providers', 'missing').stderr, /Expected providers/)
  apply('uninstall', '--global')
  assert.equal(read(rules), 'My existing instructions')
  assert.equal(existsSync(localTools), false)
  assert.deepEqual(readdirSync(project), [])
  assert.ok(existsSync(models))
})

test('previous approval preferences are flagged before installation without copying them into the workflow', t => {
  const { home, preview, apply } = fixture(t)
  const preferences = join(home, '.jstack', 'preferences.md')
  const original = 'Confirm each edit with me first.'
  write(preferences, original)
  const plan = preview('install', '--global')
  assert.match(plan, /preferences kept but no longer active/)
  assert.ok(!plan.includes(original))
  apply('install', '--global')
  assert.equal(read(preferences), original)
  assert.ok(!read(join(home, '.codex', 'AGENTS.md')).includes(original))
})

test('routing approval covers the exact draft and does not share model choices with the project', t => {
  const { home, project, kit, run, preview, apply, models } = fixture(t)
  const file = join(kit, 'allocation.md')
  write(file, 'Reviewer: private-seat-a')
  const args = ['install', '--global', '--models', file]
  const plan = preview(...args)
  const token = plan.match(/--apply (\w+)/)[1]
  assert.doesNotMatch(plan, /private-seat-a/)
  write(file, 'Reviewer: private-seat-b')
  assert.match(run(...args, '--apply', token).stderr, /Plan changed/)
  assert.deepEqual(readdirSync(home), [])
  apply(...args)
  assert.equal(read(models), 'Reviewer: private-seat-b')
  assert.doesNotMatch(read(join(home, '.codex', 'AGENTS.md')), /private-seat-b/)
  assert.deepEqual(readdirSync(project), [])
  write(file, 'Reviewer: private-seat-c')
  const out = apply('models', '--models', file)
  assert.equal(read(out.match(/Backup: (.+)/)[1]), 'Reviewer: private-seat-b')
  assert.equal(read(models), 'Reviewer: private-seat-c')
})
