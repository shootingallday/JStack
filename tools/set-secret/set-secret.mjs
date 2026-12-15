import { spawnSync } from 'node:child_process'
import { lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, rmdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative } from 'node:path'
import { parseEnv } from 'node:util'

const usage = 'Usage: node set-secret.mjs NAME --file "<T3 delivery path>"'
const lock = '.env.lock'
const temporary = join(lock, '.env')
const ignore = join(lock, '.gitignore')

class InputError extends Error {}

function check(condition, message) {
  if (!condition) throw new InputError(message)
}

function checkProject() {
  const cwd = realpathSync.native('.')
  check(dirname(cwd) !== cwd && relative(cwd, realpathSync.native(homedir())) !== '', 'Run from the project, not a root or home folder.')
  for (let dir = cwd; ; dir = dirname(dir)) {
    if (lstatSync(join(dir, '.git'), { throwIfNoEntry: false })) {
      const git = spawnSync('git', ['check-ignore', '--quiet', '--', '.env'], { stdio: 'ignore', windowsHide: true })
      check(git.status === 0, 'Git must confirm .env is ignored and untracked before saving.')
      return
    }
    if (dirname(dir) === dir) return
  }
}

function read(file, optional = false) {
  const stat = lstatSync(file, { throwIfNoEntry: false })
  if (!stat && optional) return null
  check(stat?.isFile() && stat.nlink === 1, 'Expected a regular, unlinked file.')
  const bytes = readFileSync(file)
  const text = bytes.toString('utf8')
  check(!text.includes('\0') && bytes.equals(Buffer.from(text)), 'Expected UTF-8 text.')
  return text
}

function update(text, name, value) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const bom = text.startsWith('\uFEFF') ? '\uFEFF' : ''
  const lines = text.slice(bom.length).split(/\r?\n/)
  if (lines.at(-1) === '') lines.pop()
  const kept = lines.filter(line => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return true
    const match = /^(?:export\s+)?([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(trimmed)
    check(match, 'Expected assignments and comments in .env.')
    const raw = match[2]
    if (/^['"`]/.test(raw)) {
      const end = raw.indexOf(raw[0], 1)
      check(end > 0 && /^\s*(?:#.*)?$/.test(raw.slice(end + 1)), 'Expected single-line quoted values in .env.')
    }
    return match[1] !== name
  })
  for (const quote of ["'", '"', '`']) {
    if (value.includes(quote)) continue
    const next = bom + [...kept, `${name}=${quote}${value}${quote}`, ''].join(eol)
    if (parseEnv(next)[name] === value) return next
  }
  throw new InputError('Cannot save the exact value in Node .env format.')
}

function save(name, file) {
  checkProject()
  check(relative('.env', file) !== '', 'Use the T3 delivery file, not .env.')
  const value = read(file).replace(/\r?\n$/, '')
  check(value && !/[\r\n]/.test(value), 'Expected one nonempty line from T3.')
  mkdirSync(lock, { mode: 0o700 })
  try {
    const original = read('.env', true)
    const next = update(original ?? '', name, value)
    writeFileSync(ignore, '*\n', { flag: 'wx' })
    writeFileSync(temporary, next, { mode: 0o600, flag: 'wx' })
    check(read('.env', true) === original, '.env changed. Retry from the current project.')
    renameSync(temporary, '.env')
  } finally {
    rmSync(temporary, { force: true })
    rmSync(ignore, { force: true })
    rmdirSync(lock)
  }
}

const [name, flag, file] = process.argv.slice(2)
if (process.argv.length === 3 && name === '--help') {
  console.log(usage)
} else if (process.argv.length !== 5 || !/^[A-Za-z_]\w*$/.test(name) || flag !== '--file' || !isAbsolute(file)) {
  console.error(usage)
  process.exitCode = 2
} else {
  try {
    save(name, file)
    console.log('Saved to .env.')
  } catch (error) {
    console.error(error instanceof InputError ? error.message : 'Could not complete the update. Check file access and .env.lock.')
    process.exitCode = 1
  }
}
