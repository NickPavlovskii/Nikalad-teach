import { cn } from '@/shared/lib/cn'
import { TitleStroke } from '@/shared/ui/strokes/title-stroke'
import styles from './ui-scribble-title.module.scss'
import type { UiScribbleTitleProps } from './ui-scribble-title.types'

/**
 * Заголовок с выделенным словом и жёлтым рукописным штрихом.
 *
 * @param props.before — текст до выделения
 * @param props.highlight — выделенное слово / узел (обязателен)
 * @param props.after — текст после выделения
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiScribbleTitle
 *   before="К офферу уверенно — с "
 *   highlight={<span>Niklad IT</span>}
 * />
 * ```
 */
export function UiScribbleTitle({
  before,
  highlight,
  after,
  className,
}: UiScribbleTitleProps) {
  return (
    <p className={cn('ui-scribble-title', styles.title, className)}>
      {before}
      <span className={styles.word}>
        {highlight}
        <TitleStroke className={styles.stroke} />
      </span>
      {after}
    </p>
  )
}
