import type { UiButtonSize, UiButtonVariant } from './ui-button.types'

export const UI_BUTTON_VARIANT_CLASS: Record<UiButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-500 shadow-sm shadow-brand-600/20',
  ghost: 'text-slate-300 hover:bg-slate-800/80 hover:text-white',
  outline:
    'border border-slate-600 text-slate-200 hover:border-brand-400 hover:text-white',
}

export const UI_BUTTON_SIZE_CLASS: Record<UiButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
}

export const UI_BUTTON_ICON_SIZE: Record<UiButtonSize, number> = {
  sm: 14,
  md: 18,
}
