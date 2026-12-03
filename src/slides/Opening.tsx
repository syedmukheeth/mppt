import { motion } from 'motion/react'
import { sections } from '../content'
import type { SlideSpec } from '../content/types'
import { Backdrop } from '../components/Backdrop'
import { DraftMark } from '../components/DraftMark'
import { MetricValue } from '../components/MetricValue'
import { Reveal } from '../components/Reveal'
import { Rich } from '../components/Rich'
import { useIsStatic } from '../deck/context'
import { useSlideMeta } from '../deck/slideMeta'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

const Canvas = ({ children, backdrop = 'a' }: { children: React.ReactNode; backdrop?: 'a' | 'b' | 'c' }) => (
  <div className="relative h-[1080px] w-[1920px] overflow-hidden bg-ink">
    <Backdrop variant={backdrop} />
    {children}
  </div>
)

/* ── Cover ───────────────────────────────────────────────────── */

const ROUTES = [
  { d: 'M 40 820 C 260 640, 380 700, 520 520 S 820 260, 1000 180', c: '#f4a93b', w: 3 },
  { d: 'M 0 600 C 220 560, 300 420, 520 400 S 860 480, 1020 360', c: '#3cc8b4', w: 2 },
  { d: 'M 120 980 C 320 860, 520 900, 640 720 S 760 420, 980 520', c: '#7aa7ff', w: 2 },
  { d: 'M 260 120 C 380 260, 520 260, 600 380 S 700 640, 960 760', c: '#ec7a93', w: 1.5 },
]
const STOPS = [
  [520, 520, '#f4a93b'],
  [1000, 180, '#f4a93b'],
  [520, 400, '#3cc8b4'],
  [1020, 360, '#3cc8b4'],
  [640, 720, '#7aa7ff'],
  [980, 520, '#7aa7ff'],
  [600, 380, '#ec7a93'],
  [960, 760, '#ec7a93'],
] as const

