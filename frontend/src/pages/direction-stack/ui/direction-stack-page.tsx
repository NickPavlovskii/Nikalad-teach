import { Navigate, useParams } from 'react-router-dom'
import { directionPath, isDirectionSlug } from '@/entities/direction'
import { findStack, isStackInDirection } from '@/entities/stack'
import { QuestionBank } from '@/widgets/question-bank'

export function DirectionStackPage() {
  const { direction, stack } = useParams<{ direction: string; stack: string }>()

  if (!isDirectionSlug(direction) || !stack || !isStackInDirection(direction, stack)) {
    if (isDirectionSlug(direction)) {
      return <Navigate to={directionPath(direction)} replace />
    }
    return <Navigate to="/" replace />
  }

  const stackItem = findStack(direction, stack)
  if (!stackItem) {
    return <Navigate to={directionPath(direction)} replace />
  }

  return (
    <main>
      <QuestionBank
        initialFilters={{ directionSlug: direction, stackSlug: stack }}
        lockedFields={['directionSlug', 'stackSlug']}
        title={stackItem.title}
        backHref={directionPath(direction)}
      />
    </main>
  )
}
