import type { UiFeatureCardTone } from './ui-feature-card.types'

export function isFeatureCardInverted(tone: UiFeatureCardTone): boolean {
  return tone !== 'yellow'
}
