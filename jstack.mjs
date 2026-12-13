import { createHash, randomUUID } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'

const kit = import.meta.dirname
const home = realpathSync.native(homedir())
const personal = join(home, '.jstack')
const hash = text => createHash('sha256').update(text).digest('hex')
const canonical = text => text.replaceAll('\r\n', '\n')
const digest = text => hash(canonical(text))
const start = '<!-- jstack:start -->'
const end = '<!-- jstack:end -->'
const styles = {
  explain: 'Start with the outcome. Explain unfamiliar terms with one concrete example.',
  brief: 'Lead with the result and the evidence. Save background detail for questions.'
}
const paces = {
  proceed: 'Make routine local choices and verify the result. Ask me about meaningful trade-offs.',
  confirm: 'Investigate first, then show a short plan and wait for my agreement before edits.'
}

function check(condition, message) {
  if (!condition) throw new Error(message)
}

function inside(root, path) {
  const part = relative(root, path)
  return !isAbsolute(part) && part !== '..' && !part.startsWith('..' + sep)
}

function inspect(path) {
  for (let item = path; ; item = dirname(item)) {
    const stat = lstatSync(item, { throwIfNoEntry: false })
    if (stat) {
      check(!stat.isSymbolicLink(), `Linked path, not safe to manage: ${item}`)
      if (item !== path) check(stat.isDirectory(), `Not a directory: ${item}`)
    }
    if (dirname(item) === item) break
  }
  return lstatSync(path, { throwIfNoEntry: false })
}

function read(path) {
  const stat = inspect(path)
  if (!stat) return null
  check(stat.isFile() && stat.nlink === 1, `Expected a regular, unshared file: ${path}`)
  const bytes = readFileSync(path)
  const text = bytes.toString('utf8')
  check(!text.includes('\0') && bytes.equals(Buffer.from(text)), `Expected UTF-8 text: ${path}`)
  return text
}

function safeName(name) {
  check(/^jstack-[a-z0-9-]+\/(?:[a-z0-9-]+\/)*[a-zA-Z0-9-]+\.md$/.test(name), `Unexpected skill path: ${name}`)
  return name
}

function bundle() {
  const root = join(kit, 'skills')
  const files = new Map()
  for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (file.isDirectory()) continue
    const path = join(file.parentPath, file.name)
    const name = safeName(relative(root, path).split(sep).join('/'))
    files.set(name, canonical(read(path)))
  }
  check([...files.keys()].filter(name => name.endsWith('/SKILL.md')).length === 20, 'Incomplete kit: expected 20 skills.')
  return files
}

function executable(name) {
  const suffixes = process.platform === 'win32' ? ['.exe', '.cmd', '.ps1', '.bat'] : ['']
  return process.env.PATH?.split(delimiter).some(dir =>
    suffixes.some(ext => existsSync(join(dir, name + ext)))) ? 'found' : 'not found'
}

function providerHome(variable, fallback, active) {
  const path = process.env[variable] || join(home, fallback)
  check(isAbsolute(path), `Expected an absolute ${variable}.`)
  if (!active) return resolve(path)
  inspect(path)
  let parent = resolve(path)
  while (!existsSync(parent)) {
    check(parent !== dirname(parent), `Unavailable location for ${variable}.`)
    parent = dirname(parent)
  }
  return join(realpathSync.native(parent), relative(parent, path))
}

function privateFolder() {
  for (let dir = personal; ; dir = dirname(dir)) {
    check(!existsSync(join(dir, '.git')), 'The private profile would be inside a Git working tree. No changes made.')
    if (dirname(dir) === dir) break
  }
  inspect(personal)
}

function instructions(before, previous, removing, path) {
  const text = before ?? ''
  if (removing && !text.includes(start) && !text.includes(end)) {
    console.log('Section already absent:', path)
    return { after: before }
  }
  const newline = text.includes('\r\n') ? '\r\n' : '\n'
  const workflow = canonical(read(join(kit, 'workflow.md'))).trim().replaceAll('\n', newline)
  const block = [start, workflow, end].join(newline)
  if (!previous) {
    check(!text.includes(start) && !text.includes(end), `Unowned JStack section: ${path}`)
    const prefix = text ? newline + newline : ''
    return { after: text + prefix + block + newline, section: { hash: digest(block), created: before === null, separated: !!prefix } }
  }
  const from = text.indexOf(start)
  const to = text.indexOf(end) + end.length
  check(from >= 0 && to > from && from === text.lastIndexOf(start) && to - end.length === text.lastIndexOf(end)
    && [previous.hash, digest(block)].includes(digest(text.slice(from, to))),
    `Missing or edited JStack section: ${path}. Move your changes outside the markers and restore the managed section. If already removed, preview uninstall first.`)
  let left = text.slice(0, from)
  let right = text.slice(to)
  if (!removing) return { after: left + block + right, section: { ...previous, hash: digest(block) } }
  if (previous.separated) left = left.replace(/(?:\r?\n){2}$/, '')
  right = right.replace(/^\r?\n/, '')
  if (left && right && !left.endsWith('\n') && !right.startsWith('\n') && !right.startsWith('\r\n')) left += newline
  return { after: previous.created && !left && !right ? null : left + right }
}

