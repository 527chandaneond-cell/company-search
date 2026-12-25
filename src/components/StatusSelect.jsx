import { useEffect, useRef, useState } from 'react'
import { STATUS_STYLES } from '../lib/statusStyles.js'
import { CheckIcon, ChevronIcon } from './Icons.jsx'

// A native <select> cannot colour its options reliably, so this is a small custom one.
export default function StatusSelect({ value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)

  // Close on a click or tap outside.
  useEffect(() => {
    if (!open) return
    const close = (e) => !root.current.contains(e.target) && setOpen(false)
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  function choose(next) {
    onChange(next)
    setOpen(false)
    trigger.current.focus()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      setOpen(false)
      trigger.current.focus()
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    if (!open) return setOpen(true)
    const items = [...root.current.querySelectorAll('[data-option]')]
    const step = e.key === 'ArrowDown' ? 1 : -1
    const from = items.indexOf(document.activeElement)
    items[(from + step + items.length) % items.length].focus()
  }

  const gloss = (status) =>
    `bg-gradient-to-b ${STATUS_STYLES[status]?.gloss ?? 'from-slate-400 to-slate-600 text-white'} shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_2px_5px_rgb(15_23_42/0.2)]`

  return (
    <div ref={root} className="relative min-w-0" onKeyDown={onKeyDown} onBlur={(e) => e.relatedTarget && !root.current.contains(e.relatedTarget) && setOpen(false)}>
      <button ref={trigger} type="button" aria-label={`Filter by status: ${value || 'All statuses'}`} aria-expanded={open} onClick={() => setOpen(!open)} className="glass flex w-full items-center gap-2 py-2.5 pr-3.5 pl-4 text-left text-sm font-medium text-ink">
        {value && <span className={`size-3 shrink-0 rounded-full ${gloss(value)}`} />}
        <span className="flex-1 truncate">{value || 'All statuses'}</span>
        <ChevronIcon className="size-4 shrink-0 text-sub" />
      </button>

      {open && (
        <ul className="absolute right-0 z-20 mt-2 w-full min-w-48 space-y-1.5 rounded-2xl border border-line bg-card p-2 shadow-xl">
          {['', ...options].map((status) => (
            <li key={status}>
              <button type="button" data-option aria-pressed={value === status} onClick={() => choose(status)} className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:brightness-110 ${status ? gloss(status) : 'border border-line bg-page text-ink'}`}>
                {status || 'All statuses'}
                {value === status && <CheckIcon />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
