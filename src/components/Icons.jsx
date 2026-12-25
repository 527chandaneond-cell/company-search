function Icon({ children, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export const SearchIcon = (p) => (<Icon {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icon>)
export const CloseIcon = (p) => (<Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>)
export const CopyIcon = (p) => (<Icon {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></Icon>)
export const CheckIcon = (p) => (<Icon {...p}><path d="m5 12 5 5 9-10" /></Icon>)
export const DownloadIcon = (p) => (<Icon {...p}><path d="M12 4v11m-5-4 5 5 5-5M5 20h14" /></Icon>)
export const CalendarIcon = (p) => (<Icon {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v4m8-4v4" /></Icon>)
export const RupeeIcon = (p) => (<Icon {...p}><path d="M7 5h11M7 10h11M7 5h3c6 0 6 9 0 9H7l8 6" /></Icon>)
export const ChevronIcon = (p) => (<Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>)
export const ResetIcon = (p) => (<Icon {...p}><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4" /></Icon>)
export const BuildingIcon = (p) => (<Icon {...p}><path d="M5 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15m0-11h3a1 1 0 0 1 1 1v10M3 20h18M8 8h4m-4 4h4m-4 4h4" /></Icon>)
export const CalculatorIcon = (p) => (<Icon {...p}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></Icon>)
export const ScalesIcon = (p) => (<Icon {...p}><path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7Z" /></Icon>)
export const UserIcon = (p) => (<Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></Icon>)
