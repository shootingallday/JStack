import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const cwd = resolve(import.meta.dirname, '..')
const git = (...args) => execFileSync('git', args, { cwd, windowsHide: true })
if (git('rev-parse', '--show-prefix').toString().trim()) throw new Error('Build from the JStack repository root.')
const commit = git('rev-parse', 'HEAD').toString().trim()
const tree = git('rev-parse', commit + '^{tree}').toString().trim()
const tags = git('tag', '--points-at', commit).toString().split('\n').filter(tag => /^v\d+\.\d+\.\d+$/.test(tag))
if (tags.length > 1) throw new Error('Multiple release tags on this revision.')
const repo = 'https://github.com/shootingallday/JStack'
const release = [
  '# JStack ' + (tags[0] ?? 'preview'),
  'Source tree: ' + tree,
  '[Releases](' + repo + '/releases)',
  '[Update or remove](' + repo + '/blob/' + (tags[0] ?? 'main') + '/ASIDE.md#update-or-remove)',
  ''
].join('\n\n')
const instruction = git('show', tree + ':aside/project.md').toString()
const archive = git('archive', '--format=zip', '--prefix=JStack-Aside/JStack/',
  '--add-virtual-file=JStack-Aside/AGENTS.md:' + instruction,
  '--add-virtual-file=JStack-Aside/JStack/RELEASE.md:' + release, tree,
  'workflow.md', 'skills', 'aside/jstack', 'LICENSE', 'NOTICES.md')
const path = resolve('JStack-Aside.zip')
writeFileSync(path, archive, { flag: 'wx' })
console.log(path)
