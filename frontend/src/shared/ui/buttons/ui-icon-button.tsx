import { cn } from '@/shared/lib/cn'
import type { UiIconButtonProps } from './ui-icon-button.types'

/**
 * Круглая кнопка только с иконкой (компактные действия).
 *
 * @param props.children — иконка (например `<UiIcon name="cross" />`)
 * @param props.label — текст для `aria-label` (обязателен для доступности)
 * @param props.className — дополнительные CSS-классы
 * @param props.type — HTML-тип кнопки (по умолчанию `'button'`)
 * @param props — остальные стандартные атрибуты `<button>`
 *
 * @example
 * ```tsx
 * <UiIconButton label="Закрыть" onClick={onClose}>
 *   <UiIcon name="cross" width={18} height={18} />
 * </UiIconButton>
 * ```
 */
export function UiIconButton({
  children,
  label,
  className,
  type = 'button',
  ...rest
}: UiIconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'ui-icon-button inline-flex size-10 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-brand-400 hover:text-white',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
