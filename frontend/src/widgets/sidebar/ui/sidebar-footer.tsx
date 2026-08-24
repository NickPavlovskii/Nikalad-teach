import { UiIcon } from '@/shared/ui/icons'
import { SIDEBAR_TELEGRAM_LABEL, sidebarFooterLinks } from './sidebar.constants'
import styles from './sidebar.module.scss'

interface SidebarFooterProps {
  labelsVisible: boolean
  onNavigate: () => void
}

export function SidebarFooter({ labelsVisible, onNavigate }: SidebarFooterProps) {
  return (
    <div className={styles.sidebarFooter}>
      <a
        href={sidebarFooterLinks.telegram}
        className={styles.telegramBtn}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        <UiIcon name="telegram" width={18} height={18} />
        {labelsVisible ? <span>{SIDEBAR_TELEGRAM_LABEL}</span> : null}
      </a>
    </div>
  )
}
