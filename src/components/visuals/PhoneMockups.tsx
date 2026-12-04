import type { ReactNode } from 'react'
import type { PhoneScreen } from '../../content/types'

/**
 * Light phone mockups (HANDOVER.md section 7): plain frame, 14px ink bezel, 48px radius,
 * no tilt, reflection or glow. Telugu plus English labels make the screens read as real product.
 */

/** Deterministic QR pattern. Purely decorative. */
export function QrCode({ size = 132 }: { size?: number }) {
  const cells: [number, number][] = [
    [5, 0], [6, 0], [5, 2], [7, 2], [5, 4], [7, 4], [6, 5], [8, 5],
    [0, 5], [2, 5], [4, 5], [1, 6], [3, 6], [4, 6], [6, 6], [8, 6], [10, 6], [12, 6],
    [0, 7], [2, 7], [5, 7], [7, 7], [9, 7], [11, 7],
    [4, 8], [6, 8], [8, 8], [10, 8], [12, 8],
    [5, 9], [7, 9], [9, 9], [11, 9],
    [5, 10], [6, 10], [8, 10], [10, 10], [12, 10],
    [6, 11], [8, 11], [11, 11],
    [5, 12], [7, 12], [9, 12], [12, 12],
  ]
  return (
    <svg width={size} height={size} viewBox="-1 -1 15 15" aria-hidden className="block bg-white">
      {[
        [0, 0],
        [9, 0],
        [0, 9],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={4} height={4} fill="#15211D" />
          <rect x={x + 0.7} y={y + 0.7} width={2.6} height={2.6} fill="#FFFFFF" />
          <rect x={x + 1.3} y={y + 1.3} width={1.4} height={1.4} fill="#15211D" />
        </g>
      ))}
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={0.9} height={0.9} fill="#15211D" />
      ))}
    </svg>
  )
}

export function PhoneFrame({ children, width = 280, height = 440 }: { children: ReactNode; width?: number; height?: number }) {
  return (
    <div className="relative shrink-0 rounded-[48px] bg-ink p-[14px]" style={{ width, height }}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-[34px] bg-white">
        <div className="flex items-center justify-between px-6 pt-3.5 pb-1 font-mono text-[12px] text-ink-3">
          <span className="tnum">9:41</span>
          <span className="mx-auto h-[18px] w-[72px] rounded-full bg-ink" />
          <span>4G</span>
        </div>
        {children}
      </div>
    </div>
  )
}

function ScreenHeader({ te, en }: { te: string; en: string }) {
  return (
    <div className="border-b border-rule px-5 pb-3 pt-2">
      <div className="telugu text-[17px] font-medium leading-snug text-ink">{te}</div>
      <div className="text-[14px] text-ink-3">{en}</div>
    </div>
  )
}

function RouteLine({ route, fromTo }: { route: string; fromTo: string }) {
  return (
    <div className="flex items-center gap-3 px-5 pt-3">
      <span className="rounded-[6px] bg-forest px-2 py-0.5 font-mono text-[14px] text-paper">{route}</span>
      <span className="text-[14px] leading-tight text-ink-2">{fromTo}</span>
    </div>
  )
}

/** The screen content for one rider group (slide 2) or the Mahalakshmi pass (slide 5). */
export function PhoneScreenView({ screen, qr = 112 }: { screen: PhoneScreen; qr?: number }) {
  if (screen.kind === 'whatsapp') {
    return (
      <div className="flex flex-1 flex-col bg-paper-2">
        <div className="flex items-center gap-2.5 bg-forest px-4 py-2.5 text-paper">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper/20 font-mono text-[12px]">T</span>
          <div>
            <div className="text-[14px] font-medium leading-tight">Transit · TGSRTC</div>
            <div className="telugu text-[12px] leading-tight text-paper/80">{screen.titleTe}</div>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 px-3.5 py-3 text-[13px] leading-snug">
          <div className="ml-auto max-w-[85%] rounded-[10px] bg-[#DCEFE4] px-3 py-2 text-ink">{screen.request}</div>
          <div className="max-w-[88%] rounded-[10px] bg-white px-3 py-2 text-ink-2">{screen.reply}</div>
          <div className="w-fit rounded-[10px] bg-white p-2.5">
            <QrCode size={qr - 20} />
            <div className="mt-1.5 font-mono text-[11px] text-ink-3">{screen.fareLabel}</div>
          </div>
        </div>
      </div>
    )
  }
  const fare = screen.kind === 'pass' ? screen.validity : screen.fareLabel
  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader te={screen.titleTe} en={screen.title} />
      <RouteLine route={screen.route} fromTo={screen.fromTo} />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-5">
        <QrCode size={qr} />
        <div className={`text-center ${screen.kind === 'mahalakshmi' ? 'text-[30px] font-light text-ink' : 'font-mono text-[13px] text-ink-3'}`}>
          {fare}
        </div>
      </div>
    </div>
  )
}

/** Paid ticket with the advertising slot below the QR (slide 6). */
export function AdTicketPhone({ sponsor, offer, width = 290, height = 520 }: { sponsor: string; offer: string; width?: number; height?: number }) {
  return (
    <PhoneFrame width={width} height={height}>
      <ScreenHeader te="టికెట్" en="QR ticket" />
      <RouteLine route="218" fromTo="Koti to Patancheru" />
      <div className="flex flex-col items-center gap-2 px-5 pt-4">
        <QrCode size={128} />
        <div className="font-mono text-[12px] text-ink-3">Paid by UPI</div>
      </div>
      <div className="mx-4 mt-auto mb-5 border-2 border-ink bg-paper px-3.5 py-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-2">{sponsor}</div>
        <div className="mt-1 text-[14px] leading-snug text-ink">{offer}</div>
      </div>
    </PhoneFrame>
  )
}
