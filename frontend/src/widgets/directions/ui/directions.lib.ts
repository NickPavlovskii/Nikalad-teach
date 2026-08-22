import { DIRECTIONS_SLUGS, DIRECTIONS_STACKS } from './directions.constants'
import type { DirectionsCard, DirectionsSlug } from './directions.types'

export function isDirectionsSlug(value: string | undefined): value is DirectionsSlug {
  return DIRECTIONS_SLUGS.includes(value as DirectionsSlug)
}

export function hasDirectionStacks(slug: DirectionsSlug): boolean {
  return slug !== 'analysis'
}

export function stacksForSlug(slug: DirectionsSlug): DirectionsCard[] {
  return DIRECTIONS_STACKS[slug] ?? []
}
