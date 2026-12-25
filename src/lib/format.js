const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
const date = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatRupees = (value) => rupees.format(Number(value)) // ₹1,42,00,000
export const formatDate = (iso) => date.format(new Date(iso)) // 22 Jul 2023

// 13900000 -> "₹1.39 Cr", 9400000 -> "₹94 L"
export function formatCapital(value) {
  const amount = Number(value)
  const short = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n)
  if (amount >= 1e7) return `₹${short(amount / 1e7)} Cr`
  if (amount >= 1e5) return `₹${short(amount / 1e5)} L`
  return formatRupees(amount)
}

// "arohan pvt" -> "Arohan Pvt", for company names we show in our own text.
export const titleCase = (text) => text.replace(/(^|[\s-])([a-z])/g, (_, gap, letter) => gap + letter.toUpperCase())
