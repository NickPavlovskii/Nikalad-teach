import { Link } from 'react-router-dom'
import { cn } from '../../../lib/cn'
import { UiIcon } from '@/shared/ui/icons'
import { UI_BUTTON_ICON_SIZE, uiButtonVariants } from '../ui-button/ui-button.constants'
import type { UiMoreLinkProps } from './ui-more-link.types'

/**
 * Текстовая ссылка «ещё →» для секций и списков.
 * Стили кнопки через `uiButtonVariants`, рендер — нативный `Link`.
 *
 * @example
 * ```tsx
 * <UiMoreLink to="/#questions">Все вопросы</UiMoreLink>
 * <UiMoreLink to="/directions/frontend" icon="chevron">Смотреть стек</UiMoreLink>
 * ```
 */
export function UiMoreLink({
  to,
  children,
  variant = 'ghost',
  icon = 'arrow-right',
  className,
  ...rest
}: UiMoreLinkProps) {
  const iconSize = UI_BUTTON_ICON_SIZE.sm

  return (
    <Link
      to={to}
      className={cn(
        uiButtonVariants({ variant, size: 'sm' }),
        'h-auto px-0 text-brand-500 hover:bg-transparent hover:text-brand-600',
        className,
      )}
      {...rest}
    >
      {children}
      <UiIcon name={icon} width={iconSize} height={iconSize} aria-hidden />
    </Link>
  )
}
