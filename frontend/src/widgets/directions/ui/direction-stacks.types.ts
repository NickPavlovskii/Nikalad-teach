import type { DirectionSlug } from '@/entities/direction'
import type { Stack } from '@/entities/stack'

export interface DirectionStacksProps {
  directionSlug: DirectionSlug
  stacks: Stack[]
}
