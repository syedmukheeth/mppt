import { Icon } from '../components/Icon'
import { Grow, Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentText } from '../components/accent'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 15 — Investment & Government Partnership ───────────────────────────── */
export function TgInvestment({ s }: { s: Of<'tg-investment'> }) {
  return (
    <SlideFrame
      eyebrow="15 · Capital & Partnership Structure"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Partner-Funded 60-Day Pilot', tone: 'emerald' }}
      dense
      backdrop="a"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Hero ₹0 Banner */}
        <Reveal className="card-highlight flex items-center justify-between px-9 py-5">
          <div className="flex items-center gap-8">
            <div className="text-[100px] font-extrabold leading-none tracking-tight text-emerald tnum">
              {s.heroZero.value}
            </div>
            <div>
              <div className="text-[31px] font-bold text-paper">{s.heroZero.label}</div>
              <div className="mt-1 text-[22px] text-mute">{s.heroZero.sub}</div>
            </div>
          </div>

          <div className="w-[460px] shrink-0 border-l border-line pl-7">
            <div className="flex justify-between text-[19px] text-mute">
              <span>Phase 1 Pilot</span>
              <span className="font-bold text-emerald tnum">₹35–₹55 L</span>
            </div>
            <div className="mt-1.5 h-3.5 overflow-hidden rounded-full bg-white/[0.06]">
              <Grow delay={0.2} className="h-full rounded-full bg-emerald" style={{ width: '14%' }} />
            </div>
            <div className="mt-3 flex justify-between text-[19px] text-mute">
              <span>Phase 2 Statewide (Yr 1)</span>
              <span className="font-bold text-sky tnum">₹3.20–₹4.80 Cr</span>
            </div>
            <div className="mt-1.5 h-3.5 overflow-hidden rounded-full bg-white/[0.06]">
              <Grow delay={0.28} className="h-full rounded-full bg-sky" style={{ width: '100%' }} />
            </div>
          </div>
        </Reveal>

        {/* Two Investment Cards + Responsibilities */}
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr_0.95fr] gap-6">
          <Reveal delay={0.1} className="card flex flex-col justify-between border-emerald/40 p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-[28px] font-bold text-emerald">{s.phase1.title}</div>
                <span className="rounded-full bg-emerald/15 px-3.5 py-1 font-mono text-[14px] font-semibold text-emerald">
                  {s.phase1.funding}
                </span>
              </div>
              <div className="mt-2 text-[44px] font-bold leading-none text-paper tnum">{s.phase1.budget}</div>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line pt-3.5">
                {s.phase1.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-[22px] text-paper">
                    <Icon name="check" size={20} className="shrink-0 text-emerald" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 text-[18px] text-faint">{s.phase1.note}</div>
          </Reveal>

          <Reveal delay={0.16} className="card flex flex-col justify-between border-sky/40 p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-[28px] font-bold text-sky">{s.phase2.title}</div>
                <span className="rounded-full bg-sky/15 px-3.5 py-1 font-mono text-[14px] font-semibold text-sky">
                  {s.phase2.funding}
                </span>
              </div>
              <div className="mt-2 text-[44px] font-bold leading-none text-paper tnum">{s.phase2.budget}</div>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line pt-3.5">
                {s.phase2.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-[22px] text-paper">
                    <Icon name="arrowRight" size={20} className="shrink-0 text-sky" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 text-[18px] text-faint">{s.phase2.note}</div>
          </Reveal>

          {/* Respective Responsibilities */}
          <Reveal delay={0.22} className="card flex flex-col justify-between p-6">
            <div>
              <div className="eyebrow text-marigold">TGSRTC Role</div>
              <ul className="mt-3 space-y-2.5">
                {s.responsibilities.tgsrtc.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-[22px] leading-snug text-paper">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-marigold" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line pt-4">
              <div className="eyebrow text-emerald">Technology Partner Role</div>
              <ul className="mt-3 space-y-2.5">
                {s.responsibilities.partner.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-[22px] leading-snug text-paper">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 16 — 60-Day Pilot Implementation ───────────────────────────────────── */
export function TgPilot60({ s }: { s: Of<'tg-pilot-60'> }) {
  return (
    <SlideFrame
      eyebrow="16 · Accelerated Hyderabad Proof of Concept"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Proposed 60-Day Accelerated Plan', tone: 'gold' }}
      dense
      backdrop="b"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Top 4 Pilot Scope Indicators */}
        <div className="grid grid-cols-4 gap-5">
          {s.indicators.map((ind, i) => (
            <Reveal key={ind.label} delay={0.06 + i * 0.04} className={`card px-6 py-4 ${accentBorder[ind.accent]}`}>
              <div className={`text-[48px] font-bold leading-none tnum ${accentText[ind.accent]}`}>{ind.value}</div>
              <div className="mt-2 text-[24px] font-semibold text-paper">{ind.label}</div>
              <div className="mt-0.5 text-[19px] text-mute">{ind.sub}</div>
            </Reveal>
          ))}
        </div>

        {/* Horizontal 4-Stage Timeline */}
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-5">
          {s.stages.map((st, i) => (
            <Reveal key={st.days} delay={0.14 + i * 0.05} className={`card flex flex-col p-6 ${accentBorder[st.accent]}`}>
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className={`font-mono text-[22px] font-bold tnum ${accentText[st.accent]}`}>{st.days}</span>
                <span className="font-mono text-[15px] text-faint">0{i + 1}</span>
              </div>
              <h3 className="mt-3.5 text-[27px] font-bold leading-tight text-paper">{st.title}</h3>
              <ul className="mt-3.5 space-y-2.5">
                {st.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[21px] leading-snug text-paper/95">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-marigold" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Bottom Success Indicators & Pilot Locations */}
        <Reveal delay={0.3}>
          <div className="flex items-center justify-between gap-6 rounded-2xl border border-line-strong bg-ink-2 px-7 py-4">
            <div className="shrink-0">
              <div className="font-mono text-[15px] uppercase tracking-wider text-marigold">Pilot Success Indicators</div>
              <div className="text-[21px] font-semibold text-paper">{s.locationsNote}</div>
            </div>
            <div className="flex flex-wrap justify-end gap-2.5">
              {s.successIndicators.map((kpi) => (
                <span key={kpi} className="rounded-xl border border-emerald/40 bg-emerald/12 px-4 py-1.5 text-[20px] font-medium text-paper">
                  {kpi}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}
