import { expect, it } from 'vitest'
import { formatCapital, titleCase } from './format.js'

it('shows capital in lakh and crore', () => {
  expect(formatCapital('13900000')).toBe('₹1.39 Cr')
  expect(formatCapital('9400000')).toBe('₹94 L')
  expect(formatCapital('10000000')).toBe('₹1 Cr')
})

it('capitalises company names', () => {
  expect(titleCase('arohan pvt')).toBe('Arohan Pvt')
})
