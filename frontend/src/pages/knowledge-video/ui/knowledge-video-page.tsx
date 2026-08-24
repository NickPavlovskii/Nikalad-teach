import { Navigate, useParams } from 'react-router-dom'
import { VideoDetail, useVideo } from '@/entities/content'
import { getQueryErrorMessage } from '@/shared/api/query-error'
import { UiErrorState } from '@/shared/ui/feedback/ui-error-state'
import { UiListSkeleton } from '@/shared/ui/feedback/ui-list-skeleton'

export function KnowledgeVideoPage() {
  const { slug } = useParams<{ slug: string }>()
  const videoQuery = useVideo(slug)

  if (videoQuery.isPending) {
    return (
      <main>
        <UiListSkeleton variant="content" rows={1} />
      </main>
    )
  }

  if (videoQuery.isError) {
    if ((videoQuery.error as { response?: { status?: number } })?.response?.status === 404) {
      return <Navigate to="/knowledge/videos" replace />
    }
    return (
      <main>
        <UiErrorState
          title="Не удалось загрузить видео"
          message={getQueryErrorMessage(videoQuery.error)}
          onRetry={() => {
            void videoQuery.refetch()
          }}
        />
      </main>
    )
  }

  if (!videoQuery.data) {
    return <Navigate to="/knowledge/videos" replace />
  }

  return (
    <main>
      <VideoDetail video={videoQuery.data} />
    </main>
  )
}
