import type { ReactNode } from 'react'

export interface UiTooltipProps {
  label: string
  active?: boolean
  children: ReactNode
  className?: string
}

export interface UiTooltipActiveProps {
  label: string
  children: ReactNode
  className?: string
}
