import { useRotatingIndex } from '../hooks/useRotatingIndex.js'
import { BuildingIcon, CalculatorIcon, ScalesIcon, UserIcon } from './Icons.jsx'
import Rotator from './Rotator.jsx'

const AUDIENCES = [
  { name: 'CAs', Icon: CalculatorIcon, colour: 'from-emerald-400 to-emerald-700' },
  { name: 'Lawyers', Icon: ScalesIcon, colour: 'from-slate-600 to-slate-900' },
  { name: 'Directors', Icon: UserIcon, colour: 'from-orange-400 to-rose-600' },
  { name: 'Companies', Icon: BuildingIcon, colour: 'from-violet-400 to-violet-700' },
]

export default function Audience() {
  const index = useRotatingIndex(AUDIENCES.length, 2000)

  const items = AUDIENCES.map(({ name, Icon, colour }) => (
    <span key={name} className="flex items-center gap-2.5">
      <span className={`grid size-10 place-items-center rounded-xl bg-gradient-to-b text-white shadow-md ${colour}`}>
        <Icon className="size-6" />
      </span>
      {name}
    </span>
  ))

  return (
    <p className="mt-4 flex items-center justify-center gap-2.5 text-2xl font-bold tracking-tight text-ink">
      <span className="sr-only">Built for CAs, lawyers, directors and companies</span>
      <span aria-hidden="true">Built for</span>
      <Rotator items={items} index={index} />
    </p>
  )
}
