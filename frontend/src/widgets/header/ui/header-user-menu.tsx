import { useEffect, useRef, useState } from 'react'
import { UiIcon } from '@/shared/ui/icons'
import { HEADER_MENU_ITEMS, MOCK_USER } from './header.constants'
import { menuItemClassName } from './header.lib'
import styles from './header.module.scss'
import { UserAvatar } from './user-avatar'

export function HeaderUserMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className={styles.userMenu} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.name}>{MOCK_USER.name}</span>
        <UserAvatar />
      </button>

      {open ? (
        <div className={styles.dropdown} role="menu">
          <div className={styles.dropdownHead}>
            <UserAvatar size="lg" />
            <div className={styles.dropdownMeta}>
              <p className={styles.dropdownName}>{MOCK_USER.name}</p>
              <p className={styles.dropdownEmail}>{MOCK_USER.email}</p>
            </div>
          </div>

          <div className={styles.divider} />

          <ul className={styles.menuList}>
            {HEADER_MENU_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="menuitem"
                  className={menuItemClassName(styles, item.danger)}
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.id === 'logout' && !MOCK_USER.isAnonymous ? (
                    <UiIcon name="logout" className={styles.logoutIcon} width={16} height={16} />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
