import { DIRECTION_SLUGS } from './direction.constants'
import type { DirectionSlug } from './direction.types'

export function isDirectionSlug(value: string | undefined): value is DirectionSlug {
  return DIRECTION_SLUGS.includes(value as DirectionSlug)
}

export function directionPath(slug: DirectionSlug): string {
  return `/directions/${slug}`
}
