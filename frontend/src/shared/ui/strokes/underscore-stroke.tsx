import { cn } from '@/shared/lib/cn'
import { STROKE_SRC } from './stroke-assets'
import type { UnderscoreStrokeProps } from './underscore-stroke.types'

/**
 * Розовый scribble-подчёркивание (картинка из `/images/strokes/underscore.svg`).
 *
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UnderscoreStroke className={styles.underscore} />
 * ```
 */
export function UnderscoreStroke({ className }: UnderscoreStrokeProps) {
  return (
    <img
      src={STROKE_SRC.underscore}
      alt=""
      aria-hidden
      className={cn(className)}
      width={89}
      height={12}
    />
  )
}
