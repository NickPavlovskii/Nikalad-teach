import { COMPANY_SLUGS } from './company.constants'
import type { Question } from '@/entities/question'
import type { Company, CompanySlug } from './company.types'

export function isCompanySlug(value: string | undefined): value is CompanySlug {
  return COMPANY_SLUGS.includes(value as CompanySlug)
}

export function findCompanyBySlug(
  slug: string,
  companies: Company[],
): Company | undefined {
  return companies.find((company) => company.slug === slug)
}

export function companyPath(slug: CompanySlug): string {
  return `/companies/${slug}`
}

export function countQuestionsForCompany(questions: Question[], slug: CompanySlug): number {
  return questions.filter((question) => question.companySlugs.includes(slug)).length
}

export function companiesWithQuestionCounts(
  companies: Company[],
  questions: Question[],
): Array<Company & { questionCount: number }> {
  return companies.map((company) => ({
    ...company,
    questionCount: countQuestionsForCompany(questions, company.slug),
  }))
}
