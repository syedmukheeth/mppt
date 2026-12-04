/**
 * Light admin screen for slide 4 (HANDOVER.md section 7). Real column names; no invented values:
 * cells are empty placeholders until the pilot produces data.
 */
export function GovDashboardMockup({
  title,
  subtitle,
  columns,
  rows,
  emptyNote,
}: {
  title: string
  subtitle: string
  columns: string[]
  rows: string[][]
  emptyNote: string
}) {
  const widths = [0.62, 0.38, 0.8, 0.5, 0.7, 0.44, 0.9, 0.56]
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[6px] border border-rule bg-white">
      <div className="flex items-center justify-between bg-forest-deep px-6 py-3.5 text-paper">
        <div className="flex items-baseline gap-4">
          <span className="text-[20px] font-medium">{title}</span>
          <span className="font-mono text-[13px] text-paper/70">{subtitle}</span>
        </div>
        <div className="flex gap-2 font-mono text-[12px] text-paper/70">
          <span className="rounded-[4px] border border-paper/30 px-2 py-0.5">All depots</span>
          <span className="rounded-[4px] border border-paper/30 px-2 py-0.5">Today</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-px border-b border-rule bg-rule">
        {[columns[2], columns[3], columns[4]].map((c) => (
          <div key={c} className="bg-white px-6 py-4">
            <div className="font-mono text-[13px] text-ink-3">{c}</div>
            <div className="mt-3 h-[22px] w-[55%] rounded-[3px] bg-paper-2" />
          </div>
        ))}
      </div>

      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-rule">
            {columns.map((c, i) => (
              <th key={c} className={`px-6 py-3 font-mono text-[13px] font-normal text-ink-3 ${i > 1 ? 'text-right' : ''}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-b border-rule">
              {columns.map((_, ci) => (
                <td key={ci} className="px-6 py-[15px] text-[16px] text-ink">
                  {r[ci] ? (
                    r[ci]
                  ) : (
                    <div
                      className={`h-[12px] rounded-[3px] bg-paper-2 ${ci > 1 ? 'ml-auto' : ''}`}
                      style={{ width: `${Math.round(widths[(ri * 3 + ci) % widths.length] * 100)}%` }}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto px-6 py-3.5 font-mono text-[13px] text-ink-3">{emptyNote}</div>
    </div>
  )
}
