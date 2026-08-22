import type { UiFeatureCardStroke, UiFeatureCardTone } from '@/shared/ui/cards'

export interface HomeFeatureCard {
  id: string
  number: string
  tone: UiFeatureCardTone
  stroke: UiFeatureCardStroke
  title: string
  description: string
}
