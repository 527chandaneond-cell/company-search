import Papa from 'papaparse'

// The same file powers the search and the "download full list" button.
export async function loadCompanies(url = '/companies.csv') {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not load company list (${response.status})`)
  const { data } = Papa.parse(await response.text(), { header: true, skipEmptyLines: true })
  if (!data.length || !data[0].company_number) throw new Error('Company list is empty or invalid')
  return data
}
