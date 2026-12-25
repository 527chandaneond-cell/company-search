import { STATUS_STYLES } from '../lib/statusStyles.js'

// Fixed width, so badges line up from card to card.
export default function StatusBadge({ status }) {
  return (
    <span className={`gloss inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-gradient-to-b py-1.5 text-xs font-semibold ${STATUS_STYLES[status]?.gloss ?? 'from-slate-500 to-slate-700 text-white'}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
