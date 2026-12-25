import { ALIASES, SUFFIXES } from './aliases.js'
import { distance, wordScore } from './fuzzy.js'
import { normalize } from './normalize.js'

// Split a name into identifying words and legal suffixes (private / limited).
export function parseName(text) {
  const words = []
  const suffixes = []
  const typed = normalize(text).split(' ').filter(Boolean)
  // A lone letter ("p ltd", or a half-typed last word) should not empty the results.
  const useful = typed.filter((w) => w.length > 1)
  for (const raw of useful.length ? useful : typed) {
    let word = ALIASES[raw] ?? raw
    // Catch misspelt suffixes such as "privte" or "limted".
    if (word.length >= 5) word = SUFFIXES.find((s) => distance(word, s) <= 1) ?? word
    // Half-typed suffix while the user is still typing: "manthan logistics priv".
    if (words.length && word.length >= 2) word = SUFFIXES.find((s) => s.startsWith(word)) ?? word
    ;(SUFFIXES.includes(word) ? suffixes : words).push(word)
  }
  return { words, suffixes }
}

// Score one query against one name. 0 means "not a match".
export function scoreName(query, name, extra = 0) {
  if (!query.words.length || !name.words.length) return 0

  // "india" is a hint, not a requirement, unless it is all the user typed.
  const required = query.words.filter((w) => w !== 'india')
  const typed = required.length ? required : query.words

  const unused = [...name.words]
  let total = 0
  let inOrder = 0
  let last = -1
  for (const word of typed) {
    let best = 0
    let at = -1
    unused.forEach((candidate, i) => {
      const score = candidate ? wordScore(word, candidate, extra) : 0
      if (score > best) [best, at] = [score, i]
    })
    if (!best) return scoreJoined(query, name)
    unused[at] = null // each real word can be used only once
    total += best
    if (at > last) inOrder++
    last = at
  }

  let score = (total / typed.length) * 80
  score += (typed.length / name.words.length) * 10 // fewer leftover words is better
  score += (inOrder / typed.length) * 4
  if (query.words.includes('india')) score += name.words.includes('india') ? 4 : -4
  else if (name.words.includes('india')) score -= 1
  score += query.suffixes.filter((s) => name.suffixes.includes(s)).length
  score -= name.suffixes.filter((s) => query.suffixes.length && !query.suffixes.includes(s)).length
  return score
}

// Handles missing spaces: "manthanlogistics".
function scoreJoined(query, name) {
  const typed = query.words.join('')
  return typed.length >= 6 && name.words.join('').startsWith(typed) ? 70 : 0
}
