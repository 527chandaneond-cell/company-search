import { titleCase } from '../lib/format.js'

const action = 'glass px-4 py-2 text-sm font-semibold text-brand'

export default function EmptyState({ query, filtered, suggestion, onSuggestion }) {
  return (
    <div className="rounded-xl border border-line bg-card p-6 text-center">
      <p className="text-lg font-bold text-ink">No active results</p>
      {query && (
        <p className="mt-1 text-sm break-all text-sub">
          Nothing to show for “{titleCase(query.length > 60 ? `${query.slice(0, 60)}…` : query)}”.
        </p>
      )}

      {filtered ? (
        <p className="mt-3 text-sm text-sub">There are matches, but your filters hide them. Remove a filter above.</p>
      ) : suggestion ? (
        <>
          <p className="mt-3 text-sm text-sub">Try the nearest search:</p>
          <button type="button" onClick={() => onSuggestion(titleCase(suggestion))} className={`${action} mt-2`}>
            {titleCase(suggestion)}
          </button>
        </>
      ) : (
        <p className="mt-3 text-sm text-sub">Try one word of the name, an old name, or part of the company number.</p>
      )}
    </div>
  )
}
