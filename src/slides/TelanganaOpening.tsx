import { motion } from 'motion/react'
import { Backdrop } from '../components/Backdrop'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { Rich } from '../components/Rich'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentHex, accentText, accentTint } from '../components/accent'
import type { SlideSpec } from '../content/types'
import { useIsStatic } from '../deck/context'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

const COVER_ROUTES = [
  { d: 'M 100 840 C 340 670, 520 710, 680 540 S 940 280, 1180 180', c: '#F4B544', w: 3 },
  { d: 'M 40 620 C 300 580, 440 430, 660 410 S 960 470, 1180 340', c: '#42BDB1', w: 2.5 },
  { d: 'M 180 960 C 400 860, 590 890, 740 710 S 920 460, 1160 540', c: '#79A9F5', w: 2 },
]

function CoverRouteLines() {
  const isStatic = useIsStatic()
  return (
    <svg width="1180" height="1080" viewBox="0 0 1180 1080" className="pointer-events-none absolute right-0 top-0" aria-hidden>
      <defs>
        <radialGradient id="tg-route-fade" cx="65%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="tg-route-mask">
          <rect width="1180" height="1080" fill="url(#tg-route-fade)" />
        </mask>
      </defs>
      <g mask="url(#tg-route-mask)">
        {COVER_ROUTES.map((r, i) =>
          isStatic ? (
            <path key={i} d={r.d} stroke={r.c} strokeWidth={r.w} fill="none" strokeLinecap="round" opacity={0.75} />
          ) : (
            <motion.path
              key={i}
              d={r.d}
              stroke={r.c}
              strokeWidth={r.w}
              fill="none"
              strokeLinecap="round"
              opacity={0.75}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.2 + i * 0.2, ease: [0.65, 0, 0.35, 1] }}
            />
          ),
        )}
      </g>
    </svg>
  )
}

