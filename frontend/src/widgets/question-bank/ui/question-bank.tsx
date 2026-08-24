import { useMemo } from 'react'
import { useCompanies } from '@/entities/company'
import { useQuestions, type QuestionFilters } from '@/entities/question'
import { useAppSelector } from '@/shared/lib/hooks'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'
import { QuestionFiltersWidget } from '@/widgets/question-filters'
import type { QuestionBankProps } from '@/widgets/question-filters/ui/question-filters.types'
function mergeFilters(
  storeFilters: QuestionFilters,
  initialFilters: QuestionFilters | undefined,
  lockedFields: (keyof QuestionFilters)[],
): QuestionFilters {
  const next: QuestionFilters = { ...storeFilters }

  for (const field of lockedFields) {
    const value = initialFilters?.[field]
    if (value !== undefined) {
      ;(next as Record<string, unknown>)[field] = value
    }
  }

  return next
}

export function QuestionBank({
  initialFilters,
  lockedFields = [],
  ...props
}: QuestionBankProps) {
  const storeFilters = useAppSelector((state) => state.filters.questions)
  const queryFilters = useMemo(
    () => mergeFilters(storeFilters, initialFilters, lockedFields),
    [storeFilters, initialFilters, lockedFields],
  )

  const questionsQuery = useQuestions(queryFilters)
  const companiesQuery = useCompanies()

  const companyNames = useMemo(
    () =>
      Object.fromEntries((companiesQuery.data ?? []).map((company) => [company.slug, company.name])),
    [companiesQuery.data],
  )

  if (
    questionsQuery.isPending ||
    companiesQuery.isPending ||
    questionsQuery.isError ||
    companiesQuery.isError
  ) {
    return <UiListSkeleton variant="question" rows={6} />
  }

  return (    <QuestionFiltersWidget
      allQuestions={questionsQuery.data}
      companyNames={companyNames}
      initialFilters={initialFilters}
      lockedFields={lockedFields}
      {...props}
    />
  )
}
