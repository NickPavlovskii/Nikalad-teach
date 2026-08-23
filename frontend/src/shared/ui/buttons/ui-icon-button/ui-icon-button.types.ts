import type { ReactNode } from 'react'
import type { UiButtonProps } from '../ui-button/ui-button.types'

export interface UiIconButtonProps
  extends Omit<
    UiButtonProps,
    'iconOnly' | 'appendIcon' | 'prependIcon' | 'append' | 'prepend'
  > {
  children: ReactNode
  label: string
}
