import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'

export type UiButtonVariant = 'primary' | 'ghost' | 'outline'
export type UiButtonSize = 'sm' | 'md'

export interface UiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: UiButtonVariant
  size?: UiButtonSize
  children: ReactNode
  /** Иконка слева от текста (`UiIcon` name). */
  prependIcon?: IconName
  /** Иконка справа от текста (`UiIcon` name). */
  appendIcon?: IconName
  /** Кастомный контент слева (имеет приоритет над `prependIcon`). */
  prepend?: ReactNode
  /** Кастомный контент справа (имеет приоритет над `appendIcon`). */
  append?: ReactNode
}
