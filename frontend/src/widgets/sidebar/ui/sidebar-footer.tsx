import { UiIcon } from '@/shared/ui/icons'
import { UiTooltip } from '@/shared/ui/tooltip'
import { SIDEBAR_TELEGRAM_LABEL, sidebarFooterLinks } from './sidebar.constants'
import styles from './sidebar.module.scss'

interface SidebarFooterProps {
  labelsVisible: boolean
  tooltipActive: boolean
  onNavigate: () => void
}

export function SidebarFooter({ labelsVisible, tooltipActive, onNavigate }: SidebarFooterProps) {
  return (
    <div className={styles.sidebarFooter}>
      <UiTooltip label={SIDEBAR_TELEGRAM_LABEL} active={tooltipActive}>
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
      </UiTooltip>
    </div>
  )
}
