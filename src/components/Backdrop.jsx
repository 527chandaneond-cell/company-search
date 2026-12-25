import { useEffect, useRef } from 'react'

// Page background: two soft glows that sway left and right as you scroll.
export default function Backdrop() {
  const layer = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    function paint() {
      frame = 0
      // A sine wave, so the glows swing back and forth and never leave the screen.
      layer.current.style.setProperty('--drift', `${Math.sin(window.scrollY / 500) * 14}vw`)
    }
    // At most one update per screen frame, however fast the scroll events arrive.
    const onScroll = () => (frame ||= requestAnimationFrame(paint))
    paint()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={layer} className="backdrop" aria-hidden="true" />
}
