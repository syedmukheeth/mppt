import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame, cols } from '../components/SlideFrame'
import { hex } from '../components/accent'
import type { DeckSlide } from '../content'

type S<K extends DeckSlide['kind']> = Extract<DeckSlide, { kind: K }>

/** Chart series order (HANDOVER.md section 5). */
const series = [hex.forest, hex.slate, hex.ochre, hex.sage]

/** Slide 9 (Q8, Q10): pilot and statewide year 1 as stacked cost bars; unconfirmed running costs hatched; ₹0 State capital. */
export function TgCsrInvestment({ s }: { s: S<'tg-csr-investment'> }) {
  const W = cols(8) - 40
  return (
    <SlideFrame headline={s.headline} headlineCols={11}>
      <div className="flex h-full gap-8">
        <div className="flex shrink-0 flex-col" style={{ width: cols(8) }}>
          {s.bars.map((b, bi) => {
            const scale = (v: number) => (v / b.max) * W
            let left = 0
            return (
              <Reveal key={b.label} delay={0.06 + bi * 0.1} className={bi === 0 ? '' : 'mt-10'}>
                <div className="flex items-baseline justify-between" style={{ width: W }}>
                  <span className="text-[24px] font-medium text-ink">{b.label}</span>
                  <span className="flex items-baseline gap-2.5">
                    <span className="text-[40px] font-light leading-none text-ink tnum">{b.total}</span>
                    <span className="font-mono text-[20px] text-ink-3">{b.unit}</span>
                  </span>
                </div>
                <div className="relative mt-3 h-[48px]" style={{ width: W }}>
                  {b.parts.map((p, i) => {
                    const x = left
                    left += scale(p.max)
                    return (
                      <Grow
                        key={p.label}
                        delay={0.1 + bi * 0.1 + i * 0.04}
                        className="absolute inset-y-0 border-r-2 border-paper"
                        style={{ left: x, width: scale(p.max), background: series[i] }}
                      />
                    )
                  })}
                  <div className="absolute -top-2 -bottom-2 w-0.5 bg-ink" style={{ left: scale(b.min) }} />
                </div>
                <div className="relative mt-2 h-[64px]" style={{ width: W }}>
                  {(() => {
                    let lx = 0
                    return b.parts.map((p) => {
                      const x = lx
                      lx += scale(p.max)
                      return (
                        <div key={p.label} className="absolute top-0 pr-3" style={{ left: x, width: scale(p.max) }}>
                          <div className="text-[15px] leading-tight text-ink-2">{p.label}</div>
                          <div className="mt-0.5 font-mono text-[13px] text-ink-3">{p.range}</div>
                        </div>
                      )
                    })
                  })()}
                </div>
              </Reveal>
            )
          })}

          <Reveal delay={0.3} className="mt-10" style={{ width: W }}>
            <div className="flex items-baseline justify-between">
              <span className="text-[24px] font-medium text-ink">{s.unconfirmed.label}</span>
              <span className="font-mono text-[15px] text-ink-3">{s.unconfirmed.status}</span>
            </div>
            <div className="hatch-slate mt-3 flex h-[48px] items-center gap-10 px-5">
              {s.unconfirmed.items.map((it) => (
                <span key={it} className="bg-paper px-2 text-[18px] text-ink-2">
                  {it}
                </span>
              ))}
            </div>
          </Reveal>

          <p className="mt-auto font-mono text-[14px] text-ink-3" style={{ width: W }}>
            {s.barNote}
          </p>
        </div>

        <Reveal delay={0.2} className="flex flex-1 flex-col border-l border-rule pl-12">
          <div className="text-[150px] font-light leading-none text-brick tnum">{s.govCapital.value}</div>
          <div className="mt-3 text-[26px] text-ink">{s.govCapital.label}</div>
          <div className="mt-1 text-[20px] text-ink-2">{s.govCapital.condition}</div>
          <p className="mt-auto border-t border-rule pt-4 text-[20px] leading-snug text-ink-2">{s.csrNote}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

const phaseColour = [hex.forest, hex.slate, hex.ochre, hex.sage]

/** Slide 10 (Q10, Q9): 60 day Gantt with approval gates, then the data verification matrix. */
export function TgPilot60({ s }: { s: S<'tg-pilot-60'> }) {
  const labelW = 470
  const TW = 1728 - labelW
  const x = (d: number) => (d / s.days) * (TW - 20)
  const ticks = Array.from({ length: s.days / 10 + 1 }, (_, i) => i * 10)
  return (
    <SlideFrame headline={s.headline} headlineCols={10}>
      <div className="flex h-full flex-col">
        <Reveal className="relative">
          <div className="relative h-[66px]" style={{ marginLeft: labelW }}>
            {s.gates.map((g) => {
              const end = g.day === s.days
              return (
                <div
                  key={g.day}
                  className="absolute bottom-0 flex flex-col"
                  style={{ left: x(g.day), alignItems: end ? 'flex-end' : 'flex-start', transform: end ? 'translateX(-100%)' : 'translateX(-7px)' }}
                >
                  <div className="whitespace-nowrap text-[15px] leading-tight text-ink">{g.label}</div>
                  <div className="whitespace-nowrap font-mono text-[13px] text-ink-3">{g.body}</div>
                  <div className="mt-1.5 h-3.5 w-3.5 rotate-45 bg-forest-deep" />
                </div>
              )
            })}
          </div>
          <div className="mt-1.5">
            {s.phases.map((p, i) => (
              <div key={p.title} className="flex items-center border-t border-rule py-3">
                <div className="flex shrink-0 items-baseline gap-3 pr-6" style={{ width: labelW }}>
                  <span className="whitespace-nowrap text-[19px] font-medium text-ink">{p.title}</span>
                </div>
                <div className="relative h-[30px]" style={{ width: TW }}>
                  <Grow
                    delay={0.1 + i * 0.08}
                    className="absolute inset-y-0"
                    style={{ left: x(p.start - 1), width: x(p.end) - x(p.start - 1), background: phaseColour[i] }}
                  />
                  <span
                    className="absolute top-1 whitespace-nowrap text-[15px] text-ink-2"
                    style={p.end > s.days * 0.6 ? { right: TW - x(p.start - 1) + 12 } : { left: x(p.end) + 12 }}
                  >
                    <span className="font-mono text-[13px] text-ink-3">{`Day ${p.start} to ${p.end}`}</span> {p.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="relative h-6 border-t border-ink-3" style={{ marginLeft: labelW, width: TW }}>
            {ticks.map((t) => (
              <span key={t} className="absolute top-1 -translate-x-1/2 font-mono text-[13px] text-ink-3" style={{ left: x(t) }}>
                {t}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[19px] text-ink">{s.scope}</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-auto">
          <div className="font-mono text-[16px] text-ink-3">{s.matrixTitle}</div>
          <table className="mt-1 w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-rule font-mono text-[14px] text-ink-3">
                <th className="w-[300px] py-2 font-normal" />
                {s.matrix.columns.map((c) => (
                  <th key={c} className="py-2 pr-6 font-normal">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.matrix.rows.map((r) => (
                <tr key={r.item} className="border-b border-rule align-top">
                  <td className="py-2.5 pr-4 text-[19px] font-medium leading-snug text-ink">{r.item}</td>
                  {r.cells.map((c, i) => (
                    <td key={i} className="py-2.5 pr-6 text-[17px] leading-snug text-ink-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
