import type { ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'

export interface PainPointItem {
  icon: IconName
  title: string
  text: ReactNode
}
