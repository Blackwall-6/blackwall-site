#!/usr/bin/env node
// Regenerates src/content/core-info.json from the blackwall-core README.
//
// Usage:
//   npm run core-info                 # uses the local `gh` login
//   BLACKWALL_STATUS_TOKEN=... npm run core-info
//
// The site never calls GitHub at runtime: it renders the committed snapshot, so
// the build stays offline and reproducible. Run this to refresh the numbers.
//
// What it reads: the README of Blackwall-xs/blackwall-core keeps its generated
// status block between <!-- BLACKWALL_STATUS_START --> and
// <!-- BLACKWALL_STATUS_END -->. That block carries the headline coverage, the
// export and test counts and one table row per subsystem, which is exactly the
// data the status section publishes. The parser reads those lines rather than
// guessing, and refuses to write anything when a required line is missing.
//
// When `gh` is missing, not authenticated for that private repository, or the
// block no longer parses, the script warns and leaves the committed snapshot in
// place: a stale snapshot is better than a build that cannot run offline.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = resolve(ROOT, 'src/content/core-info.json')

const REPO = 'Blackwall-xs/blackwall-core'
const START = '<!-- BLACKWALL_STATUS_START -->'
const END = '<!-- BLACKWALL_STATUS_END -->'

// Subsystems worth surfacing first: the ones still below full coverage are the
// honest answer to "what is left", so the panel leads with them. The list is
// capped so the panel stays a panel and not a table dump.
const MAX_SUBSYSTEMS = 6

function hasGh() {
  try {
    execFileSync('gh', ['--version'], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

function readme() {
  const env = { ...process.env }
  if (process.env.BLACKWALL_STATUS_TOKEN) env.GH_TOKEN = process.env.BLACKWALL_STATUS_TOKEN
  // application/vnd.github.raw returns the file body, not a base64 envelope.
  return execFileSync('gh', ['api', `repos/${REPO}/readme`, '-H', 'Accept: application/vnd.github.raw'], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
    env,
  })
}

function keepCommitted(reason) {
  console.warn(`core-info: ${reason}; keeping the committed snapshot.`)
  try {
    readFileSync(OUT, 'utf8')
    process.exit(0)
  } catch {
    console.error('core-info: no committed snapshot to fall back to.')
    process.exit(1)
  }
}

// "84.0%" -> 84; "92 of 92" -> { covered: 92, total: 92 }.
const percentOf = (value) => {
  const match = /([\d.]+)\s*%/.exec(value)
  return match ? Number(match[1]) : null
}

const ratioOf = (value) => {
  const match = /(\d+)\s*(?:of|\/)\s*(\d+)/.exec(value)
  return match ? { covered: Number(match[1]), total: Number(match[2]) } : null
}

const numberIn = (value) => {
  const match = /([\d.,]+)/.exec(value)
  return match ? Number(match[1].replace(/,/g, '')) : null
}

function statusBlock(markdown) {
  const start = markdown.indexOf(START)
  const end = markdown.indexOf(END)
  if (start === -1 || end === -1 || end <= start) return null
  return markdown.slice(start + START.length, end)
}

function parse(markdown) {
  const block = statusBlock(markdown)
  if (!block) return { error: 'the status block markers are gone from the README' }

  // The four headline figures share one line, separated by "·", so each field
  // is cut from its own label to the next separator before it is read.
  const field = (label) => {
    const raw = block.split('\n').find((text) => text.includes(`**${label}:**`)) ?? ''
    const after = raw.slice(raw.indexOf(`**${label}:**`) + `**${label}:**`.length)
    return after.split('·')[0].trim()
  }
  const coverageLine = field('Coverage')
  const exportsLine = field('Exports')
  const testsLine = field('Tests')
  const targetLine = field('Target')

  const coverage = ratioOf(coverageLine)
  const coveragePercent = percentOf(coverageLine)
  const tests = ratioOf(testsLine)
  const exports = numberIn(exportsLine)

  if (!coverage || coveragePercent === null) return { error: 'the coverage line is missing or changed shape' }
  if (!tests) return { error: 'the tests line is missing or changed shape' }
  if (exports === null) return { error: 'the exports line is missing or changed shape' }

  // One table row per subsystem: | **name** | `category` | `a of b` | `x%` | details |
  const subsystems = []
  for (const row of block.split('\n')) {
    if (!row.trim().startsWith('|')) continue
    const cells = row.split('|').slice(1, -1).map((cell) => cell.trim())
    if (cells.length < 4) continue
    const name = cells[0].replace(/^\*\*|\*\*$/g, '').trim()
    if (!name || /^-+$/.test(name) || name === 'Subsystem') continue
    const counts = ratioOf(cells[2])
    const percent = percentOf(cells[3])
    if (!counts || percent === null) continue
    subsystems.push({
      name,
      category: cells[1].replace(/`/g, '').trim(),
      covered: counts.covered,
      total: counts.total,
      percent,
    })
  }
  if (subsystems.length === 0) return { error: 'no subsystem table rows could be read' }

  // "243 of the 468 GFX10 opcodes" is the one figure quoted in prose.
  const opcodesMatch = /(\d+)\s+of\s+the\s+(\d+)\s+GFX10 opcodes/.exec(block)

  const remaining = subsystems
    .filter((row) => row.percent < 100)
    .sort((a, b) => a.percent - b.percent || a.name.localeCompare(b.name))

  return {
    coverage: {
      percent: Number(coveragePercent.toFixed(1)),
      covered: coverage.covered,
      total: coverage.total,
    },
    exports,
    tests: { passed: tests.covered, total: tests.total },
    target: targetLine.replace(/`/g, '').trim(),
    opcodes: opcodesMatch
      ? { covered: Number(opcodesMatch[1]), total: Number(opcodesMatch[2]) }
      : null,
    subsystems: (remaining.length > 0 ? remaining : subsystems).slice(0, MAX_SUBSYSTEMS),
    subsystemCount: subsystems.length,
  }
}

if (!hasGh()) keepCommitted('the gh CLI is not available')

let markdown
try {
  markdown = readme()
} catch (error) {
  keepCommitted(`the GitHub API call failed (${String(error.message).split('\n')[0]})`)
}

const parsed = parse(markdown)
if (parsed.error) keepCommitted(parsed.error)

const snapshot = {
  updated: new Date().toISOString().slice(0, 10),
  source: REPO,
  coverage: parsed.coverage,
  exports: parsed.exports,
  tests: parsed.tests,
  target: parsed.target,
  opcodes: parsed.opcodes,
  subsystems: parsed.subsystems,
  subsystemCount: parsed.subsystemCount,
}

writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8')
console.log(
  `core-info: wrote ${OUT} (coverage ${snapshot.coverage.percent}%, ` +
    `${snapshot.coverage.covered}/${snapshot.coverage.total} items, ` +
    `${snapshot.exports} exports, ${snapshot.tests.passed}/${snapshot.tests.total} tests, ` +
    `${snapshot.subsystems.length} of ${snapshot.subsystemCount} subsystems listed)`,
)
