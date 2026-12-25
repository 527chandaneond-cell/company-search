import { wordScore } from './fuzzy.js'
import { parseName } from './rank.js'
import { search } from './search.js'

export function buildVocabulary(index) {
  return [...new Set(index.flatMap((e) => [...e.name.words, ...(e.oldName?.words ?? [])]))]
}

// The vocabulary word the search itself would score highest, or null.
function nearestWord(word, vocabulary, extra) {
  let best = null
  let bestScore = 0
  for (const candidate of vocabulary) {
    const score = wordScore(word, candidate, extra)
    if (score > bestScore) [best, bestScore] = [candidate, score]
  }
  return best
}

// What the search understood: "arohan pvt" -> "aarohan private".
export function understoodAs(text, vocabulary) {
  const { words, suffixes } = parseName(text)
  return [...words.map((w) => nearestWord(w, vocabulary, 0) ?? nearestWord(w, vocabulary, 1) ?? w), ...suffixes].join(' ')
}

// Nearest search that does return companies, or null.
export function suggest(index, vocabulary, text) {
  const { words, suffixes } = parseName(text)
  const near = words.map((w) => nearestWord(w, vocabulary, 1)).filter(Boolean)
  // Drop words from the end until something matches.
  for (let count = near.length; count > 0; count--) {
    const candidate = [...near.slice(0, count), ...suffixes].join(' ')
    if (search(index, candidate).length) return candidate
  }
  return null
}
