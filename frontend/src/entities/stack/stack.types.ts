import type { DirectionSlug, DirectionTone } from '@/entities/direction'

export interface Stack {
  slug: string
  directionSlug: DirectionSlug
  kicker: string
  title: string
  description: string
  questionsLabel: string
  hoursLabel: string
  tone: DirectionTone
  logoSrc: string
}
