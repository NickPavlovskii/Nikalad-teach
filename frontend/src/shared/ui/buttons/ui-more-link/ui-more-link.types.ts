import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { IconName } from '@/shared/ui/icons'
import type { UiButtonVariant } from '../ui-button/ui-button.types'

export interface UiMoreLinkProps extends Omit<ComponentPropsWithoutRef<typeof Link>, 'children'> {
  to: string
  children: ReactNode
  variant?: UiButtonVariant
  icon?: IconName
}
