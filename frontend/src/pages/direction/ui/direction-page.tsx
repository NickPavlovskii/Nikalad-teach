import { Navigate, useParams } from 'react-router-dom'
import { DIRECTION_TITLES, isDirectionSlug } from '@/entities/direction'
import { hasDirectionStacks, stacksByDirection } from '@/entities/stack'
import { DirectionStacks } from '@/widgets/directions'
import { QuestionBank } from '@/widgets/question-bank'

export function DirectionPage() {
  const { direction } = useParams<{ direction: string }>()

  if (!isDirectionSlug(direction)) {
    return <Navigate to="/" replace />
  }

  if (!hasDirectionStacks(direction)) {
    return (
      <main>
        <QuestionBank
          initialFilters={{ directionSlug: direction }}
          lockedFields={['directionSlug']}
          title={DIRECTION_TITLES[direction]}
          backHref="/#directions"
        />
      </main>
    )
  }

  return (
    <main>
      <DirectionStacks directionSlug={direction} stacks={stacksByDirection(direction)} />
    </main>
  )
}
