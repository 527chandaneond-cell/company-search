import { useMemo, useState } from 'react'
import Audience from './components/Audience.jsx'
import Backdrop from './components/Backdrop.jsx'
import CompareTray from './components/CompareTray.jsx'
import EmptyState from './components/EmptyState.jsx'
import FilterNotice from './components/FilterNotice.jsx'
import Filters from './components/Filters.jsx'
import Headline from './components/Headline.jsx'
import QuickTry from './components/QuickTry.jsx'
import ResultList from './components/ResultList.jsx'
import SearchRating from './components/SearchRating.jsx'
import SearchBar from './components/SearchBar.jsx'
import { DownloadIcon } from './components/Icons.jsx'
import { useCompanies } from './hooks/useCompanies.js'
import { useSearchParams } from './hooks/useSearchParams.js'
import { titleCase } from './lib/format.js'
import { SORTS, sortResults } from './lib/sort.js'
import { MAX_QUERY_LENGTH, normalize } from './search/normalize.js'
import { MIN_QUERY_LENGTH, buildIndex, byName, queryState, search } from './search/search.js'
import { buildVocabulary, suggest, understoodAs } from './search/suggest.js'

const MAX_COMPARE = 2
const unique = (list, key) => [...new Set(list.map((item) => item[key]))].sort()

export default function App() {
  const { companies, loading, error } = useCompanies()
  const [params, update] = useSearchParams()

  // CIN numbers of the ticked companies. They stay ticked across searches.
  const [compare, setCompare] = useState([])
  const toggleCompare = (cin) =>
    setCompare((old) => (old.includes(cin) ? old.filter((c) => c !== cin) : [...old, cin].slice(0, MAX_COMPARE)))

  const data = useMemo(() => {
    const index = buildIndex(companies)
    const nameCounts = {}
    for (const c of companies) nameCounts[c.name] = (nameCounts[c.name] ?? 0) + 1
    return {
      index,
      nameCounts,
      vocabulary: buildVocabulary(index),
      states: unique(companies, 'state'),
      statuses: unique(companies, 'status'),
      all: [...companies].sort(byName).map((company) => ({ company })),
    }
  }, [companies])

  const mode = queryState(params.q)
  const matches = useMemo(
    () => (mode === 'ready' ? search(data.index, params.q) : data.all),
    [data, mode, params.q],
  )
  const filtered = matches.filter(
    ({ company }) =>
      (!params.state || company.state === params.state) &&
      (!params.status || company.status === params.status),
  )

  const results = sortResults(filtered, params.sort)
  const hidden = matches.length - results.length
  // While browsing, a shorter list is expected; call it out for searches and empty screens.
  const showFilterNotice = hidden > 0 && (mode === 'ready' || !results.length)

  const isNameSearch = mode === 'ready' && !/\d/.test(params.q)
  const understood = isNameSearch && matches.length ? understoodAs(params.q, data.vocabulary) : ''

  return (
    <main className={`text-ink ${compare.length ? 'pb-44' : ''}`}>
      <Backdrop />
      <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        <header className="mb-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="" width="56" height="56" className="size-10 min-[360px]:size-12 sm:size-14" />
              <span className="text-xl font-extrabold tracking-tight whitespace-nowrap max-[359px]:text-base sm:text-2xl">Company Search</span>
            </div>
            <a href="/companies.csv" download className="glass flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brand">
              <DownloadIcon /> <span><span className="hidden sm:inline">Full list </span>CSV</span>
            </a>
          </div>
          <div aria-hidden="true" className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
          <Headline />
          <p className="mx-auto mt-3 max-w-xl text-center text-base font-medium text-balance text-sub">
            Search 600 companies by registered name, former name, or CIN instantly.
          </p>
          <p className="mx-auto mt-1 max-w-xl text-center text-xs text-balance text-muted">
            Demo using 600 verified fictional company records powered by fuzzy search.
          </p>
          <Audience />
        </header>

        {loading ? (
          <p className="text-sub">Loading companies…</p>
        ) : error ? (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
            <strong>Company list did not load.</strong> Check your connection and refresh the page.
          </p>
        ) : (
          <>
            <div className="relative top-2 z-10 space-y-2 liquid-glass rounded-3xl p-2.5 sm:sticky">
              <SearchBar value={params.q} onChange={(q) => update({ q: q.slice(0, 5000) })} />
              <Filters params={params} states={data.states} statuses={data.statuses} searching={mode === 'ready'} onChange={update} />
            </div>

            {mode === 'empty' && <QuickTry onPick={(q) => update({ q })} />}

            {params.q.length > MAX_QUERY_LENGTH && (
              <p role="status" className="mt-1 text-sm text-amber-900">
                Long text: only the first {MAX_QUERY_LENGTH} characters are searched.
              </p>
            )}

            {mode === 'short' && (
              <p role="status" className="mt-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                Type at least {MIN_QUERY_LENGTH} characters to search. Showing the full list for now.
              </p>
            )}

            <p aria-live="polite" className="my-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-sub">
              {mode === 'ready' ? (
                <span className="match-note rounded-full px-4 py-1.5">
                  <strong className="text-base">{results.length}</strong> {results.length === 1 ? 'company matches' : 'companies match'} this search
                </span>
              ) : (
                <span>
                  <strong className="text-ink">{results.length}</strong> of {companies.length} companies
                </span>
              )}
              <span>
                {SORTS[params.sort] ? SORTS[params.sort].label : mode !== 'ready' && 'A to Z'}
                {understood && understood !== normalize(params.q) && (
                  <> · showing results for <strong>{titleCase(understood)}</strong></>
                )}
              </span>
            </p>

            {showFilterNotice && <FilterNotice hidden={hidden} params={params} onChange={update} />}

            {mode === 'ready' && <SearchRating key={params.q} query={params.q.trim()} />}

            {results.length ? (
              <ResultList results={results} nameCounts={data.nameCounts} compare={compare} maxCompare={MAX_COMPARE} onToggleCompare={toggleCompare} />
            ) : (
              <EmptyState
                query={params.q.trim()}
                filtered={matches.length > 0}
                suggestion={matches.length ? null : suggest(data.index, data.vocabulary, params.q)}
                onSuggestion={(q) => update({ q })}
              />
            )}
          </>
        )}
      </div>
      <CompareTray
        companies={compare.map((cin) => companies.find((c) => c.company_number === cin))}
        max={MAX_COMPARE}
        onRemove={toggleCompare}
        onClear={() => setCompare([])}
      />
    </main>
  )
}
