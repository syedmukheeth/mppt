import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { SlideFrame } from '../components/SlideFrame'
import { accentBorder, accentText, accentTint } from '../components/accent'
import { GovDashboardMockup } from '../components/visuals/GovDashboardMockup'
import { TelanganaMap } from '../components/visuals/TelanganaMap'
import { DigitalTicketPhone, MahalakshmiPassMockup, WhatsAppTicketMockup } from '../components/visuals/TicketMockups'
import type { SlideSpec } from '../content/types'

type Of<K extends SlideSpec['kind']> = Extract<SlideSpec, { kind: K }>

/* ── Slide 05 — TGSRTC At A Glance ────────────────────────────────────────────── */
export function TgBaseline({ s }: { s: Of<'tg-baseline'> }) {
  return (
    <SlideFrame
      eyebrow="05 · Existing Network Scale"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Reported Proposal Baselines', tone: 'gold' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[1.28fr_0.92fr] gap-8">
        {/* Left: Dominant stat + 5 supporting operational cards */}
        <div className="flex flex-col justify-between gap-4">
          <Reveal className="card-highlight flex items-center justify-between px-8 py-5">
            <div>
              <div className="eyebrow text-marigold">Dominant Statewide Scale</div>
              <div className="mt-1.5 flex items-baseline gap-4">
                <span className="text-[88px] font-bold leading-none tracking-tight text-marigold tnum">
                  {s.dominantStat.value}
                </span>
                <span className="text-[34px] font-semibold text-paper">{s.dominantStat.unit}</span>
              </div>
              <div className="mt-1.5 text-[25px] font-medium text-paper">{s.dominantStat.label}</div>
            </div>
            <div className="max-w-[290px] border-l border-line pl-6 text-[20px] leading-snug text-mute">
              {s.dominantStat.sub}
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-4">
            {s.stats.slice(0, 3).map((st, i) => (
              <Reveal key={st.label} delay={0.1 + i * 0.05} className={`card p-5 ${accentBorder[st.accent]}`}>
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentTint[st.accent]}`}>
                    <Icon name={st.icon} size={20} />
                  </span>
                </div>
                <div className={`mt-3 text-[46px] font-bold leading-none tnum ${accentText[st.accent]}`}>{st.value}</div>
                <div className="mt-1.5 text-[22px] font-semibold text-paper">{st.label}</div>
                <div className="mt-0.5 text-[18px] text-faint">{st.sub}</div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-[1fr_1.45fr] gap-4">
            {s.stats.slice(3).map((st, i) => (
              <Reveal key={st.label} delay={0.22 + i * 0.05} className={`card p-5 ${accentBorder[st.accent]}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <div className={`text-[46px] font-bold leading-none tnum ${accentText[st.accent]}`}>{st.value}</div>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentTint[st.accent]}`}>
                    <Icon name={st.icon} size={20} />
                  </span>
                </div>
                <div className="mt-1.5 text-[22px] font-semibold text-paper">{st.label}</div>
                <div className="mt-0.5 text-[18px] text-faint">{st.sub}</div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="rounded-2xl border border-teal/35 bg-teal/10 px-6 py-3.5 text-[21px] font-medium leading-snug text-paper">
              {s.support}
            </div>
          </Reveal>
        </div>

        {/* Right: Telangana map + authentic commuter bus scene */}
        <div className="flex flex-col justify-between gap-4">
          <TelanganaMap height={315} caption="Telangana Statewide Bus Network (Illustrative Map)" />
          <Reveal delay={0.2} className="relative h-[220px] overflow-hidden rounded-2xl border border-line">
            <img
              src={s.image}
              alt="Telangana passengers boarding a modern green-and-white city bus"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 px-5 py-2.5 text-[17px] text-paper"
              style={{ background: 'linear-gradient(0deg, rgba(11,15,18,0.92) 0%, transparent 100%)' }}
            >
              Illustrative Telangana city bus commuters · Women, students &amp; senior citizens
            </div>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 06 — Why Telangana Needs Transit ───────────────────────────────────── */
export function TgBeforeAfter({ s }: { s: Of<'tg-before-after'> }) {
  return (
    <SlideFrame eyebrow="06 · Operational Transformation" headline={s.headline} intro={s.intro} footnote={s.footnote} dense backdrop="a">
      <div className="grid h-full grid-cols-[1fr_1fr_365px] gap-6">
        {/* Before: Existing Challenges */}
        <Reveal className="card flex flex-col border-rose/35 px-6 py-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="text-[32px] font-bold text-paper">Existing challenges</div>
            <span className="rounded-full bg-rose/15 px-3.5 py-1 font-mono text-[14px] font-semibold uppercase tracking-wider text-rose">
              Today
            </span>
          </div>
          <div className="mt-4 grid flex-1 grid-rows-6 gap-2.5">
            {s.challenges.map((c) => (
              <div key={c.title} className="flex items-center gap-4 rounded-xl border border-line bg-ink/60 px-4 py-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose/15 text-rose">
                  <Icon name={c.icon} size={22} />
                </span>
                <div className="text-[25px] font-semibold leading-snug text-paper">{c.title}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* After: Proposed Transit Solution */}
        <Reveal delay={0.1} className="card flex flex-col border-emerald/45 px-6 py-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="text-[32px] font-bold text-paper">Proposed Transit solution</div>
            <span className="rounded-full bg-emerald/15 px-3.5 py-1 font-mono text-[14px] font-semibold uppercase tracking-wider text-emerald">
              With Transit
            </span>
          </div>
          <div className="mt-4 grid flex-1 grid-rows-6 gap-2.5">
            {s.solutions.map((sol) => (
              <div key={sol.title} className="flex items-center gap-4 rounded-xl border border-emerald/25 bg-emerald/[0.07] px-4 py-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/20 text-emerald">
                  <Icon name={sol.icon} size={22} />
                </span>
                <div className="text-[25px] font-semibold leading-snug text-paper">{sol.title}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Right visual support */}
        <Reveal delay={0.18} className="flex flex-col justify-between gap-4">
          <DigitalTicketPhone showAd={false} compact label="Conceptual QR Ticket" />
          <div className="card px-5 py-4">
            <div className="flex items-center gap-2.5 text-[23px] font-bold text-emerald">
              <Icon name="qr" size={24} />
              iTIMS Compatible
            </div>
            <p className="mt-1.5 text-[20px] leading-snug text-mute">
              Fast QR scanning on compatible Android conductor terminals.
            </p>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 07 — How Transit Works ─────────────────────────────────────────────── */
export function TgHowItWorks({ s }: { s: Of<'tg-how-it-works'> }) {
  return (
    <SlideFrame eyebrow="07 · Passenger & Conductor Flow" headline={s.headline} footnote={s.footnote} dense backdrop="b">
      <div className="flex h-full flex-col justify-between gap-6">
        {/* 5-step horizontal journey */}
        <div className="grid grid-cols-5 gap-5">
          {s.steps.map((st, i) => (
            <Reveal key={st.num} delay={0.08 + i * 0.05} className="card relative flex flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-marigold/15 text-marigold">
                  <Icon name={st.icon} size={26} />
                </span>
                <span className="font-mono text-[22px] font-bold text-marigold tnum">{st.num}</span>
              </div>
              <h3 className="mt-4 text-[26px] font-bold leading-snug text-paper">{st.title}</h3>
              <p className="mt-2 text-[20px] leading-snug text-mute">{st.detail}</p>
            </Reveal>
          ))}
        </div>

        {/* Visual mockups: Paid + WhatsApp + Mahalakshmi + Non-Smartphone Smart Card + iTIMS */}
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr_0.95fr] gap-6">
          <Reveal delay={0.2} className="h-full">
            <WhatsAppTicketMockup />
          </Reveal>
          <Reveal delay={0.26} className="h-full">
            <MahalakshmiPassMockup />
          </Reveal>
          <Reveal delay={0.32} className="flex flex-col justify-between gap-4">
            <div className="flex-1 rounded-2xl border border-sky/40 bg-sky/10 p-5">
              <div className="flex items-center gap-3">
                <Icon name="phone" size={24} className="text-sky" />
                <div className="text-[24px] font-bold text-paper">iTIMS Integration</div>
              </div>
              <p className="mt-2 text-[21px] leading-snug text-mute">{s.itimsNote}</p>
            </div>
            <div className="flex-1 rounded-2xl border border-teal/40 bg-teal/10 p-5">
              <div className="flex items-center gap-3">
                <Icon name="card" size={24} className="text-teal" />
                <div className="text-[24px] font-bold text-paper">No Smartphone Needed</div>
              </div>
              <p className="mt-2 text-[21px] leading-snug text-mute">{s.nonSmartphoneNote}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 08 — Mahalakshmi Digital Transformation ────────────────────────────── */
export function TgMahalakshmi({ s }: { s: Of<'tg-mahalakshmi'> }) {
  return (
    <SlideFrame
      eyebrow="08 · Mahalakshmi Accountability"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Zero-Fare Protection & Auditability', tone: 'rose' }}
      dense
      backdrop="a"
    >
      <div className="grid h-full grid-cols-[0.98fr_1.22fr] gap-7">
        {/* Left: Photo + 3 large statistics */}
        <div className="flex flex-col justify-between gap-4">
          <Reveal className="relative h-[250px] overflow-hidden rounded-2xl border border-rose/35">
            <img
              src={s.image}
              alt="Women commuters boarding a Telangana public bus"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 px-6 py-3.5"
              style={{ background: 'linear-gradient(0deg, rgba(11,15,18,0.95) 0%, transparent 100%)' }}
            >
              <div className="font-mono text-[14px] uppercase tracking-wider text-rose">Illustrative Commuter Visual</div>
              <div className="text-[21px] font-semibold text-paper">Free bus travel for women across Telangana</div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3.5">
            {s.stats.map((st, i) => (
              <Reveal key={st.label} delay={0.1 + i * 0.06} className={`card flex items-center justify-between gap-4 px-6 py-5 ${accentBorder[st.accent]}`}>
                <div className="min-w-0">
                  <div className="text-[24px] font-semibold leading-tight text-paper">{st.label}</div>
                  <div className="mt-1 text-[19px] text-faint">{st.sub}</div>
                </div>
                <div className={`shrink-0 whitespace-nowrap text-[44px] font-bold leading-none tnum ${accentText[st.accent]}`}>
                  {st.value}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: 5-step process + benefits + inclusive safeguard */}
        <div className="flex flex-col justify-between gap-4">
          <Reveal delay={0.15} className="card p-5">
            <div className="eyebrow text-rose">Verified Reimbursement Flow</div>
            <div className="mt-3 grid grid-cols-5 gap-2.5">
              {s.processSteps.map((step, idx) => (
                <div key={step} className="flex flex-col justify-between rounded-xl border border-line bg-ink/80 p-3.5">
                  <span className="font-mono text-[16px] font-bold text-rose">0{idx + 1}</span>
                  <div className="mt-2 text-[20px] font-semibold leading-tight text-paper">{step}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.22} className="card flex-1 p-6">
            <div className="eyebrow text-emerald">Key Government &amp; Citizen Benefits</div>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
              {s.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[25px] font-medium leading-snug text-paper">
                  <Icon name="check" size={24} className="mt-1 shrink-0 text-emerald" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="rounded-2xl border border-rose/45 bg-rose/10 px-6 py-4 text-[22px] font-medium leading-snug text-paper">
              {s.safeguardNote}
            </div>
          </Reveal>
        </div>
      </div>
    </SlideFrame>
  )
}

/* ── Slide 17 — Statewide Expansion & Government Monitoring ───────────────────── */
export function TgScaleMonitoring({ s }: { s: Of<'tg-scale-monitoring'> }) {
  return (
    <SlideFrame
      eyebrow="17 · Expansion & Governance Console"
      headline={s.headline}
      footnote={s.footnote}
      badge={{ label: 'Pilot Evaluation Gated', tone: 'sky' }}
      dense
      backdrop="b"
    >
      <div className="grid h-full grid-cols-[0.94fr_1.06fr] gap-7">
        {/* Left: Telangana expansion map, phased sequence & multi-state scalability */}
        <div className="flex flex-col justify-between gap-3.5">
          <TelanganaMap cities={s.cities} height={268} caption="Telangana Statewide Expansion (Phase 1–4)" />

          <Reveal delay={0.15} className="card px-5 py-4">
            <div className="eyebrow text-marigold">Phased Telangana Roll-Out</div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[19px] font-semibold text-paper">
              {s.phases.map((p, idx) => (
                <span key={p} className="flex items-center gap-2">
                  <span className={idx === 0 ? 'text-marigold' : 'text-paper'}>{p}</span>
                  {idx < s.phases.length - 1 && <Icon name="arrowRight" size={16} className="text-marigold" />}
                </span>
              ))}
            </div>
            <div className="mt-2 border-t border-line pt-2 font-mono text-[17px] font-semibold text-emerald">
              Telangana Target: {s.coverage}
            </div>
          </Reveal>

          <Reveal delay={0.22} className="rounded-2xl border border-sky/40 bg-sky/10 px-5 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow text-sky">{s.multiStateScale.title}</span>
              <div className="flex gap-2">
                {s.multiStateScale.states.map((st) => (
                  <span key={st} className="rounded-full border border-sky/40 bg-ink/70 px-3 py-0.5 text-[16px] font-semibold text-paper">
                    {st}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-1.5 text-[18px] leading-snug text-mute">{s.multiStateScale.detail}</p>
          </Reveal>
        </div>

        {/* Right: Illustrative Government Monitoring Dashboard */}
        <Reveal delay={0.2} className="h-full">
          <GovDashboardMockup metrics={s.dashboardMetrics} securityNote={s.securityNote} />
        </Reveal>
      </div>
    </SlideFrame>
  )
}
