export type DirectionsTone = 'blue' | 'yellow' | 'pink' | 'purple'
export type DirectionsSlug = 'frontend' | 'backend' | 'analysis'

export interface DirectionsCard {
  id: string
  kicker: string
  title: string
  description: string
  questions: string
  hours: string
  tone: DirectionsTone
  logo: string
  to?: string
}
