import { readFileSync } from 'node:fs'
import Papa from 'papaparse'
import { describe, expect, it } from 'vitest'
import { buildIndex, queryState, search } from './search.js'
import { buildVocabulary, suggest, understoodAs } from './suggest.js'

const csv = readFileSync('public/companies.csv', 'utf8')
const companies = Papa.parse(csv, { header: true, skipEmptyLines: true }).data
const index = buildIndex(companies)
const names = (q) => search(index, q).map((r) => r.company.name)
const numbers = (q) => search(index, q).map((r) => r.company.company_number)

describe('search on the real list', () => {
  it('loads all 600 companies', () => expect(companies).toHaveLength(600))

  it('tolerates spelling mistakes and short forms', () => {
    for (const q of ['manthn logistic pvt ltd', 'MANTHAN-Logistics!!', 'manthanlogistics', 'logistics manthan']) {
      expect(names(q)[0], q).toBe('Manthan Logistics Private Limited')
    }
  })

  it('handles a half-typed name with a wrong letter', () => {
    for (const q of ['aaroj', 'aarohqn', 'arohqn', 'aaroj agro']) {
      expect(names(q)[0], q).toMatch(/^Aarohan/)
    }
  })

  it('keeps results while a name is half typed', () => {
    const full = 'manthan logistics private limited'
    for (let i = 'manthan log'.length; i <= full.length; i++) {
      expect(names(full.slice(0, i)), full.slice(0, i)).toContain('Manthan Logistics Private Limited')
    }
  })

  it('returns every twin', () => {
    const twins = names('manthan logistics private limited').filter((n) => n === 'Manthan Logistics Private Limited')
    expect(twins).toHaveLength(5)
  })

  it('finds old names and keeps the current holder first', () => {
    const results = search(index, 'harbourly electricals private limited')
    expect(results[0].matchedOn).toBe('name')
    const renamed = results.find((r) => r.company.company_number === 'U16488TG1997PTC100685')
    expect(renamed.matchedOn).toBe('old_name')
  })

  it('finds by full, partial and slightly wrong number', () => {
    const cin = 'U16488TG1997PTC100685'
    expect(numbers(cin)).toEqual([cin])
    expect(numbers('100685')).toContain(cin)
    expect(numbers('u16488 tg 1997 ptc 100685')).toEqual([cin])
    expect(numbers('U16488TG1997PTC100686')).toContain(cin)
  })

  it('does not confuse infra with india', () => {
    for (const n of names('quillon infra')) expect(n).toContain('Infra')
  })

  it('asks for at least 4 characters', () => {
    expect(queryState('')).toBe('empty')
    expect(queryState('u16')).toBe('short')
    expect(queryState('u164')).toBe('ready')
  })

  it('lists companies for a suffix-only search', () => {
    expect(search(index, 'private').length).toBeGreaterThan(400)
    expect(search(index, 'priv').length).toBe(search(index, 'private').length)
    expect(search(index, 'limited')).toHaveLength(600)
  })

  it('accepts pvt and ltd in any form', () => {
    for (const q of ['pvt', 'pvt.', 'Pvt. Ltd.', 'pvtltd', 'pvtl']) {
      expect(search(index, q).length, q).toBeGreaterThan(400)
    }
    expect(search(index, 'ltd.')).toHaveLength(600)
  })

  it('survives a 500-word search quickly', () => {
    const long = 'manthan logistics '.repeat(250)
    const start = performance.now()
    search(index, long)
    suggest(index, buildVocabulary(index), long)
    expect(performance.now() - start).toBeLessThan(1000)
  })

  it('suggests the nearest search', () => {
    const words = buildVocabulary(index)
    expect(understoodAs('arohan pvt', words)).toBe('aarohan private')
    expect(suggest(index, words, 'aarohan pharma')).toBe('aarohan')
    expect(suggest(index, words, 'qwertyuiop')).toBeNull()
  })

  it('returns nothing for empty, junk or very long input', () => {
    for (const q of ['', '   ', '!!!', 'a', 'u16', 'qwertyuiop', 'x'.repeat(5000)]) {
      expect(names(q), q.slice(0, 20)).toEqual([])
    }
  })
})
