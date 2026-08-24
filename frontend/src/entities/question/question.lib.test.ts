import { describe, expect, it } from 'vitest'
import { filterQuestions, matchesFilters } from './question.lib'
import { QUESTION_FIXTURES } from './question.fixtures'

describe('matchesFilters', () => {
  it('filters by stack slug', () => {
    const reactOnly = filterQuestions(QUESTION_FIXTURES, { stackSlug: 'react' })
    expect(reactOnly.length).toBeGreaterThan(0)
    expect(reactOnly.every((question) => question.stackSlug === 'react')).toBe(true)
  })

  it('filters by company slug', () => {
    const yandex = filterQuestions(QUESTION_FIXTURES, { companySlug: 'yandex' })
    expect(yandex.every((question) => question.companySlugs.includes('yandex'))).toBe(true)
  })

  it('filters by search in text and tags', () => {
    const byTag = filterQuestions(QUESTION_FIXTURES, { search: 'event-loop' })
    expect(byTag.some((question) => question.id.includes('000004'))).toBe(true)

    const byText = filterQuestions(QUESTION_FIXTURES, { search: 'useLayoutEffect' })
    expect(byText.some((question) => question.id.includes('000001'))).toBe(true)
  })

  it('returns true when filters are empty', () => {
    const question = QUESTION_FIXTURES[0]
    expect(matchesFilters(question, {})).toBe(true)
  })
})
