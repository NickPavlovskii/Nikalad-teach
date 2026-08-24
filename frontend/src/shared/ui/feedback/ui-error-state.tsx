import { cn } from '@/shared/lib/cn'
import { UiButton } from '@/shared/ui/buttons/ui-button'
import { UiIcon } from '@/shared/ui/icons'
import styles from './ui-state-panel.module.scss'

interface UiErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
  className?: string
}

export function UiErrorState({
  title = 'Не удалось загрузить данные',
  message,
  onRetry,
  className,
}: UiErrorStateProps) {
  return (
    <div role="alert" className={cn(styles.panel, styles.error, className)}>
      <div className={cn(styles.iconWrap, styles.iconError)} aria-hidden>
        <UiIcon name="cross" width={22} height={22} />
      </div>
      <div className={styles.copy}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>
      </div>
      {onRetry ? (
        <UiButton type="button" variant="primary" size="sm" onClick={onRetry}>
          Повторить
        </UiButton>
      ) : null}
    </div>
  )
}
