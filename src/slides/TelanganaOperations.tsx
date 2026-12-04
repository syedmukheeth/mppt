import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SlideFrame, cols } from '../components/SlideFrame'
import { GovDashboardMockup } from '../components/visuals/GovDashboardMockup'
import { TelanganaMap } from '../components/visuals/TelanganaMap'
import type { DeckSlide } from '../content'

type S<K extends DeckSlide['kind']> = Extract<DeckSlide, { kind: K }>

const phaseFill = { forest: 'bg-forest', slate: 'bg-slate', sage: 'bg-sage' } as const

/** Slide 11 (Q5, Q4): real Telangana map with rollout phases (left), the scale flow and the dashboard (right). */
export function TgScaleMonitoring({ s }: { s: S<'tg-scale-monitoring'> }) {
  return (
    <SlideFrame headline={s.headline} headlineCols={10}>
      <div className="flex h-full gap-8">
        <div className="flex shrink-0 flex-col" style={{ width: cols(6) }}>
          <Reveal className="relative flex min-h-0 flex-1 items-start justify-center">
            <TelanganaMap cities={s.cities} height={500} />
            <div className="absolute bottom-0 left-0 flex gap-10">
              {s.annotations.map((a) => (
                <div key={a.label} className="flex items-baseline gap-2">
                  <span className="text-[40px] font-light leading-none text-ink tnum">{a.value}</span>
                  <span className="font-mono text-[18px] text-ink-3">{a.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-4 flex gap-8 border-t border-rule pt-3">
            {s.phases.map((p, i) => (
              <div key={p.name} className="flex items-center gap-2.5">
                <span className={`h-4 w-4 shrink-0 ${phaseFill[p.tone]}`} />
                <span className="text-[17px] text-ink">
                  <span className="font-mono text-[13px] text-ink-3">{`${i + 1}`}</span> {p.name}
                </span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="flex min-w-0 flex-1 flex-col border-l border-rule pl-12">
          <ol>
            {s.flow.map((f, i) => (
              <Reveal key={f.title} delay={0.08 + i * 0.06} className="flex items-start gap-4 border-b border-rule py-2.5 first:pt-0">
                <span className="mt-0.5 font-mono text-[14px] text-ink-3 tnum">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={f.icon} size={24} className="mt-0.5 shrink-0 text-ink-2" />
                <div className="min-w-0">
                  <span className="text-[20px] font-medium text-ink">{f.title}</span>
                  <span className="ml-3 text-[17px] text-ink-2">{f.line}</span>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.32} className="mt-5 min-h-0 flex-1">
            <GovDashboardMockup {...s.dashboard} />
          </Reveal>
          <Reveal delay={0.36} className="mt-3">
            <p className="text-[18px] leading-snug text-ink">{s.note}</p>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}
