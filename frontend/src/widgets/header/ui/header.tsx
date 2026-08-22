import { Link } from 'react-router-dom'
import { toggleMobileNav } from '@/app/store/ui-slice'
import { BRAND_LOGO_ICON_SRC } from '@/shared/config/brand-assets'
import { env } from '@/shared/config/env'
import { useAppDispatch } from '@/shared/lib/hooks'
import { HeaderUserMenu } from './header-user-menu'
import styles from './header.module.scss'

export function Header() {
  const dispatch = useAppDispatch()

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.mobileBrand} aria-label={env.appName}>
        <img
          src={BRAND_LOGO_ICON_SRC}
          alt="Niklad IT"
          className={styles.mobileBrandIcon}
        />
      </Link>

      <div className={styles.spacer} />

      <button
        type="button"
        className={styles.menuButton}
        aria-label="Открыть меню"
        onClick={() => dispatch(toggleMobileNav())}
      >
        <span className={styles.menuBar} />
        <span className={styles.menuBar} />
        <span className={styles.menuBar} />
      </button>

      <div className={styles.desktopUser}>
        <HeaderUserMenu />
      </div>
    </header>
  )
}
