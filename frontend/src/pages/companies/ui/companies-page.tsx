import { useMemo } from 'react'
import { companiesWithQuestionCounts, useCompanies } from '@/entities/company'
import { useQuestions } from '@/entities/question'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiEmptyState } from '@/shared/ui/feedback/ui-empty-state'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'
import { CompaniesSection } from '@/widgets/companies'

export function CompaniesPage() {
  const companiesQuery = useCompanies()
  const questionsQuery = useQuestions()

  const companiesWithCounts = useMemo(
    () =>
      companiesWithQuestionCounts(companiesQuery.data ?? [], questionsQuery.data ?? []),
    [companiesQuery.data, questionsQuery.data],
  )

  if (companiesQuery.isPending || questionsQuery.isPending) {
    return (
      <main>
        <UiListSkeleton variant="company" rows={4} />
      </main>
    )
  }

  if (companiesQuery.isError) {
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить компании"
          message={getQueryErrorMessage(companiesQuery.error)}
          onRetry={() => {
            void companiesQuery.refetch()
          }}
        />
      </main>
    )
  }

  if (companiesWithCounts.length === 0) {
    return (
      <main>
        <UiEmptyState
          title="Компаний пока нет"
          description="Когда в базе появятся компании, они отобразятся здесь."
          icon="cap"
        />
      </main>
    )
  }

  return (
    <main>
      <CompaniesSection companies={companiesWithCounts} />
    </main>
  )
}
