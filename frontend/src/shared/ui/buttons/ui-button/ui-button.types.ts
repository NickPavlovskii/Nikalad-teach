import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'

export type UiButtonVariant = 'primary' | 'ghost' | 'outline'
export type UiButtonSize = 'sm' | 'md'

export interface UiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: UiButtonVariant
  size?: UiButtonSize
  children?: ReactNode
  prependIcon?: IconName
  appendIcon?: IconName
  prepend?: ReactNode
  append?: ReactNode
  iconOnly?: boolean
  loading?: boolean
  loadingText?: ReactNode
}
