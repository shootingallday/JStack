import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'

const source = resolve(import.meta.dirname, '..')
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')

test('the Aside download opens as one Project and its standalone skill travels alone', t => {
  const root = mkdtempSync(join(tmpdir(), 'jstack-aside-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const repo = join(root, 'local kit')
  mkdirSync(repo)
  for (const path of ['.gitattributes', 'aside', 'workflow.md', 'skills', 'LICENSE', 'NOTICES.md']) {
    cpSync(join(source, path), join(repo, path), { recursive: true })
  }
  const git = (...args) => execFileSync('git', args, { cwd: repo, windowsHide: true })
  git('init', '--quiet')
  writeFileSync(join(repo, 'notes.md'), 'not part of the download')
  git('add', '.')
  git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false',
    '-c', 'core.hooksPath=.git/unused', 'commit', '-qm', 'Sample kit')
  git('update-ref', 'refs/tags/v1.2.3', 'HEAD')
  writeFileSync(join(repo, 'workflow.md'), 'uncommitted draft')
  writeFileSync(join(repo, 'aside', 'project.md'), 'uncommitted draft')
  const pack = () => execFileSync(process.execPath, [join(repo, 'aside', 'pack.mjs')], {
    cwd: root, windowsHide: true, stdio: 'pipe'
  })
  pack()
  const zip = join(root, 'JStack-Aside.zip')
  const original = readFileSync(zip)
  assert.throws(pack, /EEXIST/)
  assert.deepEqual(readFileSync(zip), original)
  const output = join(root, 'extract')
  mkdirSync(output)
  const [cmd, ...args] = process.platform === 'win32'
    ? [join(process.env.SystemRoot, 'System32', 'tar.exe'), '-xf', zip]
    : ['unzip', '-q', zip]
  execFileSync(cmd, args, { cwd: output, windowsHide: true })

  const project = join(output, 'JStack-Aside')
  const library = join(project, 'JStack')
  assert.deepEqual(readdirSync(output), ['JStack-Aside'])
  assert.deepEqual(readdirSync(project).sort(), ['AGENTS.md', 'JStack'])
  assert.deepEqual(readdirSync(library).sort(), ['LICENSE', 'NOTICES.md', 'RELEASE.md', 'aside', 'skills', 'workflow.md'])
  const release = read(join(library, 'RELEASE.md'))
  assert.ok(release.includes(git('rev-parse', 'HEAD^{tree}').toString().trim()))
  assert.ok(release.includes('https://github.com/shootingallday/JStack/blob/v1.2.3/ASIDE.md#update-or-remove'))
  assert.equal(read(join(project, 'AGENTS.md')), read(join(source, 'aside', 'project.md')))
  assert.equal(read(join(library, 'workflow.md')), read(join(source, 'workflow.md')))
  const guides = join(library, 'skills')
  assert.equal(readdirSync(guides).length, 20)
  for (const name of readdirSync(guides)) {
    const entry = join(name, 'SKILL.md')
    assert.equal(read(join(guides, entry)), read(join(source, 'skills', entry)))
  }
  for (const file of readdirSync(library, { recursive: true }).filter(p => p.endsWith('.md'))) {
    const path = join(library, file)
    for (const [, target] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
      if (!target.startsWith('https://')) assert.ok(existsSync(resolve(dirname(path), target)), file + ': ' + target)
    }
  }
  const skill = join(library, 'aside', 'jstack')
  assert.deepEqual(readdirSync(skill), ['SKILL.md'])
  const standalone = read(join(skill, 'SKILL.md'))
  assert.match(standalone, /^---\nname: jstack\ndescription: "[^\n]+"\n---\n/)
  assert.doesNotMatch(standalone, /\]\((?!https:)/)
})
