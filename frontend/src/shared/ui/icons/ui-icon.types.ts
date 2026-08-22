import type { HTMLAttributes } from 'react'
import type { IconName } from './ui-icon.constants'

export interface UiIconProps extends HTMLAttributes<HTMLElement> {
  name: IconName
  width?: number | string
  height?: number | string
}