function removeEmpty(dirs) {
  for (const dir of [...dirs].sort((a, b) => b.length - a.length)) {
    if (inspect(dir)?.isDirectory() && !readdirSync(dir).length) rmdirSync(dir)
  }
}

function commit(changes, cleanup) {
  const done = []
  const dirs = new Set()
  function write({ path, before, after }) {
    check(read(path) === before, `Changed during install: ${path}`)
    if (after === null) {
      unlinkSync(path)
      return
    }
    for (let d = dirname(path); !existsSync(d); d = dirname(d)) dirs.add(d)
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 })
    if (before === null) return writeFileSync(path, after, { flag: 'wx', mode: 0o600 })
    const temp = path + '.' + randomUUID()
    try {
      writeFileSync(temp, after, { flag: 'wx', mode: lstatSync(path).mode })
      check(read(path) === before, `Changed during install: ${path}`)
      renameSync(temp, path)
    } finally {
      if (existsSync(temp)) unlinkSync(temp)
    }
  }
  try {
    for (const change of changes) {
      write(change)
      done.push(change)
    }
  } catch (error) {
    for (const { path, before, after } of done.reverse()) {
      try { write({ path, before: after, after: before }) }
      catch (failure) { console.error('Could not restore:', failure.message) }
    }
    removeEmpty(dirs)
    throw error
  }
  removeEmpty(cleanup)
}

