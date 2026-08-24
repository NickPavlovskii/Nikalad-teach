import { Navigate, useParams } from 'react-router-dom'
import { ArticleDetail, useArticle } from '@/entities/content'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'

export function KnowledgeArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const articleQuery = useArticle(slug)

  if (articleQuery.isPending) {
    return (
      <main>
        <UiListSkeleton variant="content" rows={1} />
      </main>
    )
  }

  if (articleQuery.isError) {
    if ((articleQuery.error as { response?: { status?: number } })?.response?.status === 404) {
      return <Navigate to="/knowledge/articles" replace />
    }
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить статью"
          message={getQueryErrorMessage(articleQuery.error)}
          onRetry={() => {
            void articleQuery.refetch()
          }}
        />
      </main>
    )
  }

  if (!articleQuery.data) {
    return <Navigate to="/knowledge/articles" replace />
  }

  return (
    <main>
      <ArticleDetail article={articleQuery.data} />
    </main>
  )
}
