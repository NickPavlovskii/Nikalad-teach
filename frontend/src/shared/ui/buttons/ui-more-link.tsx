import { Link } from 'react-router-dom'
import { cn } from '@/shared/lib/cn'
import type { UiMoreLinkProps } from './ui-more-link.types'

/**
 * Текстовая ссылка «ещё →» для секций и списков.
 *
 * @param props.to — путь React Router (`'/directions/frontend'`, `'/#questions'`)
 * @param props.children — текст ссылки
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiMoreLink to="/#questions">Все вопросы</UiMoreLink>
 * ```
 */
export function UiMoreLink({ to, children, className }: UiMoreLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'ui-more-link inline-flex items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300',
        className,
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  )
}
