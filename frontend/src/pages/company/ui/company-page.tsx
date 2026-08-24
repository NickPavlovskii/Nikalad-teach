import { Navigate, useParams } from 'react-router-dom'
import { isCompanySlug, useCompany } from '@/entities/company'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'
import { QuestionBank } from '@/widgets/question-bank'
import styles from './company-page.module.scss'

export function CompanyPage() {
  const { slug } = useParams<{ slug: string }>()
  const companyQuery = useCompany(isCompanySlug(slug) ? slug : undefined)

  if (!isCompanySlug(slug)) {
    return <Navigate to="/companies" replace />
  }

  if (companyQuery.isPending) {
    return (
      <main>
        <div className={styles.status}>
          <UiListSkeleton variant="question" rows={4} />
        </div>
      </main>
    )
  }

  if (companyQuery.isError) {
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить компанию"
          message={getQueryErrorMessage(companyQuery.error, 'Компания не найдена или backend недоступен.')}
          onRetry={() => {
            void companyQuery.refetch()
          }}
        />
      </main>
    )
  }

  const company = companyQuery.data
  if (!company) {
    return <Navigate to="/companies" replace />
  }

  return (
    <main>
      {company.interviewNote ? (
        <section className={styles.note} aria-label="Формат собеседования">
          <p className={styles.noteText}>{company.interviewNote}</p>
        </section>
      ) : null}
      <QuestionBank
        initialFilters={{ companySlug: slug }}
        lockedFields={['companySlug']}
        title={company.name}
        backHref="/companies"
      />
    </main>
  )
}
