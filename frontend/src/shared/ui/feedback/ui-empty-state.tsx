import { cn } from '@/shared/lib/cn'
import { UiIcon } from '@/shared/ui/icons'
import type { IconName } from '@/shared/ui/icons'
import styles from './ui-state-panel.module.scss'

interface UiEmptyStateProps {
  title: string
  description?: string
  icon?: IconName
  className?: string
  action?: React.ReactNode
}

export function UiEmptyState({
  title,
  description,
  icon = 'glass',
  className,
  action,
}: UiEmptyStateProps) {
  return (
    <div role="status" className={cn(styles.panel, styles.empty, className)}>
      <div className={cn(styles.iconWrap, styles.iconEmpty)} aria-hidden>
        <UiIcon name={icon} width={22} height={22} />
      </div>
      <div className={styles.copy}>
        <h2 className={styles.title}>{title}</h2>
        {description ? <p className={styles.message}>{description}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  )
}
