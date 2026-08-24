import { useVideos } from '@/entities/content'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiEmptyState } from '@/shared/ui/feedback/ui-empty-state'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'
import { KnowledgeVideosSection } from '@/widgets/knowledge-videos'

export function KnowledgeVideosPage() {
  const videosQuery = useVideos()

  if (videosQuery.isPending) {
    return (
      <main>
        <UiListSkeleton variant="content" rows={3} />
      </main>
    )
  }

  if (videosQuery.isError) {
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить видео"
          message={getQueryErrorMessage(videosQuery.error)}
          onRetry={() => {
            void videosQuery.refetch()
          }}
        />
      </main>
    )
  }

  if (videosQuery.data.length === 0) {
    return (
      <main>
        <UiEmptyState
          title="Видео пока нет"
          description="Опубликованные ролики базы знаний появятся здесь."
          icon="collections"
        />
      </main>
    )
  }

  return (
    <main>
      <KnowledgeVideosSection videos={videosQuery.data} />
    </main>
  )
}
