import { expect, it } from 'vitest'
import { sortResults } from './sort.js'

const list = [
  { company: { name: 'Beta', incorporated: '1999-01-01' } },
  { company: { name: 'Alpha', incorporated: '2020-05-05' } },
]
const names = (key) => sortResults(list, key).map((r) => r.company.name)

it('sorts by name and date, both ways', () => {
  expect(names('name-asc')).toEqual(['Alpha', 'Beta'])
  expect(names('name-desc')).toEqual(['Beta', 'Alpha'])
  expect(names('date-asc')).toEqual(['Beta', 'Alpha'])
  expect(names('date-desc')).toEqual(['Alpha', 'Beta'])
  expect(names('unknown')).toEqual(['Beta', 'Alpha'])
})
