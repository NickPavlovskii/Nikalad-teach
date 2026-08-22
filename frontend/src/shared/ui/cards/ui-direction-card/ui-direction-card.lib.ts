import { cn } from '@/shared/lib/cn'
import type {
  UiDirectionCardSize,
  UiDirectionCardTone,
} from './ui-direction-card.types'
import styles from './ui-direction-card.module.scss'

export function isDirectionCardInverted(tone: UiDirectionCardTone): boolean {
  return tone !== 'yellow'
}

export function resolveDirectionCardHref(href?: string): string {
  return href ?? '#questions'
}

export function resolveDirectionCardClassName(
  tone: UiDirectionCardTone,
  size: UiDirectionCardSize,
  className?: string,
): string {
  return cn(
    'ui-direction-card',
    styles.card,
    styles[tone],
    size === 'tall' && styles.tall,
    className,
  )
}
