import { cn } from '@/shared/lib/cn'
import { STROKE_SRC } from './stroke-assets'
import type { ExclamationStrokeProps } from './exclamation-stroke.types'

/**
 * Жёлтый scribble-восклицательный знак (картинка из `/images/strokes/exclamation.svg`).
 *
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <ExclamationStroke className={styles.exclamation} />
 * ```
 */
export function ExclamationStroke({ className }: ExclamationStrokeProps) {
  return (
    <img
      src={STROKE_SRC.exclamation}
      alt=""
      aria-hidden
      className={cn(className)}
      width={98}
      height={105}
    />
  )
}
