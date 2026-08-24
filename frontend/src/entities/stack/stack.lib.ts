import { STACKS } from './stack.constants'
import type { DirectionSlug } from '@/entities/direction'
import type { Stack } from './stack.types'

const DIRECTIONS_WITHOUT_STACKS: DirectionSlug[] = ['analysis', 'qa']

export function stacksByDirection(directionSlug: DirectionSlug): Stack[] {
  return STACKS.filter((stack) => stack.directionSlug === directionSlug)
}

export function hasDirectionStacks(directionSlug: DirectionSlug): boolean {
  return !DIRECTIONS_WITHOUT_STACKS.includes(directionSlug)
}
export function isStackInDirection(directionSlug: DirectionSlug, stackSlug: string): boolean {
  return STACKS.some(
    (stack) => stack.directionSlug === directionSlug && stack.slug === stackSlug,
  )
}

export function stackPath(directionSlug: DirectionSlug, stackSlug: string): string {
  return `/directions/${directionSlug}/${stackSlug}`
}

export function findStack(
  directionSlug: DirectionSlug,
  stackSlug: string,
): Stack | undefined {
  return STACKS.find(
    (stack) => stack.directionSlug === directionSlug && stack.slug === stackSlug,
  )
}
