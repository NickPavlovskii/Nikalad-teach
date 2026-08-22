import { cn } from '@/shared/lib/cn'
import type { UiLoaderProps } from './ui-loader.types'

/**
 * Индикатор загрузки со спиннером и текстом.
 *
 * @param props.label — подпись рядом со спиннером (по умолчанию `'Загрузка…'`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiLoader label="Загружаем вопросы…" />
 * ```
 */
export function UiLoader({ label = 'Загрузка…', className }: UiLoaderProps) {
  return (
    <div
      role="status"
      className={cn('ui-loader inline-flex items-center gap-2 text-sm text-slate-400', className)}
    >
      <span className="size-4 animate-spin rounded-full border-2 border-slate-600 border-t-brand-400" />
      {label}
    </div>
  )
}
