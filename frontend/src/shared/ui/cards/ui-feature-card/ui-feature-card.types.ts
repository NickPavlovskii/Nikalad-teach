export type UiFeatureCardTone = 'blue' | 'yellow' | 'pink' | 'purple'
export type UiFeatureCardStroke = 'exclamation' | 'underscore' | 'none'

export interface UiFeatureCardProps {
  number: string
  title: string
  description?: string
  tone?: UiFeatureCardTone
  stroke?: UiFeatureCardStroke
  href?: string
  className?: string
}
