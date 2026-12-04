import { Reveal } from '../components/Reveal'
import { SlideFooter, SlideFrame, cols } from '../components/SlideFrame'
import { PhoneFrame, PhoneScreenView } from '../components/visuals/PhoneMockups'
import type { DeckSlide } from '../content'
import type { RiderGroup } from '../content/types'

type S<K extends DeckSlide['kind']> = Extract<DeckSlide, { kind: K }>

/** Slide 1: forest panel left (56%), real photograph right (44%). */
export function TgCover({ s }: { s: S<'tg-cover'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] bg-paper">
      <div className="flex w-[1075px] shrink-0 flex-col bg-forest-deep px-[96px] pb-[56px] pt-[72px] text-paper">
        <div className="mt-[150px]">
          <Reveal>
            <h1 className="font-display text-cover font-medium tracking-[-0.02em]">{s.title}</h1>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-8 max-w-[840px] text-[34px] leading-[1.35] text-paper/90 text-pretty">{s.line}</p>
          </Reveal>
        </div>

        <div className="mt-auto grid grid-cols-3 gap-8">
          {s.facts.map((f, i) => (
            <Reveal key={f.label} delay={0.12 + i * 0.06} className="border-t border-paper/25 pt-5">
              <div className="flex items-baseline gap-3">
                <span className={`text-[76px] font-light leading-none tnum ${f.highlight ? 'text-on-dark-accent' : 'text-paper'}`}>{f.value}</span>
                {f.unit && <span className="font-mono text-[24px] text-paper/70">{f.unit}</span>}
              </div>
              <div className="mt-3 text-[20px] leading-snug text-paper/75">{f.label}</div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[14px] text-paper/60">
          {s.meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <img src={s.image} alt={s.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute bottom-0 right-0 bg-paper/90 px-4 py-1.5 font-mono text-[12px] text-ink-2">{s.imageCredit}</div>
      </div>
    </div>
  )
}

const pad2 = (n: number) => String(n).padStart(2, '0')

/** Slide 2: the client's ten questions and the slide that answers each. No figures. */
export function TgAgenda({ s }: { s: S<'tg-agenda'> }) {
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full flex-col" style={{ width: cols(10) }}>
        <Reveal>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-rule font-mono text-[16px] text-ink-3">
                <th className="w-[96px] pb-2.5 font-normal">{s.columns[0]}</th>
                <th className="pb-2.5 font-normal">{s.columns[1]}</th>
                <th className="w-[200px] pb-2.5 text-right font-normal">{s.columns[2]}</th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r.q} className="border-b border-rule align-baseline">
                  <td className="py-[13px] font-mono text-[18px] text-ink-3">{r.q}</td>
                  <td className="py-[13px] pr-6 text-[23px] leading-snug text-ink">{r.question}</td>
                  <td className="py-[13px] text-right font-mono text-[20px] text-forest tnum">{r.slides.map(pad2).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal delay={0.1} className="mt-auto">
          <p className="text-[20px] leading-snug text-ink-2">{s.note}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/** Rider groups everywhere: women brick, students slate, adults forest, children ochre. */
const riderRule: Record<RiderGroup, string> = {
  women: 'bg-brick',
  students: 'bg-slate',
  adults: 'bg-forest',
  children: 'bg-ochre',
}

/** Slide 3 (Q1): four phone screens, one per rider group. */
export function TgAudiences({ s }: { s: S<'tg-audiences'> }) {
  return (
    <SlideFrame headline={s.headline}>
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-4 gap-8">
          {s.riders.map((r, i) => (
            <Reveal key={r.group} delay={i * 0.06} className="flex flex-col">
              <div className={`h-1 w-full ${riderRule[r.group]}`} />
              <div className="mt-6 flex justify-center">
                <PhoneFrame width={296} height={496}>
                  <PhoneScreenView screen={r.screen} qr={128} />
                </PhoneFrame>
              </div>
              <div className="mt-6 text-[26px] font-medium leading-tight text-ink">{r.name}</div>
              <p className="mt-2 text-[21px] leading-snug text-ink-2">{r.benefit}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3} className="mt-auto border-t border-rule pt-4">
          <p className="text-[20px] text-ink-2">{s.note}</p>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/** Slide 12: what happens after a yes (left), the single decision on a forest panel (right). */
export function TgClosing({ s }: { s: S<'tg-closing'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] bg-paper text-ink">
      <div className="flex w-[1152px] shrink-0 flex-col pb-[56px] pl-[96px] pr-[72px] pt-[72px]">
        <Reveal>
          <h2 className="font-display text-headline font-medium tracking-[-0.01em] text-balance" style={{ maxWidth: cols(7) }}>
            {s.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-14">
          <ol className="grid grid-cols-3 gap-8">
            {s.steps.map((st, i) => (
              <li key={st.title} className="border-t-2 border-forest pt-4">
                <div className="font-mono text-[16px] text-ink-3 tnum">{pad2(i + 1)}</div>
                <div className="mt-2 text-[26px] font-medium leading-tight text-ink">{st.title}</div>
                <p className="mt-2 text-[20px] leading-snug text-ink-2">{st.line}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.12} className="mt-14">
          <div className="font-mono text-[16px] text-ink-3">{s.providesLabel}</div>
          <ul className="mt-3 grid grid-cols-2 gap-x-8">
            {s.provides.map((p) => (
              <li key={p} className="border-t border-rule py-3.5 text-[22px] leading-snug text-ink">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-auto">
          <SlideFooter />
        </div>
      </div>

      <div className="flex flex-1 flex-col bg-forest-deep px-[72px] pb-[56px] pt-[72px] text-paper">
        <Reveal className="mt-[120px]">
          <div className="font-mono text-[16px] uppercase tracking-[0.06em] text-on-dark-accent">{s.decisionLabel}</div>
          <p className="mt-6 font-display text-[52px] font-medium leading-[1.15] text-balance">{s.decision}</p>
          <p className="mt-6 text-[22px] leading-snug text-paper/75">{s.condition}</p>
        </Reveal>

        <div className="mt-auto border-t border-paper/20 pt-4 font-mono text-[14px] leading-relaxed text-paper/60">
          {s.contact.map((c) => (
            <div key={c}>{c}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
