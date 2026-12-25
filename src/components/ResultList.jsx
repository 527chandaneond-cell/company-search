import CompanyCard from './CompanyCard.jsx'

export default function ResultList({ results, nameCounts, compare, maxCompare, onToggleCompare }) {
  return (
    <ul className="space-y-3">
      {results.map(({ company, matchedOn }) => (
        <CompanyCard
          key={company.company_number}
          company={company}
          matchedOn={matchedOn}
          sameName={nameCounts[company.name]}
          selected={compare.includes(company.company_number)}
          compareFull={compare.length >= maxCompare}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </ul>
  )
}
