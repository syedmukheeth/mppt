import { Icon } from '../Icon'
import { accentText } from '../accent'
import type { Accent } from '../../content/types'

/**
 * Simplified illustrative Government Monitoring Dashboard UI for Slide 17.
 * Large projector-friendly numbers and clean labels.
 */
export function GovDashboardMockup({
  metrics,
  securityNote,
}: {
  metrics: { label: string; value: string; sub: string; accent: Accent }[]
  securityNote: string
}) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-sky/40 bg-[#11161D] p-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky/15 text-sky">
            <Icon name="barChart" size={22} />
          </span>
          <div>
            <div className="text-[23px] font-bold text-paper">TGSRTC Monitoring Dashboard</div>
            <div className="font-mono text-[15px] text-faint">ILLUSTRATIVE VIEW · PENDING PILOT DATA</div>
          </div>
        </div>
        <span className="rounded-full border border-emerald/45 bg-emerald/15 px-3.5 py-1 font-mono text-[14px] font-semibold text-emerald">
          AUDIT LOGS
        </span>
      </div>

      {/* Top 4 KPI tiles */}
      <div className="mt-3.5 grid grid-cols-2 gap-3.5">
        {metrics.slice(0, 4).map((m) => (
          <div key={m.label} className="rounded-xl border border-line bg-ink-2 px-4 py-3.5">
            <div className="text-[19px] font-medium text-mute">{m.label}</div>
            <div className={`mt-1 text-[38px] font-bold leading-none tnum ${accentText[m.accent]}`}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Bottom 3 operational tiles */}
      <div className="mt-3.5 grid grid-cols-3 gap-3.5">
        {metrics.slice(4).map((m) => (
          <div key={m.label} className="rounded-xl border border-line bg-ink-2 px-4 py-3">
            <div className="text-[18px] text-mute">{m.label}</div>
            <div className={`mt-1 text-[27px] font-bold tnum ${accentText[m.accent]}`}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Security & governance bar */}
      <div className="mt-3.5 flex items-center gap-3.5 rounded-xl border border-sky/30 bg-sky/10 px-4 py-3.5 text-[20px] font-medium text-paper">
        <Icon name="lock" size={22} className="shrink-0 text-sky" />
        <span>{securityNote}</span>
      </div>
    </div>
  )
}
