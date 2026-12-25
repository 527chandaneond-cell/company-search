import { formatCapital, formatDate, formatRupees } from './format.js'

export const companyType = (c) => (c.company_number.includes('PTC') ? 'Private' : 'Public')

// One list of fields, used by both "copy details" and "compare".
export const FIELDS = [
  { label: 'Name', value: (c) => c.name },
  { label: 'Former name', value: (c) => c.old_name || 'None' },
  { label: 'CIN', value: (c) => c.company_number },
  { label: 'State', value: (c) => c.state },
  { label: 'Status', value: (c) => c.status },
  { label: 'Incorporated', value: (c) => formatDate(c.incorporated) },
  // Exact rupees, so two amounts that round to the same "Cr" still count as different.
  { label: 'Paid-up capital', value: (c) => `${formatCapital(c.paid_up_capital_inr)} (${formatRupees(c.paid_up_capital_inr)})` },
  { label: 'Company type', value: companyType },
]

// Plain text, so it pastes cleanly into WhatsApp, SMS or email.
export function companyText(company) {
  const lines = FIELDS.slice(1).map((f) => `${f.label}: ${f.value(company)}`)
  return [company.name, ...lines, '(Demo record, fictional company)'].join('\n')
}

export function differences(companies) {
  return FIELDS.map((f) => ({ label: f.label, values: companies.map(f.value) })).filter(
    (row) => new Set(row.values).size > 1,
  )
}
