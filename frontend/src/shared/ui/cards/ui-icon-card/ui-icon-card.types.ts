import type { ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'

export type UiIconCardLayout = 'stack' | 'horizontal-left' | 'horizontal-right'

export interface UiIconCardProps {
  icon: IconName
  title: string
  children: ReactNode
  layout?: UiIconCardLayout
  hoverScale?: boolean
  className?: string
}
