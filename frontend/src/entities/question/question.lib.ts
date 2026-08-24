import type { Question, QuestionFilters } from './question.types'

export function matchesFilters(question: Question, filters: QuestionFilters): boolean {
  if (filters.directionSlug && question.directionSlug !== filters.directionSlug) {
    return false
  }
  if (filters.stackSlug && question.stackSlug !== filters.stackSlug) {
    return false
  }
  if (filters.difficulty && question.difficulty !== filters.difficulty) {
    return false
  }
  if (filters.type && question.type !== filters.type) {
    return false
  }
  if (filters.companySlug && !question.companySlugs.includes(filters.companySlug)) {
    return false
  }
  if (filters.search) {
    const query = filters.search.toLowerCase()
    const inText = question.text.toLowerCase().includes(query)
    const inTags = question.tags.some((tag) => tag.toLowerCase().includes(query))
    if (!inText && !inTags) {
      return false
    }
  }
  return true
}

export function filterQuestions(questions: Question[], filters: QuestionFilters): Question[] {
  return questions.filter((question) => matchesFilters(question, filters))
}

export function uniqueCompanySlugs(questions: Question[]): string[] {
  const slugs = new Set<string>()
  for (const question of questions) {
    for (const slug of question.companySlugs) {
      slugs.add(slug)
    }
  }
  return [...slugs].sort()
}
