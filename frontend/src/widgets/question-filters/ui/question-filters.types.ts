import type { Question, QuestionFilters } from '@/entities/question'

export interface QuestionFiltersWidgetProps {
  allQuestions: Question[]
  companyNames?: Record<string, string>
  initialFilters?: QuestionFilters
  lockedFields?: (keyof QuestionFilters)[]
  title?: string
  backHref?: string
}

export interface FilterSelectOption {
  value: string
  label: string
}

export type QuestionBankProps = Omit<QuestionFiltersWidgetProps, 'allQuestions' | 'companyNames'>
