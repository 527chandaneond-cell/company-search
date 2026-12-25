import { useState } from 'react'

// No server yet, so ratings are kept in this browser only.
function save(query, rating) {
  try {
    const old = JSON.parse(localStorage.getItem('search-ratings') ?? '[]')
    localStorage.setItem('search-ratings', JSON.stringify([...old.slice(-99), { query, rating, at: Date.now() }]))
  } catch {
    // Storage can be blocked (private mode). The rating is then simply not kept.
  }
}

const CHOICES = [
  { value: 'good', label: '👍 Yes' },
  { value: 'bad', label: '👎 No' },
]

export default function SearchRating({ query }) {
  const [rating, setRating] = useState('')

  function rate(value) {
    setRating(value)
    save(query, value)
  }

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-sub" role="status">
      {rating ? (
        <span>{rating === 'good' ? 'Thanks for the rating.' : 'Thanks. Try an old name or part of the CIN.'}</span>
      ) : (
        <>
          <span>Did this search find what you wanted?</span>
          {CHOICES.map((c) => (
            <button key={c.value} type="button" onClick={() => rate(c.value)} className="glass px-3 py-1 font-medium text-ink">
              {c.label}
            </button>
          ))}
        </>
      )}
    </div>
  )
}
