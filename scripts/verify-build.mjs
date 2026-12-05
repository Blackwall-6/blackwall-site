#!/usr/bin/env node
// End-to-end check of the production build against the real GitHub Pages path.
//
//   npm run verify
//
// Builds the site, serves dist/ under /blackwall-site/ (the path Pages uses),
// and drives it in headless Chromium. Fails on any console error, missing
// status data, wrong default language, or horizontal overflow.
import { execSync } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdirSync, readFileSync, readdirSync, existsSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const OUT = join(ROOT, 'test-results')
const BASE = '/blackwall-site/'
const PORT = 4173
const ORIGIN = `http://127.0.0.1:${PORT}`

const failures = []
function check(name, condition, detail = '') {
  if (condition) {
    console.log(`  ok   ${name}`)
  } else {
    failures.push(`${name}${detail ? ` (${detail})` : ''}`)
    console.log(`  FAIL ${name}${detail ? ` (${detail})` : ''}`)
  }
}

function rgbChannels(value) {
  const match = value.match(/rgba?\(([^)]+)\)/)
  if (!match) return null
  const [r, g, b] = match[1].split(',').map(Number)
  return [r, g, b].every(Number.isFinite) ? [r, g, b] : null
}

function luminance([r, g, b]) {
  const channel = (value) => {
    const channelValue = value / 255
    return channelValue <= 0.04045 ? channelValue / 12.92 : ((channelValue + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function contrastRatio(foreground, background) {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.map': 'application/json',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
}

function serve() {
  const server = createServer((req, res) => {
    const url = new URL(req.url, ORIGIN)
    let pathname = decodeURIComponent(url.pathname)
    if (!pathname.startsWith(BASE)) {
      res.writeHead(404, { 'content-type': 'text/plain' })
      res.end('not found')
      return
    }
    pathname = pathname.slice(BASE.length)
    if (pathname === '' || pathname.endsWith('/')) pathname += 'index.html'
    const file = join(DIST, normalize(pathname))
    if (!file.startsWith(DIST) || !existsSync(file)) {
      res.writeHead(404, { 'content-type': 'text/plain' })
      res.end('not found')
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    res.end(readFileSync(file))
  })
  return new Promise((done) => server.listen(PORT, '127.0.0.1', () => done(server)))
}

console.log('build')
execSync('npm run build', { cwd: ROOT, stdio: 'inherit' })

const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf8')
check('dist/index.html exists', indexHtml.length > 0)
check('dist assets use the Pages base path', indexHtml.includes(`${BASE}assets/`))
check('dist html declares English', /<html lang="en"/.test(indexHtml))

mkdirSync(OUT, { recursive: true })
const server = await serve()

// Use Playwright's own Chromium when it is installed, otherwise fall back to any
// Chromium build already on the machine, so the check runs without a download.
function chromiumCandidates() {
  const candidates = [undefined]
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) candidates.push(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE)
  const cache = process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'ms-playwright') : null
  if (cache && existsSync(cache)) {
    for (const entry of readdirSync(cache)) {
      if (!entry.startsWith('chromium-')) continue
      for (const sub of ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe', 'chrome-linux/chrome']) {
        const candidate = join(cache, entry, sub)
        if (existsSync(candidate)) candidates.push(candidate)
      }
    }
  }
  for (const candidate of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ]) {
    if (existsSync(candidate)) candidates.push(candidate)
  }
  return candidates
}

async function launch() {
  for (const candidate of chromiumCandidates()) {
    try {
      return await chromium.launch(candidate ? { executablePath: candidate } : {})
    } catch {
      /* try the next candidate */
    }
  }
  throw new Error('no usable Chromium build: run `npx playwright install chromium` first')
}

const browser = await launch()

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  const failedRequests = []
  page.on('requestfailed', (request) => failedRequests.push(request.url()))

  await page.goto(`${ORIGIN}${BASE}`, { waitUntil: 'networkidle' })

  // Default language: English, whatever the visitor's locale.
  check('document lang is en', (await page.getAttribute('html', 'lang')) === 'en')
  const h1 = (await page.textContent('h1'))?.trim() ?? ''
  check('hero headline is English', h1.includes('Xbox Series X|S titles'), h1)
  check('stage chip comes from status data', (await page.textContent('.chip-accent'))?.includes('Stage 3 of 4'))

  // Status section.
  const stageCards = await page.locator('.stage').count()
  check('five stages rendered', stageCards === 5, String(stageCards))
  const activeStages = await page.locator('.stage[data-state="active"]').count()
  check('active stages highlighted', activeStages >= 1, String(activeStages))
  const gateIds = await page.locator('.gate .gate-id').allTextContents()
  check('gates G1-G3 rendered', ['G1', 'G2', 'G3'].every((id) => gateIds.includes(id)), gateIds.join(','))
  const gateStates = await page.locator('.gate[data-state="pass"]').count()
  check('gate states shown', gateStates === 3, String(gateStates))
  const trackRows = await page.locator('.track').count()
  check('four task tracks rendered', trackRows === 4, String(trackRows))
  const overall = (await page.textContent('.score-value'))?.replace(/\s+/g, '') ?? ''
  check('task totals rendered', /^\d+\/\d+$/.test(overall), overall)
  const blockedLegend = page.locator('.legend .legend-blocked')
  const blockedText = (await blockedLegend.innerText()) ?? ''
  check('blocked task count rendered', (await blockedLegend.count()) === 1 && /\d+ blocked/.test(blockedText), blockedText)
  check('blocked bar segment rendered', (await page.locator('.score-bars .bar .fill.blocked').count()) === 1)
  const statusColours = await page.evaluate(() => {
    const background = (selector) => {
      const el = document.querySelector(selector)
      return el ? window.getComputedStyle(el).backgroundColor : ''
    }
    return {
      swatches: ['.swatch-done', '.swatch-active', '.swatch-blocked', '.swatch-queued'].map(background),
      barFills: ['.bar .fill.done', '.bar .fill.active', '.bar .fill.blocked'].map(background),
      stageFills: ['.stage[data-state="done"] .pct-fill', '.stage[data-state="active"] .pct-fill'].map(background),
    }
  })
  check(
    'status legend uses four distinct colours',
    new Set(statusColours.swatches).size === 4 && statusColours.swatches.every(Boolean),
    statusColours.swatches.join(' | '),
  )
  check(
    'done, active and blocked bars use different colours',
    new Set(statusColours.barFills).size === 3 && statusColours.barFills.every(Boolean),
    statusColours.barFills.join(' | '),
  )
  check(
    'done and active stage fills use different colours',
    new Set(statusColours.stageFills).size === 2 && statusColours.stageFills.every(Boolean),
    statusColours.stageFills.join(' | '),
  )
  const palette = await page.evaluate(() => {
    const probe = document.createElement('span')
    document.body.appendChild(probe)
    const tokens = Object.fromEntries(
      ['done', 'active', 'blocked', 'queued', 'pass', 'fail'].map((state) => {
        probe.style.color = `var(--status-${state})`
        return [state, window.getComputedStyle(probe).color]
      }),
    )
    probe.remove()
    return {
      tokens,
      panel: window.getComputedStyle(document.querySelector('.score')).backgroundColor,
      track: window.getComputedStyle(document.querySelector('.score-bars .bar')).backgroundColor,
    }
  })
  const panel = rgbChannels(palette.panel)
  const track = rgbChannels(palette.track)
  const panelContrast = Object.fromEntries(
    Object.entries(palette.tokens).map(([state, color]) => {
      const channels = rgbChannels(color)
      return [state, channels && panel ? contrastRatio(channels, panel) : Number.NaN]
    }),
  )
  const trackContrast = Object.fromEntries(
    Object.entries(palette.tokens).map(([state, color]) => {
      const channels = rgbChannels(color)
      return [state, channels && track ? contrastRatio(channels, track) : Number.NaN]
    }),
  )
  const formatRatios = (ratios) =>
    Object.entries(ratios)
      .map(([state, ratio]) => `${state} ${Number.isFinite(ratio) ? ratio.toFixed(2) : 'n/a'}`)
      .join(', ')
  check(
    'status colours meet 4.5:1 against the panel',
    Object.values(panelContrast).every((ratio) => ratio >= 4.5),
    formatRatios(panelContrast),
  )
  check(
    'status bar fills meet 3:1 against the track',
    Object.values(trackContrast).every((ratio) => ratio >= 3),
    formatRatios(trackContrast),
  )
  check('CI state rendered', (await page.locator('.ci-value').innerText()).length > 0)
  const stagePercents = await page.locator('.stage .pct-value').allTextContents()
  check(
    'stage percentages rendered',
    stagePercents.length === 5 && stagePercents.every((text) => /^\d+%$/.test(text.trim())),
    stagePercents.join(','),
  )

  // Sections added beside the status panel.
  const featureCards = await page.locator('#features .card').count()
  check('feature cards rendered', featureCards === 6, String(featureCards))
  const faqItems = await page.locator('#faq details').count()
  check('faq items rendered', faqItems === 7, String(faqItems))
  await page.locator('#faq summary').first().click()
  const faqOpen = await page.locator('#faq details').first().getAttribute('open')
  check('faq accordion opens', faqOpen !== null)
  const faqAccents = await page.evaluate(() =>
    [...document.querySelectorAll('#faq .item')].map((item) => window.getComputedStyle(item).borderLeftColor),
  )
  check(
    'FAQ rows use the signal palette',
    new Set(faqAccents).size >= 5 && faqAccents.every(Boolean),
    [...new Set(faqAccents)].join(' | '),
  )
  const footerAccents = await page.evaluate(() =>
    [...document.querySelectorAll('.footer-nav a')].map((link) =>
      window.getComputedStyle(link, '::before').backgroundColor,
    ),
  )
  check(
    'footer links use the signal palette',
    new Set(footerAccents).size >= 5 && footerAccents.every(Boolean),
    [...new Set(footerAccents)].join(' | '),
  )

  // The contribution section is mounted and the private-access message is explicit.
  const contribute = page.locator('#contribute')
  check('contribute section is mounted', (await contribute.count()) === 1)
  check(
    'private development is explicit',
    ((await contribute.innerText()) ?? '').toLowerCase().includes('private repository'),
  )
  check(
    'hero states the private repository',
    ((await page.textContent('.hero .privacy')) ?? '').toLowerCase().includes('private repository'),
  )
  const discordHref = await page.getAttribute('.header-discord', 'href')
  check(
    'header Discord button points at the invite',
    discordHref === 'https://discord.gg/eeuYhcP3av',
    discordHref ?? '',
  )
  check('header Discord button is visible', await page.locator('.header-discord').isVisible())
  const navBox = await page.locator('.links').boundingBox()
  const discordBox = await page.locator('.header-discord').boundingBox()
  const langBox = await page.locator('.lang').boundingBox()
  check(
    'Discord sits between navigation and language switch',
    !!navBox &&
      !!discordBox &&
      !!langBox &&
      navBox.x + navBox.width <= discordBox.x + 1 &&
      discordBox.x + discordBox.width <= langBox.x + 1,
    [navBox?.x, discordBox?.x, langBox?.x].join(' | '),
  )
  check('Source button removed from header', (await page.locator('.site-header .source, .site-header .mobile-source').count()) === 0)
  check('no public source links rendered', (await page.locator('a[href^="https://github.com/"]').count()) === 0)

  // Tabs.
  const firstTitle = (await page.textContent('#content-title'))?.trim() ?? ''
  await page.getByRole('tab', { name: 'Advanced' }).click()
  const secondTitle = (await page.textContent('#content-title'))?.trim() ?? ''
  check('tabs switch content', firstTitle !== secondTitle, `${firstTitle} -> ${secondTitle}`)
  check('advanced panel has a code block', (await page.locator('.code').count()) === 1)

  // Language toggle keeps working and returns to English.
  await page.getByRole('button', { name: 'Português' }).click()
  const ptHeadline = (await page.textContent('h1'))?.trim() ?? ''
  check('toggle switches to Portuguese', ptHeadline.includes('Títulos do Xbox Series X|S'), ptHeadline)
  check('document lang follows the toggle', (await page.getAttribute('html', 'lang')) === 'pt-PT')
  check(
    'no Netwatch/barrier caption remains',
    !/NETWATCH|BARRIER ONLINE|BARREIRA ONLINE/i.test((await page.textContent('body')) ?? ''),
  )
  check(
    'primary nav label follows the toggle',
    (await page.getAttribute('.links', 'aria-label')) === 'Navegação principal',
    (await page.getAttribute('.links', 'aria-label')) ?? '',
  )
  check(
    'nav labels follow the toggle',
    ((await page.textContent('.links a')) ?? '').includes('Estado'),
    (await page.textContent('.links a')) ?? '',
  )
  check(
    'private notice follows the toggle',
    ((await page.textContent('.hero .privacy')) ?? '').includes('repositório privado'),
  )
  await page.screenshot({ path: join(OUT, 'site-pt-desktop.png'), fullPage: true })
  await page.getByRole('button', { name: 'English' }).click()
  check('toggle returns to English', ((await page.textContent('h1')) ?? '').includes('Xbox Series X|S titles'))

  // Smooth scrolling would race the capture, so jump instantly.
  const jump = async (target) => {
    await page.evaluate((to) => window.scrollTo({ top: to, behavior: 'instant' }), target)
    await page.waitForTimeout(150)
  }
  await jump(0)
  await page.screenshot({ path: join(OUT, 'site-en-hero.png') })
  await jump(await page.evaluate(() => document.getElementById('status').offsetTop))
  await page.screenshot({ path: join(OUT, 'site-en-status.png') })
  await page.screenshot({ path: join(OUT, 'site-en-desktop.png'), fullPage: true })

  // The desktop nav gains a Discord button; it must still fit below 1080px.
  const tablet = await browser.newPage({ viewport: { width: 1024, height: 800 } })
  await tablet.goto(`${ORIGIN}${BASE}`, { waitUntil: 'networkidle' })
  const tabletOverflow = await tablet.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  check('no horizontal overflow at 1024px', tabletOverflow <= 0, `${tabletOverflow}px`)
  check('header Discord button visible at 1024px', await tablet.locator('.header-discord').isVisible())
  await tablet.close()

  // Narrow tablet and small-phone widths must keep the header controls inside the page.
  for (const width of [360, 768]) {
    const viewportPage = await browser.newPage({ viewport: { width, height: 800 } })
    await viewportPage.goto(`${ORIGIN}${BASE}`, { waitUntil: 'networkidle' })
    const viewportOverflow = await viewportPage.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    check(`no horizontal overflow at ${width}px`, viewportOverflow <= 0, `${viewportOverflow}px`)
    check(`header Discord button visible at ${width}px`, await viewportPage.locator('.header-discord').isVisible())
    await viewportPage.close()
  }

  // Mobile layout must not scroll sideways.
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await mobile.goto(`${ORIGIN}${BASE}`, { waitUntil: 'networkidle' })
  const overflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  check('no horizontal overflow at 390px', overflow <= 0, `${overflow}px`)

  // The compact header must keep Status and FAQ reachable on phones.
  const menuButton = mobile.getByRole('button', { name: 'Menu' })
  check('mobile menu button is visible', await menuButton.isVisible())
  await menuButton.click()
  const mobileNav = mobile.locator('#mobile-nav')
  check('mobile menu opens', await mobileNav.isVisible())
  const mobileLinks = (await mobileNav.locator('a').allTextContents()).map((text) => text.trim())
  check(
    'mobile menu keeps Status, FAQ and Discord',
    mobileLinks.some((text) => text.startsWith('Status')) &&
      mobileLinks.some((text) => text.startsWith('FAQ')) &&
      mobileLinks.some((text) => text.startsWith('Discord')),
    mobileLinks.join(' | '),
  )
  await mobile.screenshot({ path: join(OUT, 'site-en-mobile-menu.png'), fullPage: false })
  await mobileNav.locator('a[href="#status"]').click()
  await mobile.waitForTimeout(100)
  check('mobile menu closes after navigation', (await mobile.locator('#mobile-nav').count()) === 0)

  await mobile.screenshot({ path: join(OUT, 'site-en-mobile.png'), fullPage: true })

  check('no console errors', errors.length === 0, errors.join(' | '))
  check('no failed requests', failedRequests.length === 0, failedRequests.join(' | '))
} finally {
  await browser.close()
  server.close()
}

if (failures.length > 0) {
  console.error(`\nverify: ${failures.length} check(s) failed`)
  process.exit(1)
}
console.log('\nverify: all checks passed')