/* ── Slide 01 — Premium Cover Page ────────────────────────────────────────────── */
export function TgCover({ s }: { s: Of<'tg-cover'> }) {
  return (
    <div className="relative h-[1080px] w-[1920px] overflow-hidden bg-ink">
      {/* Right-aligned cinematic TGSRTC bus visual with seamless left editorial gradient */}
      <img
        src={s.image}
        alt="Modern Hyderabad public transit bus on elevated corridor at dusk"
        className="absolute inset-0 h-full w-full object-cover object-right opacity-55"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #0B0F12 0%, rgba(11,15,18,0.96) 44%, rgba(11,15,18,0.72) 72%, rgba(11,15,18,0.45) 100%), linear-gradient(180deg, rgba(11,15,18,0.45) 0%, transparent 25%, rgba(11,15,18,0.92) 85%, #0B0F12 100%)',
        }}
      />
      <Backdrop variant="c" />
      <CoverRouteLines />

      <div className="relative flex h-full flex-col justify-between px-[96px] pb-[72px] pt-[80px]">
        <Reveal y={10}>
          <div className="flex items-center justify-between">
            <div className="eyebrow flex items-center gap-4 text-marigold">
              <span className="h-2.5 w-2.5 rounded-full bg-marigold" />
              {s.supportingTitle}
            </div>
            <span className="rounded-full border border-line-strong bg-ink-2/85 px-4 py-1.5 font-mono text-[15px] uppercase tracking-[0.14em] text-mute">
              Illustrative Visual · 01 / 18
            </span>
          </div>
        </Reveal>

        <div className="max-w-[1160px]">
          <Reveal delay={0.05}>
            <h1 className="font-display text-[148px] leading-[0.88] tracking-[-0.02em] text-paper">{s.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-4 font-display text-[68px] italic leading-[1.02] text-marigold">{s.subtitle}</div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-[920px] text-[31px] leading-[1.42] text-mute text-pretty">{s.description}</p>
          </Reveal>
        </div>

        <Reveal delay={0.28}>
          <dl className="grid grid-cols-4 gap-8 border-t border-line-strong pt-8">
            {s.meta.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow text-marigold">{m.label}</dt>
                <dd className="mt-3 space-y-1 text-[24px] leading-snug text-paper">
                  {m.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  )
}

/* ── Slide 02 — Ten Questions. Clear Answers. ─────────────────────────────────── */
export function TgAgenda({ s }: { s: Of<'tg-agenda'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[96px] pb-[52px] pt-[74px]">
      <Backdrop variant="a" />
      <div className="relative grid min-h-0 flex-1 grid-cols-[490px_1fr] gap-16">
        <div className="flex flex-col justify-between border-r border-line pr-12">
          <div>
            <Reveal y={10}>
              <div className="eyebrow text-marigold">02 · Executive Agenda</div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-7 font-display text-[104px] leading-[0.94] tracking-[-0.02em] text-paper">
                <Rich text={s.headline} />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.18}>
            <div className="rounded-2xl border border-line bg-ink-2 p-7">
              <div className="font-mono text-[15px] uppercase tracking-[0.14em] text-marigold">Briefing Focus</div>
              <p className="mt-3 text-[24px] leading-[1.4] text-mute">{s.support}</p>
            </div>
          </Reveal>
        </div>

        <ol className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-14 gap-y-2">
          {s.items.map((item, i) => (
            <Reveal as="li" key={item.num} delay={0.08 + i * 0.03} className="flex gap-5 border-t border-line pt-5">
              <span className="w-12 shrink-0 pt-1 font-mono text-[22px] font-semibold text-marigold tnum">{item.num}</span>
              <div className="min-w-0">
                <div className="text-[28px] font-semibold leading-tight text-paper">{item.title}</div>
                <p className="mt-1.5 text-[21px] leading-[1.35] text-mute">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <footer className="relative mt-5 flex shrink-0 items-center justify-between border-t border-line pt-4">
        <span className="font-mono text-[16px] uppercase tracking-[0.12em] text-faint">
          Transit · Government of Telangana &amp; TGSRTC
        </span>
        <span className="font-mono text-[17px] font-medium tracking-[0.12em] text-paper tnum">02 / 18</span>
      </footer>
    </div>
  )
}

/* ── Slide 03 — One Platform, Four Tailored Journeys ──────────────────────────── */
export function TgAudiences({ s }: { s: Of<'tg-audiences'> }) {
  return (
    <SlideFrame eyebrow="03 · Citizen Benefits" headline={s.headline} footnote={s.footnote} backdrop="a">
      <div className="grid h-full grid-cols-4 gap-7">
        {s.audiences.map((a, i) => (
          <Reveal
            key={a.name}
            delay={0.1 + i * 0.06}
            className={`card relative flex flex-col overflow-hidden p-8 ${accentBorder[a.accent]}`}
          >
            <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accentHex[a.accent] }} />
            <div className="flex items-center justify-between">
              <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accentTint[a.accent]}`}>
                <Icon name={a.icon} size={32} />
              </span>
              <span className={`font-mono text-[15px] uppercase tracking-[0.14em] ${accentText[a.accent]}`}>
                Segment {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            <h3 className="mt-7 font-display text-[54px] leading-none text-paper">{a.name}</h3>
            <p className={`mt-2.5 text-[23px] font-medium ${accentText[a.accent]}`}>{a.tagline}</p>

            <ul className="mt-6 flex flex-col gap-4 border-t border-line pt-6">
              {a.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[24px] leading-[1.35] text-paper/95">
                  <span className="mt-[12px] h-2 w-2 shrink-0 rounded-full" style={{ background: accentHex[a.accent] }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto rounded-2xl border border-line bg-ink/80 p-5">
              <div className={`font-mono text-[14px] uppercase tracking-[0.14em] ${accentText[a.accent]}`}>Citizen Benefit</div>
              <div className="mt-1.5 text-[23px] font-medium leading-snug text-paper">{a.benefit}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  )
}

/* ── Slide 18 — Final Proposal to the Government ──────────────────────────────── */
export function TgClosing({ s }: { s: Of<'tg-closing'> }) {
  return (
    <div className="relative flex h-[1080px] w-[1920px] flex-col overflow-hidden bg-ink px-[96px] pb-[60px] pt-[72px]">
      <img
        src={s.image}
        alt="Modern Hyderabad city transit bus"
        className="absolute inset-0 h-full w-full object-cover object-right opacity-35"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, #0B0F12 0%, rgba(11,15,18,0.94) 55%, rgba(11,15,18,0.78) 100%)',
        }}
      />
      <Backdrop variant="c" />

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <Reveal y={10}>
            <div className="eyebrow flex items-center gap-4 text-marigold">
              <span className="h-2 w-2 rounded-full bg-marigold" />
              18 · Decision &amp; Formal Proposal
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-[1440px] font-display text-[76px] leading-[1.02] tracking-[-0.015em] text-paper">
              <Rich text={s.headline} />
            </h2>
          </Reveal>
        </div>

        {/* 4 large financial & operational highlight cards */}
        <div className="grid grid-cols-4 gap-6">
          {s.highlights.map((h, i) => (
            <Reveal key={h.label} delay={0.12 + i * 0.06} className={`card p-7 ${accentBorder[h.accent]}`}>
              <div className={`whitespace-nowrap text-[44px] font-bold leading-none tracking-tight tnum ${accentText[h.accent]}`}>{h.value}</div>
              <div className="mt-4 text-[23px] leading-snug text-paper">{h.label}</div>
            </Reveal>
          ))}
        </div>

        {/* Formal approval request */}
        <Reveal delay={0.3}>
          <div className="rounded-3xl border-2 border-marigold/60 bg-ink-2/95 p-9 shadow-2xl">
            <div className="eyebrow text-marigold">{s.approvalTitle}</div>
            <p className="mt-3 text-[34px] font-semibold leading-[1.3] text-paper">{s.approvalRequest}</p>
            <p className="mt-3 text-[25px] leading-snug text-mute">{s.supportStatement}</p>
          </div>
        </Reveal>

        <Reveal delay={0.38}>
          <div className="flex items-end justify-between border-t border-line-strong pt-6">
            <div>
              <div className="font-display text-[56px] leading-none text-paper">{s.brand.name}</div>
              <div className="mt-2 text-[22px] font-medium text-marigold">{s.brand.tagline}</div>
            </div>
            <div className="text-right">
              <div className="text-[22px] text-paper">{s.brand.preparedFor}</div>
              <div className="mt-1 font-mono text-[16px] text-faint">18 / 18 · Projections subject to 60-day pilot validation</div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
