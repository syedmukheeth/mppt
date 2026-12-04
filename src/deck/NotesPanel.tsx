import { slides } from '../content'

const titleOf = (i: number) => {
  const s = slides[i]
  if (!s) return 'End of presentation'
  return 'headline' in s ? s.headline : s.title
}

const label = 'font-mono text-[12px] uppercase tracking-[0.06em] text-ink-3'

/** Structured speaker notes drawer (press N). */
export function NotesPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const s = slides[index]
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-paper px-10 py-6">
      <div className="mx-auto flex max-w-[1600px] items-start gap-10">
        <div className="min-w-0 flex-1">
          <div className={label}>
            Speaker notes · Slide {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {s.footer}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-6">
            <div className="rounded-[6px] bg-paper-2 p-4">
              <div className={label}>What to explain</div>
              <p className="mt-2 text-[16px] leading-relaxed text-ink">{s.notes.explain}</p>
            </div>
            <div className="rounded-[6px] bg-paper-2 p-4">
              <div className={label}>How to explain the numbers</div>
              <p className="mt-2 text-[16px] leading-relaxed text-ink">{s.notes.numbers}</p>
            </div>
            <div className="rounded-[6px] bg-paper-2 p-4">
              <div className={label}>Why it matters to government</div>
              <p className="mt-2 text-[16px] leading-relaxed text-ink">{s.notes.matters}</p>
            </div>
          </div>
        </div>
        <div className="w-[310px] shrink-0 border-l border-rule pl-6">
          <div className={label}>Transition to next slide</div>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.notes.transition}</p>
          <div className={`mt-4 ${label}`}>Up next</div>
          <p className="mt-1 text-[15px] leading-snug text-ink">{titleOf(index + 1)}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close speaker notes"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule text-[20px] text-ink-2 hover:bg-paper-2 hover:text-ink"
        >
          ×
        </button>
      </div>
    </div>
  )
}