function run() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { project: { type: 'string' }, global: { type: 'boolean' }, claude: { type: 'boolean' },
      apply: { type: 'string' }, style: { type: 'string' }, pace: { type: 'string' } }
  })
  const [action] = positionals
  check(positionals.length === 1 && ['install', 'update', 'uninstall'].includes(action)
    && Boolean(values.project) !== Boolean(values.global),
    'Usage: node jstack.mjs install|update|uninstall (--project PATH | --global) [--claude] [--style explain|brief] [--pace proceed|confirm] [--apply TOKEN]')
  const removing = action === 'uninstall'
  const global = !!values.global
  const target = global ? home : realpathSync.native(values.project)
  check(global || (lstatSync(target).isDirectory() && !inside(target, home) && !inside(personal, target)),
    'Choose a project directory, not your home, private profile or a parent directory.')
  privateFolder()
  const receipt = join(personal, 'installs', hash(target) + '.json')
  const saved = read(receipt)
  const prior = saved === null ? null : JSON.parse(saved)
  check(!prior || (prior.version === 1 && prior.codex && typeof prior.claude === 'boolean'), 'Invalid installation record.')
  check(prior || action === 'install', 'No installation record for this location. Check the scope and path.')
  check(!removing || !(values.claude || values.style || values.pace), 'Uninstall covers every provider in the selected scope.')
  const both = !!(values.claude || prior?.claude)
  const codexHome = providerHome('CODEX_HOME', '.codex', global)
  const claudeHome = providerHome('CLAUDE_CONFIG_DIR', '.claude', global && both)
  check(global || ![codexHome, claudeHome, join(home, '.agents'), join(home, '.codex'), join(home, '.claude')]
    .some(dir => inside(dir, target)), 'A provider directory is not a project. Select the project root instead.')
  const codex = global ? codexHome : target
  const claude = global ? claudeHome : join(target, '.claude')
  const paths = { codex, skills: join(target, '.agents', 'skills'), ...(both && { claude }) }
  check(!prior || prior.locations === hash(JSON.stringify(prior.claude ? paths : { codex, skills: paths.skills })),
    'Provider directories changed. Restore the original locations first.')
  const files = removing ? new Map() : bundle()
  const record = { version: 1, locations: hash(JSON.stringify(paths)), claude: both }
  const changes = []
  const cleanup = new Set()
  const snapshot = []
  const plan = (path, before, after) => {
    snapshot.push([path, before, after])
    if (before === after) return
    const verb = after === null ? 'REMOVE' : before === null ? 'CREATE' : 'UPDATE'
    console.log(verb, path)
    if (path === receipt && saved === null) changes.unshift({ path, before, after })
    else changes.push({ path, before, after })
  }

  console.log(global ? 'Account-wide on this machine:' : 'Project only:', target)
  console.log('Installation record:', receipt)
  console.log('Commands on PATH (not a sign-in check):', ['git', 'codex', 'claude', 'gh'].map(n => n + ' ' + executable(n)).join(', '))
  console.log('Providers:', both ? 'Codex + Claude Code' : 'Codex')
  if (!removing) console.log('Kit: 20 skills per provider, plus supporting guides.')
  const prefs = join(personal, 'preferences.md')
  const existing = read(prefs)
  if (existing !== null) {
    check(!values.style && !values.pace, 'Preferences already exist. Edit the private file separately after previewing your changes.')
    console.log('KEEP private preferences:', prefs)
  } else if (!removing) {
    const style = values.style ?? 'explain'
    const pace = values.pace ?? 'proceed'
    check(Object.hasOwn(styles, style) && Object.hasOwn(paces, pace), 'Choose --style explain|brief and --pace proceed|confirm.')
    console.log('New preferences:', styles[style], paces[pace])
    plan(prefs, null, read(join(kit, 'preferences.md')).replace('{style}', styles[style]).replace('{pace}', paces[pace]))
  }

  function provider(key, doc, root) {
    const old = prior?.[key]
    const before = read(doc)
    console.log(before === null ? 'No instructions at' : 'Found instructions at', doc)
    const { after, section } = instructions(before, old?.section, removing, doc)
    plan(doc, before, after)
    const hashes = {}
    const directories = new Set(old?.directories)
    const directory = path => {
      const id = hash(path)
      if (!existsSync(path)) directories.add(id)
      if (removing && directories.has(id)) cleanup.add(path)
    }
    directory(dirname(doc))
    directory(dirname(root))
    directory(root)
    for (const name of new Set([...files.keys(), ...Object.keys(old?.files ?? {})])) {
      const path = join(root, safeName(name))
      for (let dir = dirname(path); dir !== root; dir = dirname(dir)) directory(dir)
      const text = read(path)
      const priorHash = old?.files[name]
      const next = files.get(name) ?? null
      check(priorHash || text === null, `Existing file not owned by JStack: ${path}`)
      if (removing && text === null) {
        console.log('Already removed:', path)
        continue
      }
      const matchesKit = text !== null && next !== null && digest(text) === digest(next)
      if (priorHash && !matchesKit && (text === null || digest(text) !== priorHash)) {
        if (removing && text !== null) {
          const backup = join(personal, 'saved', hash(target), key, digest(text), name)
          const previous = read(backup)
          check(previous === null || previous === text, `Conflicting backup: ${backup}`)
          console.log('SAVE local edit before removal:', backup)
          plan(backup, previous, text)
          plan(path, text, null)
          continue
        }
        console.log('KEEP local change:', path)
        hashes[name] = priorHash
        plan(path, text, text)
      } else {
        if (next !== null) hashes[name] = digest(next)
        plan(path, text, matchesKit ? text : next)
      }
    }
    record[key] = { section, files: hashes, directories: [...directories] }
  }

  const override = join(codex, 'AGENTS.override.md')
  const activeOverride = existsSync(override) && (!global || !!read(override).trim())
  const doc = prior?.override ?? activeOverride
  record.override = doc
  check(removing || doc || !activeOverride, 'AGENTS.override.md now shadows the installation. Resolve the conflict before updating.')
  provider('codex', doc ? override : join(codex, 'AGENTS.md'), paths.skills)
  if (both) provider('anthropic', join(global ? claude : target, 'CLAUDE.md'), join(claude, 'skills'))
  plan(receipt, saved, removing ? null : JSON.stringify(record, null, 2) + '\n')
  const token = hash(JSON.stringify([action, snapshot])).slice(0, 16)
  if (!changes.length) return console.log('No changes.')
  if (values.apply === undefined) return console.log(`Preview only. To accept, repeat with --apply ${token}`)
  check(values.apply === token, 'Plan changed or invalid token. Preview again without --apply.')
  commit(changes, cleanup)
  console.log('Applied. Start a new agent session to check discovery.')
}

try { run() }
catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
