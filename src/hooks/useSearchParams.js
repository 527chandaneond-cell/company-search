import { useEffect, useState } from 'react'

const empty = { q: '', state: '', status: '', sort: '' }

// Keeps the search in the URL, so a result page can be shared or refreshed.
export function useSearchParams() {
  const [params, setParams] = useState(() => ({
    ...empty,
    ...Object.fromEntries(new URLSearchParams(window.location.search)),
  }))

  useEffect(() => {
    const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString()
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname)
  }, [params])

  const update = (changes) => setParams((old) => ({ ...old, ...changes }))
  const clear = () => setParams(empty)
  return [params, update, clear]
}
