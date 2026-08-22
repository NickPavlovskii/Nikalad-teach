import { cn } from '@/shared/lib/cn'
import { UiChip } from '../labels/ui-chip'
import type { UiArticleCardProps } from './ui-article-card.types'

/**
 * Карточка превью статьи с опциональным тегом.
 *
 * @param props.title — заголовок статьи
 * @param props.excerpt — краткое описание
 * @param props.tag — необязательный тег (`UiChip`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiArticleCard
 *   title="Как готовиться к собеседованию"
 *   excerpt="План на 2 недели с разбором типовых вопросов."
 *   tag="Frontend"
 * />
 * ```
 */
export function UiArticleCard({ title, excerpt, tag, className }: UiArticleCardProps) {
  return (
    <article
      className={cn(
        'ui-article-card rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 transition-colors hover:border-brand-500/40',
        className,
      )}
    >
      {tag ? <UiChip tone="brand">{tag}</UiChip> : null}
      <h3 className="mt-3 text-lg font-semibold text-slate-50">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{excerpt}</p>
    </article>
  )
}
