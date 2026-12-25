// Edit distance: insert, delete, replace, or swap two neighbouring letters.
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
      }
    }
  }
  return d[a.length][b.length]
}

// Short words get less freedom, so "infra" never turns into "india".
export const allowedTypos = (word) => (word.length <= 3 ? 0 : word.length <= 7 ? 1 : 2)

// How well a typed word matches a real word: 1 = exact, 0 = no match.
// "extra" allows more typos; it is used only when the normal search finds nothing.
export function wordScore(typed, word, extra = 0) {
  if (typed === word) return 1
  if (typed.length >= 2 && word.startsWith(typed)) return 0.85
  const typos = distance(typed, word)
  const allowed = allowedTypos(typed) + (typed.length >= 5 ? extra : 0)
  if (typos <= allowed) return 0.8 - typos * 0.1
  // Half typed AND one letter wrong: "aaroj" against the start of "aarohan".
  const halfTyped = typed.length >= 5 && word.length > typed.length
  return halfTyped && distance(typed, word.slice(0, typed.length)) <= 1 ? 0.6 : 0
}
