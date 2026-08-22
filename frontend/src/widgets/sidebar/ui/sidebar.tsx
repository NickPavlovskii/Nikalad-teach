import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { closeMobileNav, toggleSidebar } from '@/app/store/ui-slice'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks'
import { BRAND_LOGO_ICON_SRC } from '@/shared/config/brand-assets'
import { env } from '@/shared/config/env'
import {
  SIDEBAR_DIRECTIONS,
  SIDEBAR_KNOWLEDGE,
  SIDEBAR_LEARNING,
} from './sidebar.constants'
import { SidebarFooter } from './sidebar-footer'
import {
  isSidebarRouteHref,
  sidebarChevronClass,
  sidebarCollapseIcon,
  sidebarCollapseLabel,
  sidebarFolderClass,
  sidebarNavItemClass,
  sidebarRootClass,
} from './sidebar.lib'
import styles from './sidebar.module.scss'
import type { SidebarNavGroupProps, SidebarNavItem } from './sidebar.types'

function NavGroup({
  title,
  icon,
  expanded,
  sidebarOpen,
  onToggle,
  children,
}: SidebarNavGroupProps) {
  return (
    <div className={sidebarFolderClass(expanded)}>
      <button type="button" className={styles.group} onClick={onToggle}>
        <span className={styles.groupLabel}>
          <UiIcon name={icon} />
          {sidebarOpen ? <span>{title}</span> : null}
        </span>
        {sidebarOpen ? (
          <UiIcon
            name="chevron"
            width={16}
            height={16}
            className={sidebarChevronClass(expanded)}
          />
        ) : null}
      </button>
      {expanded ? <div className={styles.sub}>{children}</div> : null}
    </div>
  )
}

function SidebarSubLink({
  item,
  sidebarOpen,
  onNavigate,
}: {
  item: SidebarNavItem
  sidebarOpen: boolean
  onNavigate: () => void
}) {
  if (isSidebarRouteHref(item.href)) {
    return (
      <Link to={item.href} className={styles.subItem} onClick={onNavigate}>
        <UiIcon name={item.icon} />
        {sidebarOpen ? <span>{item.label}</span> : null}
      </Link>
    )
  }

  return (
    <a href={item.href} className={styles.subItem} onClick={onNavigate}>
      <UiIcon name={item.icon} />
      {sidebarOpen ? <span>{item.label}</span> : null}
    </a>
  )
}

export function Sidebar() {
  const open = useAppSelector((state) => state.ui.sidebarOpen)
  const mobileOpen = useAppSelector((state) => state.ui.mobileNavOpen)
  const dispatch = useAppDispatch()
  const location = useLocation()
  const [learningOpen, setLearningOpen] = useState(true)
  const [directionsOpen, setDirectionsOpen] = useState(true)
  const [knowledgeOpen, setKnowledgeOpen] = useState(true)

  const labelsVisible = open || mobileOpen

  const closeMobile = () => {
    if (mobileOpen) dispatch(closeMobileNav())
  }

  useEffect(() => {
    dispatch(closeMobileNav())
  }, [dispatch, location.pathname, location.hash])

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileOpen])

  return (
    <>
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Закрыть меню"
        data-open={mobileOpen ? 'true' : 'false'}
        onClick={() => dispatch(closeMobileNav())}
      />

      <aside className={sidebarRootClass(open, mobileOpen)} data-mobile-open={mobileOpen}>
        <div className={styles.brandRow}>
          <NavLink to="/" className={styles.brand} aria-label={env.appName} onClick={closeMobile}>
            {labelsVisible ? (
              <span className={styles.brandMark}>
                <img
                  src={BRAND_LOGO_ICON_SRC}
                  alt=""
                  className={styles.brandMarkIcon}
                />
                <span className={styles.brandCopy}>
                  <span className={styles.brandTitle}>
                    <span className={styles.brandNiklad}>NIKLAD</span>
                    <span className={styles.brandIt}> IT</span>
                  </span>
                  <span className={styles.brandTagline}>PREPARE. PRACTICE. SUCCEED.</span>
                </span>
              </span>
            ) : (
              <img src={BRAND_LOGO_ICON_SRC} alt="Niklad IT" className={styles.brandLogoIcon} />
            )}
          </NavLink>
          <button
            type="button"
            className={styles.collapse}
            onClick={() => dispatch(toggleSidebar())}
            aria-label={sidebarCollapseLabel(open)}
          >
            <UiIcon name={sidebarCollapseIcon(open)} className={styles.collapseIcon} />
          </button>
          <button
            type="button"
            className={styles.mobileClose}
            aria-label="Закрыть меню"
            onClick={() => dispatch(closeMobileNav())}
          >
            <UiIcon name="cross" width={20} height={20} />
          </button>
        </div>

        <nav className={styles.nav} aria-label="Разделы">
          <NavLink
            to="/"
            end
            className={({ isActive }) => sidebarNavItemClass(styles, isActive)}
            onClick={closeMobile}
          >
            <UiIcon name="home" />
            {labelsVisible ? <span>Главная</span> : null}
          </NavLink>

          <a href="#profile" className={styles.item} onClick={closeMobile}>
            <UiIcon name="user" />
            {labelsVisible ? <span>Мой профиль</span> : null}
          </a>

          <a href="#settings" className={styles.item} onClick={closeMobile}>
            <UiIcon name="cap" />
            {labelsVisible ? <span>Настройки</span> : null}
          </a>

          <NavGroup
            title="Направления"
            icon="pointer"
            expanded={directionsOpen}
            sidebarOpen={labelsVisible}
            onToggle={() => setDirectionsOpen((value) => !value)}
          >
            {SIDEBAR_DIRECTIONS.map((item) => (
              <SidebarSubLink
                key={item.href}
                item={item}
                sidebarOpen={labelsVisible}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>

          <NavGroup
            title="Обучение"
            icon="book"
            expanded={learningOpen}
            sidebarOpen={labelsVisible}
            onToggle={() => setLearningOpen((value) => !value)}
          >
            {SIDEBAR_LEARNING.map((item) => (
              <SidebarSubLink
                key={item.href}
                item={item}
                sidebarOpen={labelsVisible}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>

          <NavGroup
            title="База знаний"
            icon="knowledge"
            expanded={knowledgeOpen}
            sidebarOpen={labelsVisible}
            onToggle={() => setKnowledgeOpen((value) => !value)}
          >
            {SIDEBAR_KNOWLEDGE.map((item) => (
              <SidebarSubLink
                key={item.href}
                item={item}
                sidebarOpen={labelsVisible}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>

          <a href="/#stats" className={styles.item} onClick={closeMobile}>
            <UiIcon name="chart" />
            {labelsVisible ? <span>Аналитика</span> : null}
          </a>

          <NavLink
            to="/bookmarks"
            className={({ isActive }) => sidebarNavItemClass(styles, isActive)}
            onClick={closeMobile}
          >
            <UiIcon name="bookmark" />
            {labelsVisible ? <span>Закладки</span> : null}
          </NavLink>
        </nav>

        <SidebarFooter labelsVisible={labelsVisible} onNavigate={closeMobile} />
      </aside>
    </>
  )
}
