/**
 * Dump the 10 Telangana slides (content + chart data) to exports/telangana-slides.json
 * for the native PowerPoint builder (scripts/build_telangana_pptx.py).
 */
import { mkdirSync, writeFileSync } from 'node:fs'

process.env.EDITION = 'tg'
const { slides } = await import('../src/content/index')
const { EVIDENCE: E } = await import('../src/content/telangana/evidence')
const { CITIES, CITY_NAME, TG, SCNS, yearly, runTG } = await import('../src/content/telangana/model')

const y5 = (x: number[]) => yearly(x)[4]
const b = TG.base
const r2 = (x: number) => Math.round(x * 100) / 100
const charts: Record<string, unknown> = {
  'tg-2-landscape': { type: 'column', title: '₹ per km, Apr–Oct 2026 (TGSRTC, provisional)', categories: ['Earnings per km', 'Cost per km'], series: [{ name: '₹/km', values: [E.gepk.value, E.cpk.value] }], fmt: '0.00' },
  'tg-5-advertising': { type: 'column', title: 'Year-5 advertising gross by city, ₹ Cr (conservative / base / optimistic)', categories: CITIES.map((c) => CITY_NAME[c]), series: SCNS.map((s) => ({ name: s === 'cons' ? 'Conservative' : s === 'base' ? 'Base' : 'Optimistic', values: CITIES.map((c) => r2(y5(TG[s].adCity[c]))) })), fmt: '0.00' },
  'tg-8-revenue': { type: 'column', title: 'Additional revenue to TGSRTC in Year 5, ₹ Cr', categories: ['Conservative', 'Base', 'Optimistic'], series: [
    { name: 'Net new passes', values: SCNS.map((s) => r2(y5(TG[s].tgPassNet))) },
    { name: 'Advertising share (25% of gross)', values: SCNS.map((s) => r2(y5(TG[s].tgAdShare))) },
  ], fmt: '0.00' },
  'tg-9-sharing': { type: 'waterfall', title: 'Year-5 advertising split, base, 25% of gross (₹ Cr)', steps: [
    { label: 'Advertising gross', value: r2(y5(b.adGross)), total: true },
    { label: 'Agency & ad serving (18%)', value: -r2(y5(b.deductions)) },
    { label: 'TGSRTC 25% share', value: -r2(y5(b.tgAdShare)) },
    { label: 'Company share', value: r2(y5(b.coAdShare)), total: true },
  ], compare: [0.2, 0.25, 0.3].map((rate) => ({ rate, gross: r2(y5(runTG('base', 'A', rate, 'gross').tgAdShare)), net: r2(y5(runTG('base', 'A', rate, 'net').tgAdShare)) })) },
}
mkdirSync('exports', { recursive: true })
writeFileSync('exports/telangana-slides.json', JSON.stringify({ slides: slides.map((s) => ({ ...s, chart: charts[s.id] })) }, null, 1))
console.log(`✓ exports/telangana-slides.json (${slides.length} slides)`)
