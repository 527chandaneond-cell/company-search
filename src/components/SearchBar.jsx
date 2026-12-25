import { useRef } from 'react'
import { CloseIcon, SearchIcon } from './Icons.jsx'

export default function SearchBar({ value, onChange }) {
  const input = useRef(null)

  function clearText() {
    onChange('')
    input.current.focus()
  }

  return (
    <div className="gleam rounded-2xl p-0.5 shadow-lg shadow-violet-900/20 focus-within:ring-4 focus-within:ring-violet-500/30">
    <div className="flex items-center gap-3 rounded-[14px] bg-white/90 px-4 shadow-[inset_0_2px_6px_rgb(76_29_149/0.1)]">
      <SearchIcon className="size-5 shrink-0 text-brand" />
      <input
        ref={input}
        type="text"
        inputMode="search"
        aria-label="Search companies"
        className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink outline-none placeholder:text-sub"
        placeholder="Company name, old name or CIN"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" onClick={clearText} aria-label="Clear search text" className="glass grid size-8 shrink-0 place-items-center text-sub">
          <CloseIcon />
        </button>
      )}
    </div>
    </div>
  )
}
