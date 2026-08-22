import type { ReactNode } from 'react'

export type UiBrandTitleTag = 'h1' | 'h2'

export interface UiBrandTitleProps {
  children: ReactNode
  className?: string
  as?: UiBrandTitleTag
}
