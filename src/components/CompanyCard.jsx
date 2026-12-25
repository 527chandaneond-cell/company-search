import { useCopy } from '../hooks/useCopy.js'
import { companyText, companyType } from '../lib/company.js'
import { formatCapital, formatDate, formatRupees } from '../lib/format.js'
import { STATUS_STYLES } from '../lib/statusStyles.js'
import { BuildingIcon, CalendarIcon, CheckIcon, CopyIcon, RupeeIcon } from './Icons.jsx'
import StatusBadge from './StatusBadge.jsx'

function CopyCin({ value }) {
  const [status, copy] = useCopy()
  return (
    <>
      <button type="button" onClick={() => copy(value)} className="glass grid size-8 shrink-0 place-items-center text-brand" aria-label={`Copy company number ${value}`} title="Copy CIN">
        {status === 'copied' ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span role="status" className="text-xs text-sub">
        {status === 'copied' ? 'Copied' : status === 'failed' ? 'Select and copy' : ''}
      </span>
    </>
  )
}

function CopyDetails({ company }) {
  const [status, copy] = useCopy()
  return (
    <button type="button" onClick={() => copy(companyText(company))} className="gloss flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-gradient-to-b from-violet-600 to-violet-800 py-2 text-xs font-semibold text-white hover:brightness-110 active:scale-[0.98]">
      {status === 'copied' ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy details'}</span>
    </button>
  )
}

function Stat({ icon, label, value, title }) {
  return (
    <div className="flex h-full items-center gap-3 rounded-xl border border-white/80 bg-white/45 px-3 py-2.5 shadow-[inset_0_1px_0_#fff,0_1px_4px_rgb(76_29_149/0.1)]">
      <span className="hidden size-9 shrink-0 place-items-center rounded-lg bg-white/70 text-brand min-[420px]:grid">{icon}</span>
      <div>
        <dt className="text-[11px] font-medium tracking-wide text-sub uppercase">{label}</dt>
        <dd className="text-base font-semibold text-ink tabular-nums" title={title}>{value}</dd>
      </div>
    </div>
  )
}

export default function CompanyCard({ company, matchedOn, sameName, selected, compareFull, onToggleCompare }) {
  const blocked = compareFull && !selected

  return (
    // The left edge repeats the status colour, so a list can be scanned quickly.
    <li className={`glass-card rounded-2xl border-l-4 [contain-intrinsic-size:auto_240px] [content-visibility:auto] sm:grid sm:grid-cols-[minmax(0,1fr)_11rem] ${STATUS_STYLES[company.status]?.edge ?? ''} ${selected ? 'ring-2 ring-violet-500' : ''}`}>
      <div className="min-w-0 p-4 sm:p-5">
        <h2 className="text-lg font-semibold break-words text-ink">
          {company.name} <span className="font-normal text-sub">· {company.state}</span>
        </h2>

        <div className="mt-3 border-t border-slate-900/10 pt-3">
          {company.old_name && (
            <p className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-xs font-medium break-words text-violet-800">
                Formerly: {company.old_name}
              </span>
              {matchedOn === 'old_name' && <span className="text-xs font-medium text-brand">Matched on old name</span>}
            </p>
          )}
          {sameName > 1 && (
            <p className="match-note mb-2 w-fit rounded-md px-2.5 py-1 text-xs">{sameName} companies have this exact name. Check the CIN and date.</p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-sub">CIN</span>
            <code className="font-mono text-sm break-all text-ink">{company.company_number}</code>
            <CopyCin value={company.company_number} />
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
          <Stat icon={<CalendarIcon />} label="Incorporated" value={formatDate(company.incorporated)} />
          <Stat icon={<RupeeIcon />} label="Paid-up capital" value={formatCapital(company.paid_up_capital_inr)} title={formatRupees(company.paid_up_capital_inr)} />
          <div className="col-span-2 lg:col-span-1">
            <Stat icon={<BuildingIcon />} label="Company type" value={companyType(company)} />
          </div>
        </dl>
      </div>

      {/* Right rail: everything shares one width, so it lines up on every card. */}
      <div className="grid grid-cols-2 gap-2 border-t border-white/70 p-3 sm:flex sm:flex-col sm:justify-center sm:gap-3 sm:border-t-0 sm:border-l">
        <StatusBadge status={company.status} />
        <CopyDetails company={company} />
        <label className={`col-span-2 flex items-center justify-center gap-2 rounded-md border border-white/80 bg-white/45 py-2 text-xs font-semibold ${blocked ? 'cursor-not-allowed text-muted' : 'cursor-pointer text-ink'}`} title={blocked ? 'Remove one from the tray first' : undefined}>
          <input type="checkbox" className="size-4 accent-violet-600" checked={selected} disabled={blocked} onChange={() => onToggleCompare(company.company_number)} />
          Compare
        </label>
      </div>
    </li>
  )
}
