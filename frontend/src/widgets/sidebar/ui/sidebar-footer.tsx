import { UiIcon } from '@/shared/ui/icons'
import {
  SIDEBAR_TELEGRAM_LABEL,
  sidebarFooterLinks,
  sidebarShowRegister,
} from './sidebar.constants'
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

      {sidebarShowRegister ? (
        <a href={sidebarFooterLinks.register} className={styles.registerBtn} onClick={onNavigate}>
          <UiIcon name="user" width={18} height={18} />
          {labelsVisible ? <span>Зарегистрироваться</span> : null}
        </a>
      ) : (
        <button type="button" className={styles.logoutBtn} onClick={onNavigate}>
          <UiIcon name="logout" width={18} height={18} />
          {labelsVisible ? <span>Выйти</span> : null}
        </button>
      )}
    </div>
  )
}
