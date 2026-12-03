import type { SlideSpec } from '../content/types'
import { accentBg, accentHex, accentText } from '../components/accent'
import { DraftMark } from '../components/DraftMark'
import { CatTag } from '../components/CatTag'
import { MetricValue } from '../components/MetricValue'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Architecture: stacked layers + capacity column ─────────── */

export function Architecture({ s }: { s: Of<'architecture'> }) {
  return (
    <SlideFrame headline={s.headline} headlineWidth={1300}>
      <div className="grid h-full grid-cols-[1fr_400px] gap-16">
        <div className="relative flex flex-col justify-between">
          <Grow axis="y" className="absolute bottom-10 left-[19px] top-10 w-px bg-gradient-to-b from-marigold via-teal to-sky opacity-50" />
          {s.layers.map((l, i) => (
            <Reveal key={l.name} delay={0.12 + i * 0.08} x={-20} y={0} className="relative grid grid-cols-[40px_300px_1fr] items-center gap-6">
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-ink">
                <span className={`h-3 w-3 rounded-full ${accentBg[l.accent]}`} />
              </span>
              <div>
                <div className={`text-[28px] leading-tight ${accentText[l.accent]}`}>{l.name}</div>
                <div className="mt-1 text-[18px] leading-snug text-faint">{l.caption}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                {l.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-xl border px-5 py-3 text-[20px] text-paper/90"
                    style={{ borderColor: `${accentHex[l.accent]}40`, background: `${accentHex[l.accent]}0d` }}
                  >
                    {it}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col justify-between border-l border-line pl-12">
          {s.side.map((m, i) => (
            <Reveal key={m.label} delay={0.4 + i * 0.07}>
              <div className={`font-display text-[64px] leading-none tracking-[-0.01em] ${m.accent ? accentText[m.accent] : 'text-paper'}`}>
                <MetricValue m={m} />
              </div>
              <div className="mt-2 flex items-center gap-3 text-[20px] text-mute">
                {m.label} <DraftMark draft={m.draft} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Timeline: Gantt with milestones + cost column ──────────── */

export function Timeline({ s }: { s: Of<'timeline'> }) {
  const ticks = Array.from({ length: Math.floor(s.months / 3) + 1 }, (_, i) => i * 3)
  const pct = (m: number) => `${(m / s.months) * 100}%`
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-[420px_1fr_170px] gap-8">
          <div className="eyebrow self-end text-faint">Phase</div>
          <div className="relative h-8">
            {ticks.map((t) => (
              <span key={t} className="absolute -translate-x-1/2 font-mono text-[16px] text-faint tnum" style={{ left: pct(t) }}>
                M{t}
              </span>
            ))}
          </div>
          <div className="eyebrow self-end text-right text-faint">Funding</div>
        </div>
        <div className="relative mt-4 flex flex-1 flex-col">
          {/* grid lines + milestones live in the plot column */}
          <div className="pointer-events-none absolute inset-y-0 left-[452px] right-[202px]">
            {ticks.map((t) => (
              <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: pct(t) }} />
            ))}
            {s.milestones.map((m, i) => (
              <div key={m.label} className="absolute inset-y-0" style={{ left: pct(m.at) }}>
                <Grow axis="y" delay={0.6 + i * 0.08} className="h-full border-l border-dashed border-marigold/50" />
              </div>
            ))}
          </div>
          {s.phases.map((p, i) => (
            <Reveal key={p.name} delay={0.12 + i * 0.07} y={10} className="grid flex-1 grid-cols-[420px_1fr_170px] items-center gap-8 border-b border-line">
              <div className="py-3">
                <div className="flex items-center gap-3 text-[25px] leading-tight text-paper">
                  {p.name} <DraftMark draft={p.draft} />
                  <CatTag cat={p.cat} />
                </div>
                <div className="mt-1 text-[17px] leading-snug text-faint">{p.detail}</div>
              </div>
              <div className="relative h-11">
                <Grow
                  delay={0.25 + i * 0.08}
                  className="absolute top-0 flex h-11 items-center rounded-xl px-4"
                  style={{ left: pct(p.start), width: `calc(${pct(p.end)} - ${pct(p.start)})`, background: `${accentHex[p.accent]}d9` }}
                >
                  <span className="truncate font-mono text-[15px] text-ink tnum">
                    M{p.start}–M{p.end}
                  </span>
                </Grow>
              </div>
              <div className="text-right font-display text-[34px] leading-none text-paper tnum">{p.cost ?? '—'}</div>
            </Reveal>
          ))}
        </div>
        <div className="relative ml-[452px] mr-[202px] h-[72px]">
          {s.milestones.map((m, i) => (
            <div key={m.label} className={`absolute ${i % 2 ? 'top-10' : 'top-3'}`} style={{ left: pct(m.at) }}>
              <Reveal delay={0.7 + i * 0.08} y={8} className="-translate-x-1/2 whitespace-nowrap font-mono text-[15px] uppercase tracking-[0.1em] text-marigold">
                ◆ {m.label}
              </Reveal>
            </div>
          ))}
        </div>
        {s.footnote && <p className="mt-2 text-[18px] text-faint">{s.footnote}</p>}
      </div>
    </SlideFrame>
  )
}
