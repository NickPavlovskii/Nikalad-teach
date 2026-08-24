import { useArticles } from '@/entities/content'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiEmptyState } from '@/shared/ui/feedback/ui-empty-state'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'
import { KnowledgeArticlesSection } from '@/widgets/knowledge-articles'

export function KnowledgeArticlesPage() {
  const articlesQuery = useArticles()

  if (articlesQuery.isPending) {
    return (
      <main>
        <UiListSkeleton variant="content" rows={4} />
      </main>
    )
  }

  if (articlesQuery.isError) {
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить статьи"
          message={getQueryErrorMessage(articlesQuery.error)}
          onRetry={() => {
            void articlesQuery.refetch()
          }}
        />
      </main>
    )
  }

  if (articlesQuery.data.length === 0) {
    return (
      <main>
        <UiEmptyState
          title="Статей пока нет"
          description="Опубликованные материалы базы знаний появятся здесь."
          icon="resources"
        />
      </main>
    )
  }

  return (
    <main>
      <KnowledgeArticlesSection articles={articlesQuery.data} />
    </main>
  )
}
