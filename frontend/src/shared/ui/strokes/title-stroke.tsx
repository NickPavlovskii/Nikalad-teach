import { cn } from '@/shared/lib/cn'
import { STROKE_SRC } from './stroke-assets'
import type { TitleStrokeProps } from './title-stroke.types'

/**
 * Жёлтый scribble-штрих под выделенным словом (картинка из `shared/icons/assets/strokes`).
 *
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <TitleStroke className={styles.stroke} />
 * ```
 */
export function TitleStroke({ className }: TitleStrokeProps) {
  return (
    <img
      src={STROKE_SRC.title}
      alt=""
      aria-hidden
      className={cn('title-stroke', className)}
      width={328}
      height={128}
    />
  )
}
