import { useEffect, useState } from 'react'

// Counts 0, 1, 2 ... back to 0. Stays still if the user asked for less motion.
export function useRotatingIndex(length, delay = 2500) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % length), delay)
    return () => clearInterval(timer)
  }, [length, delay])

  return index
}
