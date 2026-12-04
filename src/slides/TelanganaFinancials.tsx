import { Icon } from '../components/Icon'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBg, accentBorder, accentHex, accentText, accentTint } from '../components/accent'
import { DigitalTicketPhone } from '../components/visuals/TicketMockups'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 04 — The Financial Opportunity (Executive Summary) ─────────────────── */
export function TgFinancialOpportunity({ s }: { s: Of<'tg-financial-opportunity'> }) {
  return (
    <SlideFrame
      eyebrow="04 · Executive Financial Summary"
      headline={s.headline}
      intro={s.intro}
      footnote={s.footnote}
      badge={{ label: 'Projections & Proposed Terms', tone: 'emerald' }}
      dense
      backdrop="b"
    >
      <div className="flex h-full flex-col justify-between gap-4">
        {/* 4 Large Financial KPI Cards */}
        <div className="grid grid-cols-2 gap-5">
          {s.kpis.map((k, i) => (
            <Reveal key={k.label} delay={0.08 + i * 0.06} className={`card flex flex-col justify-between px-7 py-5 ${accentBorder[k.accent]}`}>
              <div className="flex items-center justify-between gap-4">
                <span className={`font-mono text-[14px] uppercase tracking-[0.14em] ${accentText[k.accent]}`}>{k.tag}</span>
                <span className={`h-2.5 w-2.5 rounded-full ${accentBg[k.accent]}`} />
              </div>
              <div className={`mt-2.5 text-[70px] font-bold leading-none tracking-tight tnum ${accentText[k.accent]}`}>{k.value}</div>
              <div className="mt-3 text-[25px] font-semibold leading-snug text-paper">{k.label}</div>
              <div className="mt-1.5 text-[19px] leading-snug text-mute">{k.sub}</div>
            </Reveal>
          ))}
        </div>

        {/* Bottom 4-step revenue sustainability visual */}
        <Reveal delay={0.32} className="rounded-2xl border border-line-strong bg-ink-2 px-8 py-4">
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-4">
            {s.flowSteps.map((step, idx) => (
              <div key={step.label} className="contents">
                <div className="flex flex-col">
                  <div className={`text-[24px] font-bold leading-tight ${accentText[step.accent]}`}>{step.label}</div>
                  <div className="mt-0.5 text-[18px] text-mute">{step.sub}</div>
                </div>
                {idx < s.flowSteps.length - 1 && (
                  <Icon name="arrowRight" size={26} className="mx-2 shrink-0 text-marigold" />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 09 — Turning Tickets Into Revenue (Funnel + Mockup) ────────────────── */
export function TgAdFunnel({ s }: { s: Of<'tg-ad-funnel'> }) {
  return (
    <SlideFrame
      eyebrow="09 · Commercial Inventory Math"
      headline={s.headline}
      intro={s.businessModel}
      footnote={s.footnote}
      badge={{ label: 'Potential Inventory Funnel · 30% Adoption', tone: 'gold' }}
      dense
      backdrop="a"
    >
      <div className="grid h-full grid-cols-[1.35fr_0.65fr] items-center gap-10">
        {/* Left: Large 6-stage numerical funnel */}
        <div className="flex h-full flex-col justify-between py-1">
          {s.funnelSteps.map((step, i) => (
            <Reveal key={step.label} delay={0.07 + i * 0.05} className="flex items-center gap-6">
              <div className="w-[260px] shrink-0 text-right">
                <div className={`text-[44px] font-bold leading-none tnum ${accentText[step.accent]}`}>{step.value}</div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="relative flex h-[64px] items-center overflow-hidden rounded-xl border border-line bg-ink-2">
                  <Grow
                    delay={0.12 + i * 0.05}
                    className="flex h-full items-center rounded-xl px-5"
                    style={{
                      width: `${step.widthPct}%`,
                      background: `linear-gradient(90deg, ${accentHex[step.accent]}28, ${accentHex[step.accent]}12)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-between gap-4 px-5">
                    <span className="whitespace-nowrap text-[23px] font-semibold text-paper">{step.label}</span>
                    <span className="whitespace-nowrap text-[18px] text-mute">{step.sub}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Right: Smartphone displaying digital ticket + sponsored ad below QR */}
        <Reveal delay={0.25} className="flex flex-col items-center justify-center">
          <DigitalTicketPhone showAd label="Conceptual Interface · Potential Ad Placement Below QR" />
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 10 — Six Revenue Generation Channels ───────────────────────────────── */
export function TgRevenueChannels({ s }: { s: Of<'tg-revenue-channels'> }) {
  return (
    <SlideFrame eyebrow="10 · Diversified Non-Fare Engines" headline={s.headline} footnote={s.footnote} dense backdrop="b">
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-5">
          {s.channels.map((ch, i) => (
            <Reveal key={ch.num} delay={0.06 + i * 0.04} className={`card flex flex-col justify-between p-6 ${accentBorder[ch.accent]}`}>
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentTint[ch.accent]}`}>
                      <Icon name={ch.icon} size={24} />
                    </span>
                    <span className={`font-mono text-[18px] font-bold ${accentText[ch.accent]}`}>{ch.num}</span>
                  </div>
                  <span className="rounded-full border border-line bg-ink px-3.5 py-1 font-mono text-[14px] text-mute">
                    {ch.visualTag}
                  </span>
                </div>
                <h3 className="mt-3.5 text-[30px] font-bold leading-tight text-paper">{ch.title}</h3>
                <p className="mt-1.5 text-[22px] leading-snug text-mute">{ch.description}</p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3 text-[20px]">
                <span className="text-mute">
                  Paid by: <strong className="font-semibold text-paper">{ch.whoPays}</strong>
                </span>
                <span className={`font-semibold ${accentText[ch.accent]}`}>{ch.howEarned}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Additional delivery channel highlight strip */}
        <Reveal delay={0.3}>
          <div className="flex items-center justify-between rounded-2xl border border-emerald/40 bg-emerald/10 px-7 py-4">
            <div className="flex items-center gap-4">
              <Icon name="message" size={26} className="shrink-0 text-emerald" />
              <span className="text-[24px] font-semibold text-paper">{s.whatsappBanner}</span>
            </div>
            <span className="font-mono text-[16px] font-semibold uppercase tracking-wider text-emerald">Non-Fare Only</span>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 11 — Annual Revenue Projections ────────────────────────────────────── */
export function TgRevenueProjections({ s }: { s: Of<'tg-revenue-projections'> }) {
  const numericVals = [8.03, 23.43, 56.9]
  const maxVal = 60

  return (
    <SlideFrame
      eyebrow="11 · Commercial Gross Revenue Scenarios"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: '30% Digital Adoption Baseline', tone: 'gold' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* 3 Large Scenario Cards */}
        <div className="grid grid-cols-3 gap-6">
          {s.scenarios.map((sc, i) => (
            <Reveal
              key={sc.key}
              delay={0.08 + i * 0.06}
              className={`${sc.featured ? 'card-highlight' : 'card'} relative flex flex-col justify-between p-7 ${accentBorder[sc.accent]}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[28px] font-bold ${accentText[sc.accent]}`}>{sc.label}</span>
                {sc.featured && (
                  <span className="rounded-full bg-marigold/20 px-3.5 py-1 font-mono text-[14px] font-semibold uppercase tracking-wider text-marigold">
                    Planning Case
                  </span>
                )}
              </div>

              <div className="mt-4">
                <div className={`text-[78px] font-bold leading-none tracking-tight tnum ${accentText[sc.accent]}`}>
                  {sc.annualCr}
                </div>
                <div className="mt-1.5 text-[22px] font-medium text-mute">Potential annual gross revenue</div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                <div>
                  <div className="font-mono text-[13px] uppercase text-faint">Per ticket</div>
                  <div className="mt-1 text-[23px] font-bold text-paper tnum">{sc.revenuePerTicket}</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] uppercase text-faint">Daily</div>
                  <div className="mt-1 text-[23px] font-bold text-paper tnum">{sc.dailyLakh}</div>
                </div>
                <div>
                  <div className="font-mono text-[13px] uppercase text-faint">Monthly</div>
                  <div className="mt-1 text-[23px] font-bold text-paper tnum">{sc.monthlyText}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Horizontal Bar Chart Comparison + Formula Strip */}
        <Reveal delay={0.26} className="card p-6">
          <div className="flex items-center justify-between pb-4">
            <span className="text-[24px] font-semibold text-paper">Annual Gross Commercial Revenue Comparison (₹ Crore)</span>
            <span className="rounded-xl border border-marigold/35 bg-marigold/10 px-4 py-1.5 font-mono text-[18px] font-semibold text-marigold">
              {s.formula}
            </span>
          </div>
          <div className="space-y-4">
            {s.scenarios.map((sc, i) => (
              <div key={sc.key} className="grid grid-cols-[190px_1fr_180px] items-center gap-6">
                <div className={`text-[24px] font-semibold ${accentText[sc.accent]}`}>{sc.label}</div>
                <div className="h-9 overflow-hidden rounded-full bg-white/[0.06]">
                  <Grow
                    delay={0.3 + i * 0.06}
                    className={`h-full rounded-full ${accentBg[sc.accent]}`}
                    style={{ width: `${(numericVals[i] / maxVal) * 100}%` }}
                  />
                </div>
                <div className="text-right text-[28px] font-bold text-paper tnum">{sc.annualCr}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 12 — Revenue Growth With Digital Adoption (Sensitivity Chart) ──────── */
export function TgAdoptionGrowth({ s }: { s: Of<'tg-adoption-growth'> }) {
  const maxVal = 150
  const svgW = 1120
  const svgH = 540
  const padL = 88
  const padR = 30
  const padT = 50
  const padB = 82
  const plotW = svgW - padL - padR
  const plotH = svgH - padT - padB
  const groupW = plotW / s.rows.length
  const barW = 58
  const gap = 14
  const yTicks = [0, 30, 60, 90, 120, 150]
  const yPos = (val: number) => padT + plotH - (val / maxVal) * plotH

  return (
    <SlideFrame
      eyebrow="12 · Adoption Sensitivity Analysis"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Sensitivity Analysis · Not a Guarantee', tone: 'sky' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[1.45fr_0.55fr] items-center gap-8">
        {/* Grouped Bar Chart */}
        <Reveal className="card flex flex-col p-6">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-8 text-[22px] font-medium">
              <span className="flex items-center gap-2.5 text-sky">
                <span className="h-4 w-4 rounded bg-sky" /> Conservative (₹0.12)
              </span>
              <span className="flex items-center gap-2.5 text-marigold">
                <span className="h-4 w-4 rounded bg-marigold" /> Moderate (₹0.35)
              </span>
              <span className="flex items-center gap-2.5 text-emerald">
                <span className="h-4 w-4 rounded bg-emerald" /> Aggressive (₹0.85)
              </span>
            </div>
            <span className="font-mono text-[16px] text-faint">₹ CRORE / YEAR</span>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full" role="img" aria-label="Annual gross revenue sensitivity by digital adoption">
            {yTicks.map((t) => (
              <g key={t}>
                <line x1={padL} x2={svgW - padR} y1={yPos(t)} y2={yPos(t)} stroke="rgb(245 242 233 / 0.1)" />
                <text x={padL - 14} y={yPos(t) + 7} textAnchor="end" className="fill-mute font-mono text-[20px] tnum">
                  ₹{t}
                </text>
              </g>
            ))}

            {s.rows.map((row, idx) => {
              const cx = padL + idx * groupW + groupW / 2
              const totalGroupW = barW * 3 + gap * 2
              const x0 = cx - totalGroupW / 2
              const bars = [
                { val: row.conservativeCr, color: accentHex.sky, x: x0 },
                { val: row.moderateCr, color: accentHex.marigold, x: x0 + barW + gap },
                { val: row.aggressiveCr, color: accentHex.emerald, x: x0 + (barW + gap) * 2 },
              ]
              return (
                <g key={row.adoptionLabel}>
                  {row.isBaseline && (
                    <rect
                      x={cx - totalGroupW / 2 - 16}
                      y={padT - 12}
                      width={totalGroupW + 32}
                      height={plotH + 22}
                      rx={14}
                      fill="rgb(244 181 68 / 0.08)"
                      stroke="rgb(244 181 68 / 0.45)"
                      strokeWidth="1.5"
                    />
                  )}
                  {bars.map((b, bi) => {
                    const top = yPos(b.val)
                    const h = padT + plotH - top
                    return (
                      <g key={bi}>
                        <rect x={b.x} y={top} width={barW} height={h} rx={8} fill={b.color} />
                        <text
                          x={b.x + barW / 2}
                          y={top - 10}
                          textAnchor="middle"
                          className="fill-paper font-sans text-[20px] font-bold tnum"
                        >
                          {b.val.toFixed(2)}
                        </text>
                      </g>
                    )
                  })}
                  <text
                    x={cx}
                    y={padT + plotH + 36}
                    textAnchor="middle"
                    className={`font-sans text-[26px] font-bold ${row.isBaseline ? 'fill-marigold' : 'fill-paper'}`}
                  >
                    {row.adoptionLabel}
                  </text>
                  <text x={cx} y={padT + plotH + 64} textAnchor="middle" className="fill-mute font-mono text-[17px] tnum">
                    {row.isBaseline ? 'Planning Baseline' : `${row.sessionsLakh}L/day`}
                  </text>
                </g>
              )
            })}
          </svg>
        </Reveal>

        {/* Right Side Key Insights */}
        <div className="flex h-full flex-col justify-between gap-5">
          <Reveal delay={0.15} className="card-highlight p-7">
            <div className="eyebrow text-marigold">Highlighted Baseline · 30%</div>
            <div className="mt-3 text-[52px] font-bold leading-none text-marigold tnum">₹23.43 Cr</div>
            <div className="mt-2 text-[22px] text-paper">Moderate annual gross revenue at 18.34 lakh daily digital sessions</div>
          </Reveal>

          <Reveal delay={0.22} className="card p-7">
            <div className="eyebrow text-emerald">Scale Upside · 75%</div>
            <div className="mt-3 text-[52px] font-bold leading-none text-emerald tnum">₹58.58 Cr</div>
            <div className="mt-2 text-[22px] text-paper">Moderate scenario at 75% adoption (up to ₹142.27 Cr aggressive)</div>
          </Reveal>

          <Reveal delay={0.28} className="card flex-1 p-7">
            <div className="eyebrow text-sky">Interpretation</div>
            <p className="mt-3 text-[23px] leading-[1.4] text-paper">{s.support}</p>
            <p className="mt-3 text-[19px] leading-snug text-mute">
              This table is a mathematical sensitivity analysis across adoption levels, not a guaranteed growth forecast.
            </p>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 13 — How Much TGSRTC Earns ─────────────────────────────────────────── */
export function TgRevenueShare({ s }: { s: Of<'tg-revenue-share'> }) {
  const ex = s.exampleSplit
  return (
    <SlideFrame
      eyebrow="13 · TGSRTC Commercial Revenue Share"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: s.arrangementBadge, tone: 'emerald' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-6">
        {/* 3 Scenario Comparison Cards */}
        <div className="grid grid-cols-3 gap-6">
          {s.scenarios.map((sc, i) => (
            <Reveal
              key={sc.key}
              delay={0.08 + i * 0.06}
              className={`${sc.featured ? 'card-highlight' : 'card'} flex flex-col justify-between p-7 ${accentBorder[sc.accent]}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[26px] font-bold ${accentText[sc.accent]}`}>{sc.label} scenario</span>
                <span className="font-mono text-[18px] text-mute tnum">Gross: {sc.annualCr}</span>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[15px] uppercase tracking-wider text-faint">TGSRTC annual share (30%–40%)</div>
                <div className={`mt-2 text-[58px] font-bold leading-none tracking-tight tnum ${accentText[sc.accent]}`}>
                  {sc.tgsrtcShareRange}
                </div>
                <div className="mt-2 text-[21px] text-mute">Recurring annual non-fare revenue to TGSRTC</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Illustrative Horizontal Split Bar (Moderate 35% Example) */}
        <Reveal delay={0.26} className="card p-8">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="eyebrow text-marigold">{ex.scenarioLabel}</div>
              <div className="mt-1 text-[30px] font-bold text-paper">
                Total Gross Commercial Revenue: <span className="text-marigold tnum">₹{ex.totalCr.toFixed(2)} Cr</span>
              </div>
            </div>
            <div className="text-[21px] text-mute">{ex.disclaimer}</div>
          </div>

          {/* Horizontal Split Bar */}
          <div className="mt-6 flex h-[74px] w-full overflow-hidden rounded-2xl border border-line-strong">
            <Grow
              delay={0.32}
              className="flex h-full items-center justify-between bg-emerald px-6 text-ink"
              style={{ width: `${ex.tgsrtcPct}%` }}
            >
              <span className="text-[24px] font-bold">TGSRTC ({ex.tgsrtcPct}%)</span>
              <span className="text-[30px] font-extrabold tnum">₹{ex.tgsrtcCr.toFixed(2)} Cr</span>
            </Grow>
            <div
              className="flex h-full flex-1 items-center justify-between bg-[#222A35] px-6 text-paper"
            >
              <span className="text-[23px] font-semibold">Technology Partner ({ex.partnerPct}%)</span>
              <span className="text-[28px] font-bold text-mute tnum">₹{ex.partnerCr.toFixed(2)} Cr</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[20px] text-mute">
            <span>TGSRTC receives direct revenue share without capital expenditure or operational risk.</span>
            <span className="font-medium text-paper">Partner share covers technology, ad sales, ops &amp; taxes (not net profit).</span>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 14 — Government Financial Savings ──────────────────────────────────── */
export function TgGovSavings({ s }: { s: Of<'tg-gov-savings'> }) {
  const maxBar = 280
  return (
    <SlideFrame
      eyebrow="14 · Fiscal Protection & Cost Reduction"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Distinct Categories · Subject to Pilot Audit', tone: 'teal' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[1.22fr_0.98fr] gap-7">
        {/* Left: Government Expenditure Savings — Subsidy Accountability */}
        <Reveal className="card flex flex-col justify-between border-teal/40 p-7">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-teal/15 px-3.5 py-1 font-mono text-[14px] uppercase tracking-wider text-teal">
                1. Government Expenditure Savings
              </span>
              <span className="font-mono text-[17px] text-mute tnum">Base: ₹{s.allocationBaseCr.toLocaleString('en-IN')} Cr/yr</span>
            </div>
            <h3 className="mt-3 text-[34px] font-bold text-paper">Subsidy accountability</h3>
            <p className="mt-1.5 text-[21px] text-mute">
              Illustrative annual savings on the ₹3,305 crore Mahalakshmi allocation under hypothetical reductions in avoidable expenditure:
            </p>
          </div>

          {/* Ascending Bar Chart */}
          <div className="my-4 grid flex-1 grid-cols-4 items-end gap-5 pt-6">
            {s.subsidyBars.map((b, i) => {
              const hPct = Math.max(16, (b.savingsCr / maxBar) * 100)
              return (
                <div key={b.pctLabel} className="flex h-full flex-col items-center justify-end">
                  <div className={`mb-2 text-[26px] font-bold tnum ${b.highlighted ? 'text-emerald' : 'text-paper'}`}>
                    ₹{b.savingsCr.toFixed(2)} Cr
                  </div>
                  <div className="flex w-full flex-1 items-end">
                    <Grow
                      delay={0.15 + i * 0.06}
                      axis="y"
                      className={`w-full rounded-t-xl ${b.highlighted ? 'bg-emerald' : 'bg-teal/75'}`}
                      style={{ height: `${hPct}%` }}
                    />
                  </div>
                  <div className="mt-3 text-[24px] font-bold text-paper tnum">{b.pctLabel}</div>
                  <div className="text-[16px] text-faint">reduction</div>
                </div>
              )
            })}
          </div>

          <div className="rounded-xl border border-line bg-ink/70 px-5 py-3 text-[19px] text-mute">
            Hypothetical sensitivity scenarios only — not a claim of measured existing fraud.
          </div>
        </Reveal>

        {/* Right: TGSRTC Operating Savings + Improved Fare Collections + New Revenue Distinction */}
        <div className="flex flex-col justify-between gap-5">
          <Reveal delay={0.12} className="card border-sky/40 p-7">
            <span className="rounded-full bg-sky/15 px-3.5 py-1 font-mono text-[14px] uppercase tracking-wider text-sky">
              2. TGSRTC Operating Cost Savings
            </span>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="text-[28px] font-bold text-paper">{s.paperSaving.label}</h3>
              <span className="whitespace-nowrap text-[40px] font-bold leading-none text-sky tnum">{s.paperSaving.range}</span>
            </div>
            <p className="mt-2.5 text-[21px] leading-snug text-mute">{s.paperSaving.detail}</p>
          </Reveal>

          <Reveal delay={0.18} className="card border-marigold/40 p-7">
            <span className="rounded-full bg-marigold/15 px-3.5 py-1 font-mono text-[14px] uppercase tracking-wider text-marigold">
              3. Improved Fare Collections
            </span>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="text-[28px] font-bold text-paper">{s.fareImprovement.label}</h3>
              <span className="whitespace-nowrap text-[40px] font-bold leading-none text-marigold tnum">{s.fareImprovement.range}</span>
            </div>
            <p className="mt-2.5 text-[21px] leading-snug text-mute">{s.fareImprovement.detail}</p>
          </Reveal>

          <Reveal delay={0.24} className="card border-emerald/40 bg-emerald/[0.07] p-6">
            <span className="rounded-full bg-emerald/20 px-3.5 py-1 font-mono text-[14px] uppercase tracking-wider text-emerald">
              4. New Commercial Revenue (Separate)
            </span>
            <div className="mt-2.5 text-[23px] font-semibold text-paper">
              ₹2.41–₹22.76 Cr/year potential TGSRTC commercial ad share (Slide 13)
            </div>
            <p className="mt-1.5 text-[19px] text-mute">
              Kept strictly separate from savings. Figures are NOT combined into one guaranteed financial benefit.
            </p>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}
