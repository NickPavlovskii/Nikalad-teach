import { describe, expect, it } from 'vitest'
import { QUESTION_FIXTURES } from '@/entities/question/question.fixtures'
import { COMPANY_FIXTURES } from './company.fixtures'
import {
  companyPath,
  countQuestionsForCompany,
  findCompanyBySlug,
  isCompanySlug,
} from './company.lib'

describe('company.lib', () => {
  it('resolves company path', () => {
    expect(companyPath('yandex')).toBe('/companies/yandex')
  })

  it('validates company slug', () => {
    expect(isCompanySlug('yandex')).toBe(true)
    expect(isCompanySlug('unknown')).toBe(false)
  })

  it('finds company by slug', () => {
    expect(findCompanyBySlug('vk', COMPANY_FIXTURES)?.name).toBe('VK')
  })

  it('counts questions for company', () => {
    expect(countQuestionsForCompany(QUESTION_FIXTURES, 'yandex')).toBeGreaterThan(0)
  })
})
