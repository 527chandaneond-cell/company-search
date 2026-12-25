import { expect, it } from 'vitest'
import { companyText, differences } from './company.js'

const a = { name: 'Alpha Private Limited', old_name: '', company_number: 'U11111MH2001PTC000001', state: 'Maharashtra', status: 'Active', incorporated: '2001-02-03', paid_up_capital_inr: '13900000' }
const b = { ...a, company_number: 'U11111MH2005PTC000002', incorporated: '2005-02-03' }

it('builds text with every field', () => {
  const text = companyText(a)
  for (const part of ['Alpha Private Limited', 'CIN: U11111MH2001PTC000001', 'Former name: None', '₹1.39 Cr']) {
    expect(text).toContain(part)
  }
})

it('keeps only the fields that differ', () => {
  expect(differences([a, b]).map((r) => r.label)).toEqual(['CIN', 'Incorporated'])
  expect(differences([a, a])).toEqual([])
})
