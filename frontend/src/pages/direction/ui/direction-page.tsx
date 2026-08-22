import { Navigate, useParams } from 'react-router-dom'
import {
  DIRECTIONS_TITLES,
  DirectionQuestions,
  DirectionStacks,
  hasDirectionStacks,
  isDirectionsSlug,
  stacksForSlug,
} from '@/widgets/directions'

export function DirectionPage() {
  const { slug } = useParams<{ slug: string }>()

  if (!isDirectionsSlug(slug)) {
    return <Navigate to="/" replace />
  }

  if (!hasDirectionStacks(slug)) {
    return (
      <main>
        <DirectionQuestions title={DIRECTIONS_TITLES[slug]} />
      </main>
    )
  }

  return (
    <main>
      <DirectionStacks slug={slug} cards={stacksForSlug(slug)} />
    </main>
  )
}
