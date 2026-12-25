// Says how many matches the filters are hiding, and offers a way to see them.
export default function FilterNotice({ hidden, params, onChange }) {
  const chips = [
    params.state && { key: 'state', label: `State: ${params.state}` },
    params.status && { key: 'status', label: `Status: ${params.status}` },
  ].filter(Boolean)

  return (
    <div role="status" className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
      <p>
        <strong>{hidden}</strong> {hidden === 1 ? 'match is' : 'matches are'} hidden by your filters.
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {chips.map(({ key, label }) => (
          <button key={key} type="button" onClick={() => onChange({ [key]: '' })} className="glass px-3 py-1 font-medium">
            Remove {label} ✕
          </button>
        ))}
      </div>
    </div>
  )
}
