import type { ReactNode } from 'react'
import type { IconName } from '@/shared/ui/icons'
import { UI_BUTTON_ICON_SIZE } from './ui-button.constants'
import type { UiButtonSize } from './ui-button.types'

export function resolveButtonIconSize(size: UiButtonSize): number {
  return UI_BUTTON_ICON_SIZE[size]
}

export function resolveButtonSideContent(
  slot: ReactNode | undefined,
  iconName: IconName | undefined,
  renderIcon: (name: IconName) => ReactNode,
): ReactNode | null {
  if (slot != null) {
    return slot
  }
  if (iconName) {
    return renderIcon(iconName)
  }
  return null
}

export function resolveButtonDisabled(
  disabled: boolean | undefined,
  loading: boolean | undefined,
): boolean {
  return Boolean(disabled) || Boolean(loading)
}
