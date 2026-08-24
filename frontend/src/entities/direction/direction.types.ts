export type DirectionTone = 'blue' | 'yellow' | 'pink' | 'purple'

export type DirectionSlug = 'frontend' | 'backend' | 'analysis' | 'qa'

export interface Direction {
  slug: DirectionSlug
  kicker: string
  title: string
  description: string
  questionsLabel: string
  hoursLabel: string
  tone: DirectionTone
  logoSrc: string
}
