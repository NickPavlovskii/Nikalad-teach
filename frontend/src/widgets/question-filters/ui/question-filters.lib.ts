import { DIRECTIONS, DIRECTION_TITLES } from '@/entities/direction'
import { STACKS } from '@/entities/stack'
import {
  DIFFICULTY_LABEL,
  QUESTION_TYPE_LABEL,
  uniqueCompanySlugs,
  type Question,
  type QuestionFilters,
} from '@/entities/question'
import type { FilterSelectOption } from './question-filters.types'

export function directionFilterOptions(): FilterSelectOption[] {
  return DIRECTIONS.map((direction) => ({
    value: direction.slug,
    label: direction.title,
  }))
}

export function stackFilterOptions(
  directionSlug: string | undefined,
): FilterSelectOption[] {
  const stacks = directionSlug
    ? STACKS.filter((stack) => stack.directionSlug === directionSlug)
    : STACKS
  return stacks.map((stack) => ({
    value: stack.slug,
    label: stack.title,
  }))
}

export function difficultyFilterOptions(): FilterSelectOption[] {
  return (Object.keys(DIFFICULTY_LABEL) as Array<keyof typeof DIFFICULTY_LABEL>).map(
    (key) => ({
      value: key,
      label: DIFFICULTY_LABEL[key],
    }),
  )
}

export function typeFilterOptions(): FilterSelectOption[] {
  return (Object.keys(QUESTION_TYPE_LABEL) as Array<keyof typeof QUESTION_TYPE_LABEL>).map(
    (key) => ({
      value: key,
      label: QUESTION_TYPE_LABEL[key],
    }),
  )
}

export function companyFilterOptions(
  questions: Question[],
  companyNames: Record<string, string> = {},
): FilterSelectOption[] {
  const fromNames = Object.keys(companyNames)
  const slugs = fromNames.length > 0 ? fromNames : uniqueCompanySlugs(questions)
  return slugs.map((slug) => ({
    value: slug,
    label: companyNames[slug] ?? slug,
  }))
}

export function isFilterLocked(
  field: keyof QuestionFilters,
  lockedFields: (keyof QuestionFilters)[],
): boolean {
  return lockedFields.includes(field)
}

export function filterFieldClass(locked: boolean): string {
  return locked ? 'opacity-60 pointer-events-none' : ''
}

export function filtersTitle(
  title: string | undefined,
  filters: QuestionFilters,
  companyNames: Record<string, string> = {},
): string {
  if (title) {
    return title
  }
  if (filters.companySlug) {
    const companyName = companyNames[filters.companySlug]
    if (companyName) {
      return companyName
    }
  }
  if (filters.directionSlug && filters.stackSlug) {
    const directionTitle = DIRECTION_TITLES[filters.directionSlug as keyof typeof DIRECTION_TITLES]
    const stackTitle = STACKS.find(
      (stack) =>
        stack.slug === filters.stackSlug && stack.directionSlug === filters.directionSlug,
    )?.title
    if (directionTitle && stackTitle) {
      return `${directionTitle} · ${stackTitle}`
    }
  }
  return 'Банк вопросов и задач'
}
