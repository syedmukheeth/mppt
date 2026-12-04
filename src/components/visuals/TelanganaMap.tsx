import { Reveal } from '../Reveal'

type CityNode = {
  name: string
  x: number
  y: number
  primary?: boolean
  sub?: string
}

const DEFAULT_CITIES: CityNode[] = [
  { name: 'Hyderabad', x: 245, y: 292, primary: true, sub: 'Pilot & Metro Hub' },
  { name: 'Warangal', x: 358, y: 230, sub: 'Regional Hub' },
  { name: 'Karimnagar', x: 300, y: 158, sub: 'North Corridor' },
  { name: 'Nizamabad', x: 196, y: 152, sub: 'NW Corridor' },
  { name: 'Khammam', x: 424, y: 318, sub: 'East Corridor' },
]

/**
 * Schematic map of Telangana state with major TGSRTC bus corridors and city hubs.
 * Clean geometric border silhouette of Telangana (Adilabad north, Khammam east, Mahabubnagar south-west).
 */
export function TelanganaMap({
  cities = DEFAULT_CITIES,
  showCorridors = true,
  caption = 'Telangana Phased Network Schematic',
  height = 380,
}: {
  cities?: CityNode[]
  showCorridors?: boolean
  caption?: string
  height?: number
}) {
  const hyd = cities[0]
  return (
    <Reveal className="flex flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-b from-[#131920] to-[#0D1217] p-4 shadow-xl">
        <svg viewBox="65 25 465 430" style={{ height }} className="w-full" role="img" aria-label="Telangana State Transport Network Map">
          <defs>
            <radialGradient id="tg-hyd-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4B544" stopOpacity="0.38" />
              <stop offset="55%" stopColor="#42BDB1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F4B544" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="tg-map-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E2731" />
              <stop offset="100%" stopColor="#12181F" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          {[90, 180, 270, 360].map((y) => (
            <line key={`h-${y}`} x1="70" x2="525" y1={y} y2={y} stroke="rgb(245 242 233 / 0.045)" strokeDasharray="4 6" />
          ))}
          {[140, 245, 350, 455].map((x) => (
            <line key={`v-${x}`} y1="30" y2="450" x1={x} x2={x} stroke="rgb(245 242 233 / 0.045)" strokeDasharray="4 6" />
          ))}

          {/* Telangana State schematic boundary polygon */}
          <path
            d="M 218 46 L 288 42 L 348 74 L 386 112 L 424 166 L 478 242 L 492 308 L 452 356 L 392 372 L 334 408 L 266 436 L 204 428 L 154 398 L 116 346 L 112 276 L 138 220 L 130 162 L 156 108 L 194 74 Z"
            fill="url(#tg-map-fill)"
            stroke="rgb(244 181 68 / 0.55)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Secondary district feeder lines */}
          {showCorridors && (
            <g stroke="#42BDB1" strokeWidth="2" strokeDasharray="5 5" opacity="0.65">
              <line x1={hyd.x} y1={hyd.y} x2={176} y2={376} />
              <line x1={hyd.x} y1={hyd.y} x2={316} y2={358} />
              <line x1={300} y1={158} x2={264} y2={76} />
              <line x1={358} y1={230} x2={444} y2={252} />
            </g>
          )}

          {/* Primary intercity corridors from Hyderabad */}
          {showCorridors &&
            cities.slice(1).map((c) => (
              <line
                key={`line-${c.name}`}
                x1={hyd.x}
                y1={hyd.y}
                x2={c.x}
                y2={c.y}
                stroke="#F4B544"
                strokeWidth="3.2"
                opacity="0.82"
              />
            ))}

          {/* Hyderabad ambient glow & pilot radar ring */}
          <circle cx={hyd.x} cy={hyd.y} r="72" fill="url(#tg-hyd-glow)" />
          <circle cx={hyd.x} cy={hyd.y} r="36" fill="none" stroke="#F4B544" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.55" />

          {/* Secondary district dots */}
          {[
            { name: 'Adilabad', x: 264, y: 76 },
            { name: 'Nalgonda', x: 316, y: 358 },
            { name: 'Mahabubnagar', x: 176, y: 376 },
          ].map((d) => (
            <g key={d.name}>
              <circle cx={d.x} cy={d.y} r="5.5" fill="#42BDB1" />
              <text x={d.x + 11} y={d.y + 5} className="fill-paper/80 font-sans text-[16px] font-medium">
                {d.name}
              </text>
            </g>
          ))}

          {/* Major city hubs */}
          {cities.map((c) => (
            <g key={c.name}>
              {c.primary ? (
                <>
                  <circle cx={c.x} cy={c.y} r="22" fill="#F4B544" opacity="0.28" />
                  <circle cx={c.x} cy={c.y} r="10.5" fill="#0B0F12" stroke="#F4B544" strokeWidth="4" />
                  <text x={c.x - 14} y={c.y - 26} textAnchor="middle" className="fill-marigold font-sans text-[22px] font-extrabold">
                    {c.name}
                  </text>
                </>
              ) : (
                <>
                  <circle cx={c.x} cy={c.y} r="13" fill="#49C69B" opacity="0.28" />
                  <circle cx={c.x} cy={c.y} r="6.5" fill="#0B0F12" stroke="#49C69B" strokeWidth="3" />
                  <text
                    x={c.x + (c.name === 'Nizamabad' ? -15 : 15)}
                    y={c.y + 6}
                    textAnchor={c.name === 'Nizamabad' ? 'end' : 'start'}
                    className="fill-paper font-sans text-[19px] font-bold"
                  >
                    {c.name}
                  </text>
                </>
              )}
            </g>
          ))}
        </svg>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2.5 text-[16px] text-mute">
          <span>{caption}</span>
          <span className="font-mono text-[14px] font-semibold text-marigold">97 Depots · 2,889 Routes</span>
        </div>
      </div>
    </Reveal>
  )
}
