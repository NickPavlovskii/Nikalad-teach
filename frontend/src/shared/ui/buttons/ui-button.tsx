import { cn } from '@/shared/lib/cn'
import { UiIcon } from '@/shared/ui/icons'
import {
  UI_BUTTON_SIZE_CLASS,
  UI_BUTTON_VARIANT_CLASS,
} from './ui-button.constants'
import { resolveButtonIconSize, resolveButtonSideContent } from './ui-button.lib'
import type { UiButtonProps } from './ui-button.types'

/**
 * Базовая кнопка UI-kit с опциональными иконками слева и/или справа.
 *
 * @param props.variant — стиль: `'primary'` | `'ghost'` | `'outline'` (по умолчанию `'primary'`)
 * @param props.size — размер: `'sm'` | `'md'` (по умолчанию `'md'`)
 * @param props.children — текст или контент кнопки
 * @param props.prependIcon — имя иконки слева (`UiIcon`)
 * @param props.appendIcon — имя иконки справа (`UiIcon`)
 * @param props.prepend — кастомный контент слева (приоритетнее `prependIcon`)
 * @param props.append — кастомный контент справа (приоритетнее `appendIcon`)
 * @param props.className — дополнительные CSS-классы
 * @param props.type — HTML-тип кнопки (по умолчанию `'button'`)
 * @param props — остальные стандартные атрибуты `<button>`
 *
 * @example
 * ```tsx
 * <UiButton prependIcon="telegram" appendIcon="chevron">
 *   Telegram
 * </UiButton>
 *
 * <UiButton prepend={<UiIcon name="user" width={18} height={18} />}>
 *   Профиль
 * </UiButton>
 * ```
 */
export function UiButton({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  prependIcon,
  appendIcon,
  prepend,
  append,
  ...rest
}: UiButtonProps) {
  const iconSize = resolveButtonIconSize(size)

  const left = resolveButtonSideContent(prepend, prependIcon, (name) => (
    <UiIcon name={name} width={iconSize} height={iconSize} aria-hidden />
  ))

  const right = resolveButtonSideContent(append, appendIcon, (name) => (
    <UiIcon name={name} width={iconSize} height={iconSize} aria-hidden />
  ))

  return (
    <button
      type={type}
      className={cn(
        'ui-button inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        UI_BUTTON_VARIANT_CLASS[variant],
        UI_BUTTON_SIZE_CLASS[size],
        className,
      )}
      {...rest}
    >
      {left}
      {children}
      {right}
    </button>
  )
}
