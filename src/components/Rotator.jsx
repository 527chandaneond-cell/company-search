// A one-line sliding window. All items share one grid cell, so the box is always
// as wide as the longest one and nothing around it moves.
export default function Rotator({ items, index, className = '' }) {
  const previous = (index - 1 + items.length) % items.length
  const slide = 'transition-transform duration-700 ease-in-out motion-reduce:transition-none'

  return (
    <span aria-hidden="true" className={`inline-grid justify-items-start overflow-hidden py-1 text-left ${className}`}>
      {items.map((item, i) => {
        // Current item is in view, the last one leaves upwards, the rest wait below.
        const position = i === index ? `translate-y-0 ${slide}` : i === previous ? `-translate-y-[130%] ${slide}` : 'invisible translate-y-[130%]'
        return (
          <span key={i} className={`col-start-1 row-start-1 ${position}`}>
            {item}
          </span>
        )
      })}
    </span>
  )
}
