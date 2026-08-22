import { cn } from '@/shared/lib/cn'
import type { UiBrandTitleProps } from './ui-brand-title.types'

/**
 * Крупный заголовок страницы в брендовом стиле.
 *
 * @param props.children — текст заголовка
 * @param props.as — HTML-тег: `'h1'` | `'h2'` (по умолчанию `'h1'`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiBrandTitle as="h1">Подготовка к собеседованию</UiBrandTitle>
 * ```
 */
export function UiBrandTitle({ children, className, as: Tag = 'h1' }: UiBrandTitleProps) {
  return (
    <Tag
      className={cn(
        'ui-brand-title text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