function RouteArt() {
  const isStatic = useIsStatic()
  return (
    <svg width="1060" height="1080" viewBox="0 0 1060 1080" className="absolute right-0 top-0" aria-hidden>
      <defs>
        <radialGradient id="fade" cx="60%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="m">
          <rect width="1060" height="1080" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#m)">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 90} x2={i * 90} y1={0} y2={1080} stroke="rgb(238 234 226 / 0.05)" />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`h${i}`} y1={i * 90} y2={i * 90} x1={0} x2={1060} stroke="rgb(238 234 226 / 0.05)" />
        ))}
        {ROUTES.map((r, i) =>
          isStatic ? (
            <path key={i} d={r.d} stroke={r.c} strokeWidth={r.w} fill="none" strokeLinecap="round" opacity={0.85} />
          ) : (
            <motion.path
              key={i}
              d={r.d}
              stroke={r.c}
              strokeWidth={r.w}
              fill="none"
              strokeLinecap="round"
              opacity={0.85}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.4, delay: 0.3 + i * 0.25, ease: [0.65, 0, 0.35, 1] }}
            />
          ),
        )}
        {STOPS.map(([x, y, c], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={18} fill={c} opacity={0.14} />
            <circle cx={x} cy={y} r={7} fill="#0a0c10" stroke={c} strokeWidth={3} />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Cover({ s }: { s: Of<'cover'> }) {
  return (
    <Canvas backdrop="c">
      <RouteArt />
      <div className="relative flex h-full flex-col justify-between px-[112px] pb-[84px] pt-[96px]">
        <Reveal y={12}>
          <div className="eyebrow flex items-center gap-4 text-marigold">
            <span className="h-2 w-2 rounded-full bg-marigold" />
            {s.eyebrow}
          </div>
        </Reveal>
        <div>
          <Reveal delay={0.05}>
            <h1 className="font-display text-[208px] leading-[0.86] tracking-[-0.02em] text-paper">{s.title}</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-4 font-display text-[96px] italic leading-none text-marigold">{s.titleAccent}</div>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-12 max-w-[860px] text-lead text-mute text-pretty">{s.subtitle}</p>
          </Reveal>
        </div>
        <Reveal delay={0.35}>
          <dl className="grid max-w-[1180px] grid-cols-4 gap-10 border-t border-line pt-8">
            {s.meta.map((m) => (
              <div key={m.label}>
                <dt className="eyebrow text-faint">{m.label}</dt>
                <dd className="mt-3 text-[24px] leading-snug text-paper">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Canvas>
  )
}

/* ── Statement (one big number) ─────────────────────────────── */

export function Statement({ s }: { s: Of<'statement'> }) {
  return (
    <Canvas backdrop="b">
      <div className="relative grid h-full grid-cols-[1fr_1fr] items-center gap-24 px-[112px]">
        <div>
          <Reveal y={12}>
            <div className="eyebrow flex items-center gap-4 text-marigold">
              {s.eyebrow} <DraftMark draft={s.draft} />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 font-display text-[300px] leading-[0.85] tracking-[-0.03em] text-paper">
              <MetricValue m={s.metric} />
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex items-center gap-4 text-h3 text-mute">
              {s.metric.label} <DraftMark draft={s.metric.draft} />
            </div>
          </Reveal>
        </div>
        <div className="border-l border-line pl-20">
          <Reveal delay={0.25}>
            <p className="font-display text-h2 text-paper text-balance">
              <Rich text={s.statement} />
            </p>
          </Reveal>
          {s.support && (
            <Reveal delay={0.35}>
              <p className="mt-10 max-w-[700px] text-lead text-mute text-pretty">{s.support}</p>
            </Reveal>
          )}
        </div>
      </div>
    </Canvas>
  )
}

/* ── Agenda (built from the section list) ───────────────────── */

export function Agenda({ s }: { s: Of<'agenda'> }) {
  const qs = sections.filter((x) => x.id.startsWith('q'))
  return (
    <Canvas backdrop="a">
      <div className="relative grid h-full grid-cols-[560px_1fr] gap-24 px-[112px] py-[96px]">
        <div className="flex flex-col justify-between">
          <div>
            <Reveal y={12}>
              <div className="eyebrow text-marigold">Agenda</div>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-8 font-display text-display text-paper">
                <Rich text={s.headline} />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-[460px] text-body text-mute">
              Each question opens with the client's brief, then the answer, the numbers and the plan.
            </p>
          </Reveal>
        </div>
        <ol className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-16">
          {qs.map((q, i) => (
            <Reveal as="li" key={q.id} delay={0.1 + i * 0.05} className="flex gap-6 border-t border-line pt-6">
              <span className="w-12 shrink-0 pt-1.5 font-mono text-[20px] text-marigold tnum">{q.num}</span>
              <span className="min-w-0">
                <span className="block text-[30px] leading-tight text-paper">{q.title}</span>
                <span className="mt-2 line-clamp-2 text-[19px] leading-snug text-faint">{q.question}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </Canvas>
  )
}

/* ── Section divider ────────────────────────────────────────── */

export function Divider({ s }: { s: Of<'divider'> }) {
  const meta = useSlideMeta()
  const qs = sections.filter((x) => x.id.startsWith('q'))
  return (
    <Canvas backdrop="b">
      <div className="relative grid h-full grid-cols-[760px_1fr] items-center px-[112px]">
        <Reveal y={40}>
          <div
            className="font-display text-[600px] leading-[0.8] tracking-[-0.04em] text-marigold/[0.06] tnum"
            style={{ WebkitTextStroke: '2px rgb(244 169 59 / 0.85)' }}
          >
            {s.num}
          </div>
        </Reveal>
        <div>
          <Reveal y={12} delay={0.1}>
            <div className="eyebrow text-mute">
              Question {s.num} <span className="text-faint">of {String(qs.length).padStart(2, '0')}</span>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <h2 className="mt-8 font-display text-[112px] leading-[0.95] tracking-[-0.015em] text-paper text-balance">{s.title}</h2>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-10 max-w-[900px] border-l-2 border-marigold/60 pl-8 text-lead text-mute text-pretty">
              “{s.question}”
            </p>
          </Reveal>
          <Reveal delay={0.38}>
            <div className="mt-16 flex gap-3">
              {qs.map((q) => (
                <span
                  key={q.id}
                  className={`h-1.5 w-14 rounded-full ${q.num === s.num ? 'bg-marigold' : Number(q.num) < Number(s.num) ? 'bg-paper/40' : 'bg-white/10'}`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <div className="absolute bottom-[60px] right-[112px] font-mono text-[14px] tracking-[0.14em] text-faint tnum">
        {String(meta.page).padStart(2, '0')} / {String(meta.total).padStart(2, '0')}
      </div>
    </Canvas>
  )
}

/* ── Closing / the ask ──────────────────────────────────────── */

export function Closing({ s }: { s: Of<'closing'> }) {
  return (
    <Canvas backdrop="c">
      <div className="relative flex h-full flex-col px-[112px] pb-[84px] pt-[96px]">
        <Reveal y={12}>
          <div className="eyebrow text-marigold">{s.eyebrow}</div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-8 font-display text-display text-paper">
            <Rich text={s.headline} />
          </h2>
        </Reveal>
        <div className={`mt-16 grid ${s.asks.length > 4 ? 'grid-cols-5 gap-5' : 'grid-cols-4 gap-6'}`}>
          {s.asks.map((a, i) => (
            <Reveal key={a.title} delay={0.15 + i * 0.08} className={`card flex flex-col ${s.asks.length > 4 ? 'p-8' : 'p-10'}`}>
              <span className="font-mono text-[18px] text-marigold tnum">{String(i + 1).padStart(2, '0')}</span>
              <span className={`${s.asks.length > 4 ? 'mt-6 text-[28px]' : 'mt-8 text-[32px]'} leading-tight text-paper`}>{a.title}</span>
              <span className="mt-4 text-small text-mute">{a.detail}</span>
              <DraftMark draft={a.draft} className="mt-6 self-start" />
            </Reveal>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between border-t border-line pt-10">
          <Reveal delay={0.5}>
            <div className="font-display text-[120px] italic leading-none text-marigold">Thank you.</div>
          </Reveal>
          <Reveal delay={0.55}>
            <dl className="flex gap-16">
              {s.contact.map((c) => (
                <div key={c.label}>
                  <dt className="eyebrow text-faint">{c.label}</dt>
                  <dd className="mt-3 text-[24px] text-paper">{c.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Canvas>
  )
}
