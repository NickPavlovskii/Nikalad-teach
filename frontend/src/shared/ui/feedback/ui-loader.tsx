import { cn } from '@/shared/lib/cn'
import type { UiLoaderProps } from './ui-loader.types'
import styles from './ui-loader.module.scss'

/**
 * Индикатор загрузки со спиннером и текстом (для коротких inline-состояний).
 * Для списков страниц предпочитай `UiListSkeleton`.
 */
export function UiLoader({ label = 'Загрузка…', className }: UiLoaderProps) {
  return (
    <div role="status" className={cn(styles.root, className)}>
      <span className={styles.spinner} aria-hidden />
      <span className={styles.label}>{label}</span>
    </div>
  )
}
