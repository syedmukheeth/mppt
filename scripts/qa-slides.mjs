/**
 * Visual QA: render every slide at 1920×1080 in print mode, save a PNG per slide and flag overflow.
 *
 *   node scripts/qa-slides.mjs [baseUrl]     default http://localhost:5173/
 *
 * Writes exports/qa/NN-<id>.png and prints slides where text overflows its box or the slide frame.
 */
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:5173/'
const edition = process.env.EDITION === 'tg' ? 'tg' : ''
const dir = edition ? 'exports/qa-tg' : 'exports/qa'
mkdirSync(dir, { recursive: true })

let browser
for (const channel of ['chrome', 'msedge']) {
  try {
    browser = await chromium.launch({ channel })
    break
  } catch {
    /* next */
  }
}
if (!browser) throw new Error('No Chrome/Edge found')

const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(`${base}?print&clean${edition ? '&edition=tg' : ''}`, { waitUntil: 'networkidle' })
await page.waitForSelector('body[data-ready="1"]', { timeout: 30_000 })
await page.waitForTimeout(500)

const report = await page.evaluate(() => {
  const frames = [...document.querySelectorAll('div[style*="break-after"]')]
  return frames.map((frame, i) => {
    const fr = frame.getBoundingClientRect()
    const issues = []
    for (const el of frame.querySelectorAll('*')) {
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) continue
      const style = getComputedStyle(el)
      if (style.position === 'absolute' && el.closest('svg')) continue
      const text = (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) || false
      if (!text) continue
      if (r.bottom > fr.bottom - 2 || r.right > fr.right - 2 || r.left < fr.left + 2) issues.push(`outside frame: "${el.textContent.trim().slice(0, 60)}"`)
      if (el.scrollHeight > el.clientHeight + 4 && style.overflow !== 'visible') issues.push(`clipped: "${el.textContent.trim().slice(0, 60)}"`)
    }
    // footer collision: any main-content text below the footer's top
    const footer = frame.querySelector('footer')
    if (footer) {
      const ft = footer.getBoundingClientRect().top
      const main = frame.querySelector('main')
      if (main) {
        for (const el of main.querySelectorAll('*')) {
          const r = el.getBoundingClientRect()
          if (r.height && r.bottom > ft + 1 && el.textContent.trim() && el.children.length === 0)
            issues.push(`hits footer: "${el.textContent.trim().slice(0, 60)}"`)
        }
      }
    }
    return { n: i + 1, issues: [...new Set(issues)].slice(0, 6) }
  })
})

const frames = await page.$$('div[style*="break-after"]')
for (let i = 0; i < frames.length; i++) {
  await frames[i].screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}.png` })
}
await browser.close()

const bad = report.filter((r) => r.issues.length)
console.log(`${report.length} slides rendered, ${bad.length} with layout issues`)
for (const r of bad) console.log(`  #${r.n}: ${r.issues.join(' | ')}`)
