import type { CityPoint } from '../../content/types'
import { hex } from '../accent'
import { TELANGANA_PATH, TELANGANA_VIEWBOX, projectLatLon } from './telanganaBoundary'

/**
 * Real Telangana boundary (DataMeet, MIT) with cities at their true coordinates.
 * Rest of the state in sage (statewide), Hyderabad area in forest (pilot), regional cities in slate (phase 2).
 * Labels sit outside the shape with leader lines.
 */

// Label placement in viewBox units: [dx, dy] from the city point to the label anchor
const LABEL_OFFSET: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  Hyderabad: { dx: -330, dy: 70, anchor: 'end' },
  Nizamabad: { dx: -330, dy: -40, anchor: 'end' },
  Karimnagar: { dx: 420, dy: -190, anchor: 'start' },
  Warangal: { dx: 380, dy: -20, anchor: 'start' },
  Khammam: { dx: 160, dy: 190, anchor: 'start' },
}

export function TelanganaMap({ cities, height }: { cities: CityPoint[]; height: number }) {
  const pad = 380
  const vbW = TELANGANA_VIEWBOX.width + pad * 2
  const vbH = TELANGANA_VIEWBOX.height + 60
  const hyd = cities.find((c) => c.phase === 1)
  const hydP = hyd ? projectLatLon(hyd.lat, hyd.lon) : null
  // Greater Hyderabad is roughly 25 km across from the centre; 1 degree latitude is about 111 km
  const hydR = (25 / 111) * (TELANGANA_VIEWBOX.height / (19.9168 - 15.836))

  return (
    <svg viewBox={`${-pad} -30 ${vbW} ${vbH}`} style={{ height, width: (height * vbW) / vbH }} role="img" aria-label="Map of Telangana with the rollout phases">
      <path d={TELANGANA_PATH} fill={hex.sage} fillOpacity={0.55} stroke={hex.forest} strokeWidth={3} strokeLinejoin="round" />
      {hydP && <circle cx={hydP.x} cy={hydP.y} r={hydR} fill={hex.forest} />}
      {cities.map((c) => {
        const p = projectLatLon(c.lat, c.lon)
        const o = LABEL_OFFSET[c.name] ?? { dx: 120, dy: -60, anchor: 'start' as const }
        const lx = p.x + o.dx
        const ly = p.y + o.dy
        const primary = c.phase === 1
        return (
          <g key={c.name}>
            <polyline
              points={`${p.x},${p.y} ${lx + (o.anchor === 'start' ? -16 : 16)},${ly} ${lx + (o.anchor === 'start' ? -6 : 6)},${ly}`}
              fill="none"
              stroke={hex.ink3}
              strokeWidth={2}
            />
            {!primary && <circle cx={p.x} cy={p.y} r={17} fill={hex.slate} stroke={hex.paper} strokeWidth={5} />}
            {primary && <circle cx={p.x} cy={p.y} r={9} fill={hex.paper} />}
            <text
              x={lx}
              y={ly + 13}
              textAnchor={o.anchor}
              fill={hex.ink}
              style={{ fontFamily: 'IBM Plex Sans', fontSize: 40, fontWeight: primary ? 500 : 400 }}
            >
              {c.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
