import { Icon } from '../components/Icon'
import { hex } from '../components/accent'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame, cols } from '../components/SlideFrame'
import { AdTicketPhone } from '../components/visuals/PhoneMockups'
import type { DeckSlide } from '../content'

type S<K extends DeckSlide['kind']> = Extract<DeckSlide, { kind: K }>

const MONO = { fontFamily: 'IBM Plex Mono', fontSize: 16, fill: hex.ink3 }
const SANS = 'IBM Plex Sans'
/** Whole numbers stay whole (₹40), others keep two decimals (₹5.02). */
const amt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2))

/** Slide 4 (Q7): revenue and expenditure on one axis; the implied surplus is the labelled gap. */
export function TgFinancialPosition({ s }: { s: S<'tg-financial-position'> }) {
  const W = cols(7)
  const x = (v: number) => (v / s.axisMax) * W
  const ticks = Array.from({ length: s.axisMax / s.axisStep + 1 }, (_, i) => i * s.axisStep)
  const [rev, exp] = s.bars
  return (
    <SlideFrame headline={s.headline} headlineCols={10}>
      <div className="flex h-full gap-8">
        <div className="flex shrink-0 flex-col justify-center" style={{ width: W }}>
          <div className="font-mono text-[16px] text-ink-3">{s.axisLabel}</div>
          {[rev, exp].map((b, i) => (
            <Reveal key={b.label} delay={0.06 + i * 0.08} className="mt-10">
              <div className="flex items-baseline justify-between">
                <span className="text-[24px] font-medium text-ink">{b.label}</span>
                <span className="font-mono text-[16px] text-ink-3">{b.note}</span>
              </div>
              <div className="relative mt-3 h-[76px]" style={{ width: W }}>
                <Grow delay={0.1 + i * 0.08} className={`absolute inset-y-0 left-0 ${i === 0 ? 'bg-forest' : 'bg-slate'}`} style={{ width: x(b.numeric) }} />
                <span
                  className="absolute top-1/2 -translate-y-1/2 pr-5 text-right text-[34px] font-light text-paper tnum"
                  style={{ width: x(b.numeric) }}
                >
                  {b.value}
                </span>
                {i === 1 && (
                  <div
                    className="absolute inset-y-0 border-2 border-dashed border-brick"
                    style={{ left: x(exp.numeric), width: x(rev.numeric) - x(exp.numeric) }}
                  />
                )}
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="relative mt-4" style={{ width: W }}>
            <div className="text-right">
              <div className="text-[44px] font-light leading-none text-brick tnum">{s.gap.value}</div>
              <div className="mt-2 text-[20px] text-ink">{s.gap.label}</div>
              <div className="font-mono text-[14px] text-ink-3">{s.gap.note}</div>
            </div>
          </Reveal>
          <div className="relative mt-6 h-6 border-t border-ink-3" style={{ width: W }}>
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute top-1.5 font-mono text-[14px] text-ink-3 tnum"
                style={{ left: x(t), transform: t === 0 ? 'none' : t === s.axisMax ? 'translateX(-100%)' : 'translateX(-50%)' }}
              >
                {t.toLocaleString('en-IN')}
              </span>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="flex flex-1 flex-col border-l border-rule pl-12">
          <div className="font-mono text-[16px] text-ink-3">{s.side.title}</div>
          <ul className="mt-2">
            {s.side.lines.map((l) => (
              <li key={l} className="border-t border-rule py-4 text-[23px] leading-snug text-ink-2 first:border-t-0">
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-auto border-l-4 border-forest pl-5 text-[26px] leading-snug text-ink">{s.side.pointer}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/** Slide 5 (Q3): the ticket with its ad slot, then the funnel with widths to scale. */
export function TgAdFunnel({ s }: { s: S<'tg-ad-funnel'> }) {
  const barMax = 900
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 gap-16">
          <Reveal className="flex shrink-0 flex-col items-center">
            <AdTicketPhone sponsor={s.adSlot.sponsor} offer={s.adSlot.offer} width={276} height={480} />
            <p className="mt-3 w-[276px] text-center font-mono text-[14px] leading-snug text-ink-3">{s.adSlot.place}</p>
          </Reveal>

          <div className="flex flex-1 flex-col justify-between">
            {s.steps.map((st, i) => (
              <Reveal key={st.label} delay={0.06 + i * 0.06}>
                {st.operator && <div className="mb-1.5 font-mono text-[15px] text-ink-3">{st.operator}</div>}
                <div className="flex items-center gap-8">
                  <div className="w-[350px] shrink-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className={`font-light leading-none tnum ${st.highlight ? 'text-[64px] text-brick' : 'text-[52px] text-ink'}`}>{st.value}</span>
                      <span className="whitespace-nowrap font-mono text-[18px] text-ink-3">{st.unit}</span>
                    </div>
                    <div className="mt-1.5 text-[18px] leading-snug text-ink-2">{st.label}</div>
                  </div>
                  {st.widthPct > 0 ? (
                    <div className="relative h-[40px]" style={{ width: barMax }}>
                      <div className="absolute inset-0 bg-paper-2" />
                      <Grow delay={0.1 + i * 0.06} className="absolute inset-y-0 left-0 bg-forest" style={{ width: `${st.widthPct}%` }} />
                    </div>
                  ) : (
                    <div className="font-mono text-[15px] leading-snug text-ink-3" style={{ width: barMax }}>
                      {s.scaleNote}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.3} className="mt-6 grid grid-cols-[1fr_1fr_auto] items-baseline gap-10 border-t border-rule pt-4 text-[19px] leading-snug">
          <div>
            <span className="mr-3 font-mono text-[14px] uppercase tracking-[0.06em] text-forest">Allowed</span>
            <span className="text-ink">{s.allowed}</span>
          </div>
          <div>
            <span className="mr-3 font-mono text-[14px] uppercase tracking-[0.06em] text-ink-3">Not allowed</span>
            <span className="text-ink">{s.notAllowed}</span>
          </div>
          <div className="max-w-[360px] text-ink-2">{s.policyNote}</div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

const columnFill = [hex.forest, hex.slate]

/** Slide 6 (Q6, Q3): one chart, three columns at 1:2:4. The figure to plan on is brick. */
export function TgRevenueProjections({ s }: { s: S<'tg-revenue-projections'> }) {
  const W = cols(7)
  const H = 660
  const m = { l: 88, r: 24, t: 56, b: 150 }
  const pw = W - m.l - m.r
  const ph = H - m.t - m.b
  const y = (v: number) => m.t + ph - (v / s.yMax) * ph
  const slot = pw / s.columns.length
  const bw = 168
  const ticks = Array.from({ length: s.yMax / s.yStep + 1 }, (_, i) => i * s.yStep)
  let other = 0
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full gap-8">
        <Reveal className="shrink-0" style={{ width: W }}>
          <svg width={W} height={H} role="img" aria-label="Annual revenue at three rates per digital ticket">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={hex.rule} strokeWidth={t === 0 ? 2 : 1} />
                <text x={m.l - 14} y={y(t) + 5} textAnchor="end" style={MONO}>
                  {t}
                </text>
              </g>
            ))}
            <text x={0} y={16} style={MONO}>
              {s.yLabel}
            </text>
            {s.columns.map((c, i) => {
              const cx = m.l + slot * i + slot / 2
              const fill = c.highlight ? hex.brick : columnFill[other++ % columnFill.length]
              return (
                <g key={c.key}>
                  <rect x={cx - bw / 2} y={y(c.annualCr)} width={bw} height={y(0) - y(c.annualCr)} fill={fill} />
                  <text x={cx} y={y(c.annualCr) - 16} textAnchor="middle" style={{ fontFamily: SANS, fontSize: c.highlight ? 40 : 32, fontWeight: 300, fill: c.highlight ? hex.brick : hex.ink }}>
                    {c.annualText}
                  </text>
                  <text x={cx} y={H - m.b + 40} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 28, fontWeight: 500, fill: hex.ink }}>
                    {c.yieldLabel}
                  </text>
                  <text x={cx} y={H - m.b + 70} textAnchor="middle" style={{ ...MONO, fontSize: 15 }}>
                    {c.scenario}
                  </text>
                  <text x={cx} y={H - m.b + 92} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 17, fill: c.highlight ? hex.brick : hex.ink2 }}>
                    {c.tag}
                  </text>
                </g>
              )
            })}
            <text x={m.l + pw / 2} y={H - 10} textAnchor="middle" style={MONO}>
              {s.xLabel}
            </text>
          </svg>
        </Reveal>

        <div className="flex flex-1 flex-col border-l border-rule pl-12">
          <Reveal delay={0.08}>
            <div className="font-mono text-[16px] text-ink-3">Formula</div>
            <p className="mt-2 text-[24px] leading-snug text-ink">{s.formula}</p>
          </Reveal>
          <Reveal delay={0.14} className="mt-12">
            <div className="font-mono text-[16px] text-ink-3">{s.sideTitle}</div>
            <ul className="mt-2">
              {s.points.map((p) => (
                <li key={p} className="border-t border-rule py-4 text-[22px] leading-snug text-ink-2">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/** Slide 7 (Q6, Q2): one table, six channels. Unconfirmed status rows carry a hatch swatch. */
export function TgRevenueChannels({ s }: { s: S<'tg-revenue-channels'> }) {
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full flex-col">
        <Reveal>
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-rule font-mono text-[16px] text-ink-3">
                <th className="w-[470px] pb-2.5 font-normal">{s.columns[0]}</th>
                <th className="w-[430px] pb-2.5 font-normal">{s.columns[1]}</th>
                <th className="w-[430px] pb-2.5 font-normal">{s.columns[2]}</th>
                <th className="pb-2.5 font-normal">{s.columns[3]}</th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r.channel} className="border-b border-rule align-middle">
                  <td className="py-[26px] pr-6">
                    <div className="flex items-center gap-4">
                      <Icon name={r.icon} size={26} className="shrink-0 text-ink-2" />
                      <span className="text-[25px] font-medium leading-snug text-ink">{r.channel}</span>
                    </div>
                  </td>
                  <td className="py-[26px] pr-6 text-[22px] leading-snug text-ink-2">{r.payer}</td>
                  <td className="py-[26px] pr-6 text-[22px] leading-snug text-ink-2">{r.measure}</td>
                  <td className="py-[26px]">
                    <div className="flex items-center gap-3">
                      <span className={`h-4 w-4 shrink-0 ${r.unconfirmed ? 'hatch-slate' : 'bg-forest'}`} />
                      <span className={`text-[20px] leading-snug ${r.unconfirmed ? 'text-ink-3' : 'text-ink'}`}>{r.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal delay={0.14} className="mt-auto border-l-4 border-forest pl-5">
          <p className="text-[24px] leading-snug text-ink">{s.note}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/** Slide 8 (Q7, Q2): range waterfall of TGSRTC gains; the Mahalakshmi sensitivity sits apart, hatched, never added. */
export function TgGovBenefits({ s }: { s: S<'tg-gov-benefits'> }) {
  const W = cols(8)
  const H = 540
  const m = { l: 70, r: 10, t: 56, b: 80 }
  const pw = W - m.l - m.r
  const ph = H - m.t - m.b
  const y = (v: number) => m.t + ph - (v / s.yMax) * ph
  const n = s.steps.length + 1
  const slot = pw / n
  const bw = 150
  const ticks = Array.from({ length: s.yMax / s.yStep + 1 }, (_, i) => i * s.yStep)
  let base = 0
  const bars = s.steps.map((st) => {
    const b = { ...st, base }
    base += st.low
    return b
  })
  const solidTotal = s.steps.filter((st) => !st.unconfirmed).reduce((a, st) => a + st.low, 0)
  const maxBar = Math.max(...s.sensitivity.bars.map((b) => b.value))

  return (
    <SlideFrame headline={s.headline} headlineCols={12}>
      <div className="flex h-full gap-8">
        <div className="flex shrink-0 flex-col" style={{ width: W }}>
          <Reveal>
            <svg width={W} height={H} role="img" aria-label="What TGSRTC could gain each year">
              <defs>
                <pattern id="hatch-f" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="12" height="12" fill={hex.paper} />
                  <rect width="6" height="12" fill={hex.forest} />
                </pattern>
                <pattern id="hatch-f-light" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="12" height="12" fill={hex.paper} />
                  <rect width="3" height="12" fill={hex.sage} />
                </pattern>
              </defs>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke={hex.rule} strokeWidth={t === 0 ? 2 : 1} />
                  <text x={m.l - 14} y={y(t) + 5} textAnchor="end" style={MONO}>
                    {t}
                  </text>
                </g>
              ))}
              <text x={0} y={16} style={MONO}>
                {s.yLabel}
              </text>
              {bars.map((b, i) => {
                const cx = m.l + slot * i + slot / 2
                const x = cx - bw / 2
                const solid = b.unconfirmed ? 'url(#hatch-f)' : hex.forest
                const range = b.unconfirmed ? 'url(#hatch-f-light)' : hex.sage
                return (
                  <g key={b.label}>
                    <rect x={x} y={y(b.base + b.high)} width={bw} height={y(b.base + b.low) - y(b.base + b.high)} fill={range} stroke={b.unconfirmed ? hex.sage : 'none'} />
                    <rect x={x} y={y(b.base + b.low)} width={bw} height={y(b.base) - y(b.base + b.low)} fill={solid} stroke={b.unconfirmed ? hex.forest : 'none'} strokeWidth={2} />
                    <line x1={x + bw} x2={x + slot} y1={y(b.base + b.low)} y2={y(b.base + b.low)} stroke={hex.ink3} strokeDasharray="4 4" />
                    <text x={cx} y={y(b.base + b.high) - 12} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 21, fill: hex.ink }}>
                      {`₹${amt(b.low)} to ${amt(b.high)}`}
                    </text>
                    <text x={cx} y={H - m.b + 32} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 19, fontWeight: 500, fill: hex.ink }}>
                      {b.label}
                    </text>
                    <text x={cx} y={H - m.b + 56} textAnchor="middle" style={{ ...MONO, fontSize: 14 }}>
                      {b.sub}
                    </text>
                  </g>
                )
              })}
              {(() => {
                const cx = m.l + slot * (n - 1) + slot / 2
                const x = cx - bw / 2
                return (
                  <g>
                    <rect x={x} y={y(s.total.high)} width={bw} height={y(s.total.low) - y(s.total.high)} fill={hex.sage} />
                    <rect x={x} y={y(s.total.low)} width={bw} height={y(solidTotal) - y(s.total.low)} fill="url(#hatch-f)" stroke={hex.forest} strokeWidth={2} />
                    <rect x={x} y={y(solidTotal)} width={bw} height={y(0) - y(solidTotal)} fill={hex.forest} />
                    <text x={cx} y={y(s.total.high) - 12} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 24, fontWeight: 500, fill: hex.brick }}>
                      {`₹${amt(s.total.low)} to ${amt(s.total.high)}`}
                    </text>
                    <text x={cx} y={H - m.b + 32} textAnchor="middle" style={{ fontFamily: SANS, fontSize: 19, fontWeight: 500, fill: hex.ink }}>
                      {s.total.label}
                    </text>
                  </g>
                )
              })()}
            </svg>
          </Reveal>
          <Reveal delay={0.14} className="mt-auto border-t border-rule pt-4">
            <div className="flex justify-between font-mono text-[14px] text-ink-3">
              <span>{s.termsLabel}</span>
              <span>{s.legend}</span>
            </div>
            <ul className="mt-2 grid grid-cols-3 gap-6">
              {s.terms.map((t) => (
                <li key={t} className="text-[18px] leading-snug text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="flex flex-1 flex-col border-l border-rule pl-12 text-ink-3">
          <div className="font-mono text-[14px] uppercase tracking-[0.06em]">{s.sensitivity.tag}</div>
          <div className="mt-3 text-[22px] font-medium leading-snug text-ink-2">{s.sensitivity.title}</div>
          <div className="mt-6 flex flex-col gap-4">
            {s.sensitivity.bars.map((b) => (
              <div key={b.label} className="flex items-center gap-4">
                <span className="w-10 font-mono text-[15px]">{b.label}</span>
                <div className="hatch-ink h-[26px]" style={{ width: `${(b.value / maxBar) * 280}px` }} />
                <span className="text-[17px] tnum">{b.text}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[16px] leading-snug">{s.sensitivity.base}</p>
          <p className="mt-auto border-t border-rule pt-3 text-[18px] text-ink-2">{s.sensitivity.never}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
