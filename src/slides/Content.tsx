import type { ChartSpec, Metric, SlideSpec } from '../content/types'
import { money } from '../content/format'
import { accentHex, accentText, accentTint } from '../components/accent'
import { Donut } from '../components/charts/Donut'
import { HBars } from '../components/charts/HBars'
import { RangeChart } from '../components/charts/RangeChart'
import { Legend, StackedBar } from '../components/charts/StackedBar'
import { DraftMark } from '../components/DraftMark'
import { CatTag } from '../components/CatTag'
import { Icon } from '../components/Icon'
import { MetricValue } from '../components/MetricValue'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Audiences: 4 user segments ─────────────────────────────── */

export function Audiences({ s }: { s: Of<'audiences'> }) {
  return (
    <SlideFrame headline={s.headline} intro={s.intro}>
      <div className="grid h-full grid-cols-4 gap-6">
        {s.audiences.map((a, i) => (
          <Reveal key={a.name} delay={0.15 + i * 0.08} className="card relative flex flex-col overflow-hidden p-9">
            <span className="absolute inset-x-0 top-0 h-1" style={{ background: accentHex[a.accent] }} />
            <div className="flex items-center justify-between">
              <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accentTint[a.accent]}`}>
                <Icon name={a.icon} size={30} />
              </span>
              <DraftMark draft={a.draft} />
            </div>
            <h3 className="mt-8 font-display text-[58px] leading-none text-paper">{a.name}</h3>
            <p className={`mt-3 text-[22px] ${accentText[a.accent]}`}>{a.tagline}</p>
            <ul className="mt-7 flex flex-col gap-4 border-t border-line pt-7">
              {a.features.map((f) => (
                <li key={f} className="flex gap-3 text-[21px] leading-snug text-mute">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accentHex[a.accent] }} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto rounded-2xl bg-white/[0.04] p-5 text-[20px] leading-snug text-paper">{a.benefit}</div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ── KPIs: big numbers ──────────────────────────────────────── */

function KpiBlock({ m, i, size, dense = false }: { m: Metric; i: number; size: string; dense?: boolean }) {
  return (
    <Reveal delay={0.15 + i * 0.08} className={`flex flex-col border-t border-line-strong ${dense ? 'pt-6' : 'pt-8'}`}>
      <div className={`whitespace-nowrap font-display leading-[0.9] tracking-[-0.02em] ${size} ${m.accent ? accentText[m.accent] : 'text-paper'}`}>
        <MetricValue m={m} delay={i * 0.08} />
      </div>
      <div className={`${dense ? 'mt-4 text-[26px]' : 'mt-6 text-[28px]'} flex items-center gap-3 leading-tight text-paper`}>
        {m.label} <DraftMark draft={m.draft} />
        <CatTag cat={m.cat} className="ml-0" />
      </div>
      {m.sub && <div className={`mt-3 text-small text-faint ${dense ? 'max-w-[480px]' : 'max-w-[420px]'}`}>{m.sub}</div>}
    </Reveal>
  )
}

export function Kpis({ s }: { s: Of<'kpis'> }) {
  const cols = s.metrics.length <= 4 ? s.metrics.length : 3
  // Shrink the numerals when the longest value would wrap in its column
  const longest = Math.max(...s.metrics.map((m) => m.value.length))
  // Two rows of metrics (5–6) use a compact scale so both rows fit under a two-line headline
  const dense = s.metrics.length > 4
  const size = dense ? 'text-[84px]' : cols < 4 ? 'text-[136px]' : longest > 7 ? 'text-[100px]' : longest > 5 ? 'text-[118px]' : 'text-[136px]'
  return (
    <SlideFrame headline={s.headline} intro={s.intro} backdrop="b">
      <div className={`flex h-full flex-col justify-center ${dense ? '' : 'pb-10'}`}>
        <div className={`grid gap-x-14 ${dense ? 'gap-y-10' : 'gap-y-14'}`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {s.metrics.map((m, i) => (
            <KpiBlock key={m.label} m={m} i={i} size={size} dense={dense} />
          ))}
        </div>
        {s.footnote && <Reveal delay={0.5}><p className="mt-12 text-small text-faint">{s.footnote}</p></Reveal>}
      </div>
    </SlideFrame>
  )
}

/* ── Cards grid ─────────────────────────────────────────────── */

export function Cards({ s }: { s: Of<'cards'> }) {
  const cols = s.columns ?? (s.cards.length === 4 ? 4 : s.cards.length >= 5 ? 3 : s.cards.length)
  const dense = s.cards.length > cols
  // Mixed rows look broken: if any card has a hero value, all cards top-align their text
  const anchorBottom = !s.cards.some((c) => c.value)
  return (
    <SlideFrame headline={s.headline} intro={s.intro}>
      <div className="grid h-full auto-rows-fr gap-6" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {s.cards.map((c, i) => (
          <Reveal key={c.title} delay={0.15 + i * 0.07} className={`card flex min-h-0 flex-col ${dense ? 'px-8 py-7' : 'p-9'}`}>
            <div className="flex items-center justify-between gap-4">
              {c.icon ? (
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accentTint[c.accent ?? 'marigold']}`}>
                  <Icon name={c.icon} size={26} />
                </span>
              ) : (
                <span />
              )}
              <DraftMark draft={c.draft} />
            </div>
            {/* Without a hero value, text anchors to the bottom so tiles read as one row */}
            <div className={anchorBottom ? 'mt-auto pt-8' : dense ? 'mt-5' : 'mt-8'}>
              {c.tag && <div className="eyebrow mb-3 text-faint">{c.tag}</div>}
              <h3 className="text-[32px] leading-tight text-paper">{c.title}</h3>
              {c.cat && <div className="mt-2"><CatTag cat={c.cat} className="ml-0" /></div>}
              {c.body && <p className="mt-3 text-[21px] leading-snug text-mute">{c.body}</p>}
              {c.bullets && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[20px] leading-snug text-mute">
                      <span className="mt-[11px] h-1 w-3 shrink-0 rounded-full bg-line-strong" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {c.value && (
              <div className={`mt-auto ${dense ? 'pt-4' : 'pt-7'}`}>
                <div className={`font-display leading-none tnum ${dense ? 'text-[50px]' : 'text-[64px]'} ${accentText[c.accent ?? 'marigold']}`}>{c.value}</div>
                {c.valueLabel && <div className="mt-2 text-[18px] text-faint">{c.valueLabel}</div>}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ── Chart + takeaways ──────────────────────────────────────── */

function ChartBody({ chart }: { chart: ChartSpec }) {
  const fmt = (n: number) => money(n)
  switch (chart.type) {
    case 'stacked-bar':
      return (
        <div className="flex flex-col gap-8">
          <Legend items={chart.series.map((x) => ({ name: x.name, color: accentHex[x.accent] }))} />
          <StackedBar unit={chart.unit} categories={chart.categories} series={chart.series} width={1060} height={540} />
        </div>
      )
    case 'range':
      return <RangeChart rows={chart.rows} format={fmt} />
    case 'donut': {
      const total = chart.slices.reduce((a, b) => a + b.value, 0)
      return <Donut slices={chart.slices} centerValue={money(total)} centerLabel={chart.centerLabel} format={fmt} size={480} />
    }
    case 'bars':
      return <HBars rows={chart.rows} format={fmt} />
  }
}

export function Chart({ s }: { s: Of<'chart'> }) {
  const wide = s.chart.type === 'donut'
  return (
    <SlideFrame headline={s.headline} intro={s.intro} backdrop="b">
      <div className={`grid h-full gap-20 ${wide ? 'grid-cols-[1fr_440px]' : 'grid-cols-[1.5fr_1fr]'}`}>
        <div className="relative min-w-0">
          <div className="absolute right-0 top-0">
            <DraftMark draft={s.chart.draft} />
          </div>
          <ChartBody chart={s.chart} />
        </div>
        <div className="flex flex-col justify-end gap-10 border-l border-line pl-14">
          {s.takeaways.map((m, i) => (
            <Reveal key={m.label} delay={0.3 + i * 0.1}>
              <div className={`font-display text-[84px] leading-none tracking-[-0.015em] ${m.accent ? accentText[m.accent] : 'text-paper'}`}>
                <MetricValue m={m} delay={0.2 + i * 0.1} />
              </div>
              <div className="mt-4 flex items-center gap-3 text-[24px] leading-snug text-paper">
                {m.label} <DraftMark draft={m.draft} />
              </div>
              {m.sub && <div className="mt-2 text-small text-faint">{m.sub}</div>}
            </Reveal>
          ))}
          {s.footnote && <p className="text-[18px] leading-snug text-faint">{s.footnote}</p>}
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Split: shared vs specific ──────────────────────────────── */

export function Split({ s }: { s: Of<'split'> }) {
  const total = s.left.share + s.right.share
  const panels = [
    { p: s.left, accent: 'marigold' as const },
    { p: s.right, accent: 'teal' as const },
  ]
  return (
    <SlideFrame headline={s.headline} intro={s.intro}>
      <div className="flex h-full flex-col gap-10">
        <div className="flex h-4 gap-2 overflow-hidden rounded-full">
          <Grow className="h-full rounded-full bg-marigold" style={{ width: `${(s.left.share / total) * 100}%` }} />
          <Grow delay={0.15} className="h-full rounded-full bg-teal" style={{ width: `${(s.right.share / total) * 100}%` }} />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-6">
          {panels.map(({ p, accent }, i) => (
            <Reveal key={p.title} delay={0.2 + i * 0.1} className="card flex flex-col p-11">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[40px] leading-tight text-paper">{p.title}</h3>
                <span className={`font-display text-[96px] leading-none tnum ${accentText[accent]}`}>{p.share}%</span>
              </div>
              <p className="mt-2 text-body text-mute">{p.caption}</p>
              <ul className={`mt-8 grid gap-x-10 gap-y-4 border-t border-line pt-8 ${i === 0 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[22px] leading-snug text-paper/90">
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accentHex[accent] }} />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Table ──────────────────────────────────────────────────── */

export function Table({ s }: { s: Of<'table'> }) {
  // Long financial tables (9+ rows) or dense slides use tighter rows so the whole table fits the 1080px canvas
  const compact = s.dense || s.rows.length > 8
  // Dense tables with category tags show them in their own leading column
  const tagCol = !!s.dense && s.rows.some((r) => r.cat)
  const widths = s.widths ?? s.columns.map(() => 1)
  const grid = { gridTemplateColumns: (tagCol ? '200px ' : '') + widths.map((w) => `${w}fr`).join(' ') }
  const gap = compact ? 'gap-6' : 'gap-8'
  return (
    <SlideFrame headline={s.headline} intro={s.intro} dense={s.dense}>
      <div className="flex h-full flex-col">
        <Reveal delay={0.1}>
          <div className={`grid ${gap} border-b border-line-strong ${compact ? 'pb-3' : 'pb-5'}`} style={grid}>
            {[...(tagCol ? ['Type'] : []), ...s.columns].map((c) => (
              <div key={c} className="eyebrow text-faint">
                {c}
              </div>
            ))}
          </div>
        </Reveal>
        <div className="flex flex-col">
          {s.rows.map((r, i) => (
            <Reveal key={r.cells[0] + i} delay={0.15 + i * 0.05}>
              <div
                className={`grid items-start ${gap} border-b border-line ${s.dense ? 'py-[11px]' : compact ? 'py-[14px]' : 'py-[22px]'} ${r.highlight ? '-mx-6 rounded-2xl border-transparent bg-marigold/[0.07] px-6' : ''}`}
                style={grid}
              >
                {tagCol && (
                  <div className="pt-[3px]">
                    <CatTag cat={r.cat} className="!ml-0" />
                  </div>
                )}
                {r.cells.map((cell, j) => (
                  <div key={j} className={j === 0 ? `${s.dense ? 'text-[21px]' : 'text-[24px]'} leading-snug text-paper` : `${s.dense ? 'text-[19px]' : 'text-[21px]'} leading-snug text-mute`}>
                    {cell}
                    {j === 0 && <DraftMark draft={r.draft} className="ml-3" />}
                    {j === 0 && !tagCol && <CatTag cat={r.cat} />}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        {s.footnote && <Reveal delay={0.5}><p className={`mt-auto ${s.dense ? 'pt-3 text-[17px]' : 'pt-6 text-[18px]'} text-faint`}>{s.footnote}</p></Reveal>}
      </div>
    </SlideFrame>
  )
}

/* ── Process: horizontal steps ──────────────────────────────── */

export function Process({ s }: { s: Of<'process'> }) {
  return (
    <SlideFrame headline={s.headline} intro={s.intro}>
      <div className="flex h-full flex-col">
        <div className="relative grid gap-8" style={{ gridTemplateColumns: `repeat(${s.steps.length}, minmax(0, 1fr))` }}>
          <Grow className="absolute left-8 right-8 top-8 h-px bg-gradient-to-r from-marigold via-teal to-sky opacity-60" />
          {s.steps.map((st, i) => (
            <Reveal key={st.title} delay={0.15 + i * 0.1} className="relative">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-line-strong bg-ink-2 text-marigold">
                <Icon name={st.icon} size={28} />
              </span>
              <div className="mt-8 font-mono text-[16px] text-faint tnum">STEP {String(i + 1).padStart(2, '0')}</div>
              <h3 className="mt-3 text-[32px] leading-tight text-paper">{st.title}</h3>
              <p className="mt-3 text-[21px] leading-snug text-mute">{st.body}</p>
            </Reveal>
          ))}
        </div>
        {s.metrics && (
          <div className="mt-auto grid gap-6" style={{ gridTemplateColumns: `repeat(${s.metrics.length}, minmax(0, 1fr))` }}>
            {s.metrics.map((m, i) => (
              <Reveal key={m.label} delay={0.5 + i * 0.07} className="card px-8 py-7">
                <div className={`font-display text-[64px] leading-none ${m.accent ? accentText[m.accent] : 'text-paper'}`}>
                  <MetricValue m={m} />
                </div>
                <div className="mt-3 flex items-center gap-3 text-[20px] text-mute">
                  {m.label} <DraftMark draft={m.draft} />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </SlideFrame>
  )
}

/* ── Summary scorecard ──────────────────────────────────────── */

export function Summary({ s }: { s: Of<'summary'> }) {
  return (
    <SlideFrame headline={s.headline} backdrop="c">
      <div className="flex h-full flex-col justify-center">
        {s.rows.map((r, i) => (
          <Reveal key={r.num} delay={0.1 + i * 0.045}>
            <div className="grid grid-cols-[72px_340px_1fr_400px] items-baseline gap-8 border-b border-line py-[13px]">
              <span className="font-mono text-[18px] text-marigold tnum">{r.num}</span>
              <span className="text-[24px] text-paper">{r.topic}</span>
              <span className="text-[21px] leading-snug text-mute">{r.answer}</span>
              <span className="flex items-center justify-end gap-3 whitespace-nowrap text-right font-display text-[36px] leading-none text-paper tnum">
                <DraftMark draft={r.draft} />
                {r.metric}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  )
}
