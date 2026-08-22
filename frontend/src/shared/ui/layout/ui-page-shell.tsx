import { cn } from '@/shared/lib/cn'
import { UI_PAGE_SHELL_WIDTH_CLASS } from './ui-page-shell.constants'
import type { UiPageShellProps } from './ui-page-shell.types'

/**
 * Обёртка страницы с центрированием и ограничением ширины.
 *
 * @param props.children — контент страницы
 * @param props.width — макс. ширина: `'md'` | `'lg'` | `'xl'` (по умолчанию `'lg'`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiPageShell width="lg">
 *   <h1>Закладки</h1>
 * </UiPageShell>
 * ```
 */
export function UiPageShell({ children, width = 'lg', className }: UiPageShellProps) {
  return (
    <div
      className={cn(
        'ui-page-shell mx-auto w-full px-5 py-8',
        UI_PAGE_SHELL_WIDTH_CLASS[width],
        className,
      )}
    >
      {children}
    </div>
  )
}
