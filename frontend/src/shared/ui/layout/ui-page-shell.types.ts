import type { ReactNode } from 'react'

export type UiPageShellWidth = 'md' | 'lg' | 'xl'

export interface UiPageShellProps {
  children: ReactNode
  width?: UiPageShellWidth
  className?: string
}
