import { SORTS } from '../lib/sort.js'
import { ChevronIcon, ResetIcon } from './Icons.jsx'
import StatusSelect from './StatusSelect.jsx'

// The browser arrow is hidden and replaced, so it sits in the same place everywhere.
function Select({ label, value, placeholder, options, onChange }) {
  return (
    <div className="relative min-w-0">
      <select aria-label={label} className="glass w-full appearance-none truncate py-2.5 pr-10 pl-4 text-sm font-medium text-ink" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map(([key, text]) => (
          <option key={key} value={key}>{text}</option>
        ))}
      </select>
      <ChevronIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-sub" />
    </div>
  )
}

export default function Filters({ params, states, statuses, searching, onChange }) {
  const canReset = params.state || params.status || params.sort
  const pairs = (list) => list.map((item) => [item, item])
  // While browsing, the default order is already A to Z.
  const sorts = Object.entries(SORTS).filter(([key]) => searching || key !== 'name-asc')

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1.3fr_auto]">
      <Select label="Filter by state" placeholder="All states" value={params.state} options={pairs(states)} onChange={(state) => onChange({ state })} />
      <StatusSelect value={params.status} options={statuses} onChange={(status) => onChange({ status })} />
      <Select label="Sort results" placeholder={searching ? 'Sort: best match' : 'Sort: A to Z'} value={!searching && params.sort === 'name-asc' ? '' : params.sort} options={sorts.map(([key, s]) => [key, s.label])} onChange={(sort) => onChange({ sort })} />
      <button type="button" disabled={!canReset} onClick={() => onChange({ state: '', status: '', sort: '' })} className="glass flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand disabled:cursor-default disabled:text-muted disabled:opacity-60">
        <ResetIcon /> <span className="whitespace-nowrap">Reset<span className="max-[359px]:hidden"> filters</span></span>
      </button>
    </div>
  )
}
