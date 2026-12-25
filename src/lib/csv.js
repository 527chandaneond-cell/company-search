import Papa from 'papaparse'

export function downloadCompany(company) {
  // \uFEFF tells Excel the file is UTF-8.
  const blob = new Blob(['\uFEFF' + Papa.unparse([company])], { type: 'text/csv;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${company.company_number}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}
