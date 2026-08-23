import { BRAND_LOGO_ICON_SRC, uiIconSrc } from '@/shared/icons'
import type { IconName } from './ui-icon.constants'
import { ICON_IMAGE_NAMES } from './ui-icon.constants'

export function iconSrc(name: IconName): string {
  if (name === 'logo') {
    return BRAND_LOGO_ICON_SRC
  }
  return uiIconSrc(name)
}

export function isRasterIcon(name: IconName): boolean {
  return (ICON_IMAGE_NAMES as readonly string[]).includes(name)
}

export function resolveIconSize(
  name: IconName,
  width?: number | string,
  height?: number | string,
): { width: number | string; height: number | string } {
  const isLogo = name === 'logo'
  const fallback = isLogo ? 32 : 22

  return {
    width: width ?? fallback,
    height: height ?? fallback,
  }
}
