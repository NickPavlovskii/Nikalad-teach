export type UiDirectionCardTone = 'blue' | 'yellow' | 'pink' | 'purple'
export type UiDirectionCardSize = 'default' | 'tall'

export interface UiDirectionCardProps {
  kicker: string
  title: string
  description: string
  questions?: string
  hours?: string
  tone?: UiDirectionCardTone
  size?: UiDirectionCardSize
  logo?: string
  href?: string
  to?: string
  onClick?: () => void
  className?: string
}

export interface DirectionCardBodyProps {
  kicker: string
  title: string
  description: string
  questions?: string
  hours?: string
  logo?: string
  inverted: boolean
}
