// Each example shows one thing the search can do.
const EXAMPLES = [
  { query: 'Manthan Logistics', shows: 'name' },
  { query: 'Harbourly Electricals', shows: 'old name' },
  { query: 'Arohan Pvt', shows: 'typo and short form' },
  { query: '100685', shows: 'part of a number' },
]

export default function QuickTry({ onPick }) {
  return (
    <div className="mt-2">
      <p className="text-xs text-muted">Quick try</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {EXAMPLES.map(({ query, shows }) => (
          <button key={query} type="button" onClick={() => onPick(query)} className="glass px-3 py-1.5 text-left text-sm text-brand">
            {query} <span className="text-xs text-muted">· {shows}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
