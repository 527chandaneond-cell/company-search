import { allowedTypos, distance } from './fuzzy.js'
import { parseName } from './rank.js'
import { search } from './search.js'

export function buildVocabulary(index) {
  return [...new Set(index.flatMap((e) => [...e.name.words, ...(e.oldName?.words ?? [])]))]
}

function nearestWord(word, vocabulary, extra) {
  if (vocabulary.includes(word)) return word
  const completed = vocabulary.find((v) => v.startsWith(word))
  if (completed) return completed
  let best = null
  let bestTypos = allowedTypos(word) + extra + 1
  for (const candidate of vocabulary) {
    const typos = distance(word, candidate)
    if (typos < bestTypos) [best, bestTypos] = [candidate, typos]
  }
  return best
}

// What the search understood: "arohan pvt" -> "aarohan private".
export function understoodAs(text, vocabulary) {
  const { words, suffixes } = parseName(text)
  return [...words.map((w) => nearestWord(w, vocabulary, 0) ?? w), ...suffixes].join(' ')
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
