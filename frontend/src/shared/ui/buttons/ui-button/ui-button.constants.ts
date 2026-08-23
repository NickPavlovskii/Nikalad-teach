import { cn } from '@/shared/lib/cn'
import type { UiButtonSize, UiButtonVariant } from './ui-button.types'

export const UI_BUTTON_BASE_CLASS =
  'ui-button inline-flex items-center justify-center rounded-xl font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50'

export const UI_BUTTON_VARIANT_CLASS: Record<UiButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-500 shadow-sm shadow-brand-600/20',
  ghost:
    'bg-transparent text-black/70 hover:bg-black/5 hover:text-black',
  outline:
    'border border-black/12 bg-white text-black hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50',
}

export const UI_BUTTON_SIZE_CLASS: Record<UiButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
}

export const UI_BUTTON_ICON_ONLY_CLASS: Record<UiButtonSize, string> = {
  sm: 'h-8 w-8 p-0 aspect-square gap-0',
  md: 'h-10 w-10 p-0 aspect-square gap-0',
}

export const UI_BUTTON_ICON_SIZE: Record<UiButtonSize, number> = {
  sm: 12,
  md: 16,
}

export function uiButtonVariants({
  variant = 'primary',
  size = 'md',
  iconOnly = false,
}: {
  variant?: UiButtonVariant
  size?: UiButtonSize
  iconOnly?: boolean
}) {
  return cn(
    UI_BUTTON_BASE_CLASS,
    UI_BUTTON_VARIANT_CLASS[variant],
    iconOnly ? UI_BUTTON_ICON_ONLY_CLASS[size] : UI_BUTTON_SIZE_CLASS[size],
  )
}
