export const SORTS = {
  'name-asc': { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
  'name-desc': { label: 'Name: Z to A', compare: (a, b) => b.name.localeCompare(a.name) },
  // Dates are YYYY-MM-DD, so comparing them as text is correct.
  'date-desc': { label: 'Incorporated: newest', compare: (a, b) => b.incorporated.localeCompare(a.incorporated) },
  'date-asc': { label: 'Incorporated: oldest', compare: (a, b) => a.incorporated.localeCompare(b.incorporated) },
}

// No sort chosen (or an unknown one in the URL) keeps the incoming order.
export function sortResults(results, key) {
  const sort = SORTS[key]
  return sort ? [...results].sort((a, b) => sort.compare(a.company, b.company)) : results
}
