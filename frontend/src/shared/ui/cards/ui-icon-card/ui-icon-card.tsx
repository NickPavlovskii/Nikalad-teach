import { cn } from '@/shared/lib/cn'
import { UiIcon } from '@/shared/ui/icons'
import styles from './ui-icon-card.module.scss'
import type { UiIconCardProps } from './ui-icon-card.types'

/**
 * Карточка с иконкой, заголовком и описанием (маркетинговые блоки).
 *
 * @param props.icon — имя иконки из `UiIcon` (`'face'`, `'computer'`…)
 * @param props.title — заголовок
 * @param props.children — описание (текст или JSX)
 * @param props.layout — раскладка: `'stack'` | `'horizontal-left'` | `'horizontal-right'`
 * @param props.hoverScale — увеличивать иконку при hover (по умолчанию `true`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiIconCard icon="face" title="Не знаете, с чего начать">
 *   Соберём персональный план подготовки.
 * </UiIconCard>
 * ```
 */
export function UiIconCard({
  icon,
  title,
  children,
  layout = 'stack',
  hoverScale = true,
  className,
}: UiIconCardProps) {
  return (
    <div
      className={cn(
        'ui-icon-card',
        styles.card,
        styles[layout],
        hoverScale && styles.hoverScale,
        className,
      )}
    >
      <div className={styles.wrapper}>
        <UiIcon name={icon} className={styles.icon} />
      </div>
      <div>
        <p className={styles.title}>{title}</p>
        <div className={styles.description}>{children}</div>
      </div>
    </div>
  )
}
