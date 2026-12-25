import { useEffect, useRef, useState } from 'react'
import { differences } from '../lib/company.js'
import { CloseIcon } from './Icons.jsx'

// A is blue, B is violet, everywhere in the comparison.
const SIDES = [
  { letter: 'A', colour: 'border-blue-200 bg-blue-50' },
  { letter: 'B', colour: 'border-violet-200 bg-violet-50' },
]

function CompareDialog({ companies, onClose }) {
  const dialog = useRef(null)
  useEffect(() => dialog.current.showModal(), [])
  const rows = differences(companies)

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="compare-title" className="m-auto max-h-[85vh] w-[min(42rem,calc(100%-1.5rem))] rounded-3xl border border-white bg-gradient-to-br from-white to-violet-100 p-4 text-ink shadow-2xl backdrop:bg-slate-900/40 backdrop:backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="compare-title" className="text-lg font-bold">What is different</h2>
        <button type="button" onClick={() => dialog.current.close()} aria-label="Close comparison" className="glass grid size-8 place-items-center text-sub">
          <CloseIcon />
        </button>
      </div>

      {/* Twins share a name, so the state and CIN tell the reader which is which. */}
      <ul className="mt-3 grid gap-2 min-[480px]:grid-cols-2">
        {companies.map((c, i) => (
          <li key={c.company_number} className={`rounded-lg border px-3 py-2 ${SIDES[i].colour}`}>
            <p className="text-sm font-bold">{SIDES[i].letter} · {c.name}</p>
            <p className="text-xs text-sub">{c.state}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-3">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[11px] font-semibold tracking-wide text-muted uppercase">{row.label}</dt>
            <div className="mt-1 grid gap-1 min-[480px]:grid-cols-2 min-[480px]:gap-2">
              {row.values.map((value, i) => (
                <dd key={i} className={`rounded-lg border px-3 py-2 text-sm font-semibold [overflow-wrap:anywhere] ${SIDES[i].colour}`}>
                  <span className="mr-2 text-xs font-bold text-muted">{SIDES[i].letter}</span>
                  {value}
                </dd>
              ))}
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-sub">Fields that are the same in both are hidden.</p>
    </dialog>
  )
}

export default function CompareTray({ companies, max, onRemove, onClear }) {
  const [open, setOpen] = useState(false)
  if (!companies.length) return null

  return (
    <>
      <section aria-label="Compare tray" className="liquid-glass fixed inset-x-3 bottom-3 z-30 mx-auto max-w-4xl rounded-3xl p-3">
        <ul className="grid grid-cols-2 gap-2">
          {companies.map((c) => (
            <li key={c.company_number} className="flex items-center gap-2 rounded-xl bg-white/85 py-2 pr-2 pl-3">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-ink sm:text-sm">{c.name}</span>
                <span className="block truncate font-mono text-[11px] text-sub">{c.company_number}</span>
              </span>
              <button type="button" onClick={() => onRemove(c.company_number)} aria-label={`Remove ${c.name} from compare`} className="glass grid size-7 shrink-0 place-items-center text-sub">
                <CloseIcon />
              </button>
            </li>
          ))}
          {companies.length < max && (
            <li className="grid place-items-center rounded-xl border border-dashed border-violet-400 bg-white/60 px-2 text-center text-xs text-sub">
              Tick one more company
            </li>
          )}
        </ul>
        <div className="mt-2 flex justify-end gap-2">
          <button type="button" onClick={onClear} className="glass px-4 py-1.5 text-sm font-semibold text-sub">Clear</button>
          <button type="button" disabled={companies.length < 2} onClick={() => setOpen(true)} className="cursor-pointer rounded-full bg-gradient-to-b from-violet-500 to-violet-700 px-5 py-1.5 text-sm font-semibold text-white disabled:cursor-default disabled:opacity-50">
            Compare
          </button>
        </div>
      </section>
      {open && companies.length > 1 && <CompareDialog companies={companies} onClose={() => setOpen(false)} />}
    </>
  )
}
