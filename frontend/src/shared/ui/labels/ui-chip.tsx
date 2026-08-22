import { UiChipRoot } from './ui-chip.styles'
import type { UiChipProps } from './ui-chip.types'

/**
 * Чип / метка для тегов и статусов.
 *
 * @param props.children — текст метки
 * @param props.tone — цвет: `'neutral'` | `'brand'` (по умолчанию `'neutral'`)
 * @param props.className — дополнительные CSS-классы
 *
 * @example
 * ```tsx
 * <UiChip tone="brand">Frontend</UiChip>
 * ```
 */
export function UiChip({ children, tone = 'neutral', className }: UiChipProps) {
  return (
    <UiChipRoot $tone={tone} className={className}>
      {children}
    </UiChipRoot>
  )
}
