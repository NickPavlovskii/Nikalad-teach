import type { ReactNode } from 'react'

export type UiChipTone = 'neutral' | 'brand'

export interface UiChipProps {
  children: ReactNode
  tone?: UiChipTone
  className?: string
}
