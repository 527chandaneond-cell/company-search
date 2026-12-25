import { distance } from './fuzzy.js'
import { MAX_QUERY_LENGTH, normalize } from './normalize.js'
import { parseName, scoreName } from './rank.js'
import { ALIASES, SUFFIXES } from './aliases.js'

export const MIN_QUERY_LENGTH = 4

export const byName = (a, b) =>
  a.name.localeCompare(b.name) || a.company_number.localeCompare(b.company_number)

// 'empty' and 'short' queries show the full list; 'ready' queries are searched.
export function queryState(text) {
  if (!text.trim()) return 'empty'
  const words = normalize(text).split(' ').filter(Boolean)
  // "pvt" and "ltd" are complete short forms, so the length rule does not apply.
  if (words.length && words.every((w) => SUFFIXES.includes(ALIASES[w] ?? w))) return 'ready'
  const length = words.join('').length
  return length < MIN_QUERY_LENGTH ? 'short' : 'ready'
}

// Prepare names once, not on every keystroke.
export function buildIndex(companies) {
  return companies.map((company) => ({
    company,
    name: parseName(company.name),
    oldName: company.old_name ? parseName(company.old_name) : null,
  }))
}

const compact = (text) => text.slice(0, MAX_QUERY_LENGTH).toUpperCase().replace(/[^A-Z0-9]/g, '')

// Company numbers look like U63241UP2023PTC100000; names here never have 4 digits.
const looksLikeNumber = (value) => /\d{4}/.test(value) || /^[UL]\d/.test(value)

function searchByNumber(index, value) {
  let found = index.filter((e) => e.company.company_number.includes(value))
  // A nearly complete number with one or two wrong characters.
  if (!found.length && value.length >= 19) {
    found = index.filter((e) => distance(value, e.company.company_number) <= 2)
  }
  return found.map((e) => ({ company: e.company, matchedOn: 'number', score: 100 }))
}

function matchNames(index, query, extra = 0) {
  const results = []
  for (const entry of index) {
    const current = scoreName(query, entry.name, extra)
    // Small penalty, so a current name beats an equally good old name.
    const old = entry.oldName ? scoreName(query, entry.oldName, extra) - 6 : 0
    const score = Math.max(current, old)
    if (score > 0) {
      results.push({ company: entry.company, matchedOn: current >= old ? 'name' : 'old_name', score })
    }
  }
  return results
}

// Returns [{ company, matchedOn: 'name' | 'old_name' | 'number', score }], best first.
export function search(index, text) {
  if (queryState(text) !== 'ready') return []
  const value = compact(text)
  if (looksLikeNumber(value)) return searchByNumber(index, value)

  const query = parseName(text)
  // Only "private" / "limited" (or half of it): list every company of that type.
  const isSuffix = (w) => SUFFIXES.some((s) => s.startsWith(w))
  if (query.words.every(isSuffix)) {
    const wanted = [...query.suffixes, ...query.words.map((w) => SUFFIXES.find((s) => s.startsWith(w)))]
    if (!wanted.length) return []
    return index
      .filter((e) => wanted.every((s) => e.name.suffixes.includes(s)))
      .map((e) => ({ company: e.company, matchedOn: 'name', score: 1 }))
      .sort((a, b) => byName(a.company, b.company))
  }

  let results = matchNames(index, query)
  // Nothing found: try once more, allowing one extra typo per word.
  if (!results.length) results = matchNames(index, query, 1)

  // Show only close matches when we have a strong one.
  const best = Math.max(0, ...results.map((r) => r.score))
  return results
    .filter((r) => r.score >= best - 25)
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.company.status === 'Active') - (a.company.status === 'Active') ||
        a.company.name.localeCompare(b.company.name) ||
        a.company.company_number.localeCompare(b.company.company_number),
    )
}
