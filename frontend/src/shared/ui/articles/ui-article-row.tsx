import { cn } from '@/shared/lib/cn'
import type { UiArticleRowProps } from './ui-article-row.types'

/**
 * Компактная строка статьи для списков (заголовок + мета справа).
 *
 * @param props.title — название
 * @param props.meta — метаданные (дата, автор, категория)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiArticleRow title="Closure в JS" meta="12 мин · Frontend" />
 * ```
 */
export function UiArticleRow({ title, meta, className }: UiArticleRowProps) {
  return (
    <div
      className={cn(
        'ui-article-row flex items-center justify-between gap-4 border-b border-slate-800 py-3 last:border-b-0',
        className,
      )}
    >
      <p className="font-medium text-slate-100">{title}</p>
      <span className="shrink-0 text-xs text-slate-500">{meta}</span>
    </div>
  )
}
