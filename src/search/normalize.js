export const MAX_QUERY_LENGTH = 100

// "  M/s. MANTHAN-Logistics Pvt. Ltd!! " -> "manthan logistics pvt ltd"
export function normalize(text = '') {
  return text
    .slice(0, MAX_QUERY_LENGTH)
    .toLowerCase()
    .replace(/^\s*m\/s\.?/, ' ')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\bhealth care\b/g, 'healthcare')
    .replace(/\bpvt(l|lt|ltd)\b/g, 'pvt ltd') // typed without a space: "pvtltd"
}
