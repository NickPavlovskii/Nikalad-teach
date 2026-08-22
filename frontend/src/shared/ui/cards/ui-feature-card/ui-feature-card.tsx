import { cn } from '@/shared/lib/cn'
import { ExclamationStroke } from '@/shared/ui/strokes/exclamation-stroke'
import { UnderscoreStroke } from '@/shared/ui/strokes/underscore-stroke'
import { isFeatureCardInverted } from './ui-feature-card.lib'
import styles from './ui-feature-card.module.scss'
import type { UiFeatureCardProps } from './ui-feature-card.types'

/**
 * Цветная карточка преимущества с опциональным scribble-штрихом.
 *
 * @param props.number — крупный номер / цифра (например `'01'`)
 * @param props.title — заголовок
 * @param props.description — описание под заголовком
 * @param props.tone — цвет: `'blue'` | `'yellow'` | `'pink'` | `'purple'`
 * @param props.stroke — акцент: `'exclamation'` | `'underscore'` | `'none'`
 * @param props.href — ссылка карточки (по умолчанию `'#'`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiFeatureCard
 *   number="01"
 *   title="Банк вопросов"
 *   description="По направлениям и стекам"
 *   tone="blue"
 *   stroke="exclamation"
 *   href="#features"
 * />
 * ```
 */
export function UiFeatureCard({
  number,
  title,
  description,
  tone = 'blue',
  stroke = 'none',
  href = '#',
  className,
}: UiFeatureCardProps) {
  const inverted = isFeatureCardInverted(tone)

  return (
    <a href={href} className={cn('ui-feature-card', styles.card, styles[tone], className)}>
      <div className={styles.numberWrap}>
        <span className={cn(styles.number, inverted && styles.numberWhite)}>{number}</span>
        {stroke === 'exclamation' ? (
          <ExclamationStroke className={styles.exclamation} />
        ) : null}
        {stroke === 'underscore' ? (
          <UnderscoreStroke className={styles.underscore} />
        ) : null}
      </div>
      <div>
        <p className={cn(styles.title, inverted && styles.titleInverted)}>{title}</p>
        {description ? (
          <p className={cn(styles.description, inverted && styles.titleInverted)}>
            {description}
          </p>
        ) : null}
      </div>
    </a>
  )
}
