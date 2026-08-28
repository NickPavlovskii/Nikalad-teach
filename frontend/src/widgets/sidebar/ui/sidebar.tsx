import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { closeMobileNav, toggleSidebar } from '@/app/store/ui-slice'
import { useAppDispatch, useAppSelector } from '@/shared/lib/hooks'
import { BRAND_LOGO_ICON_SRC } from '@/shared/config/brand-assets'
import { env } from '@/shared/config/env'
import { UiTooltip } from '@/shared/ui/tooltip'
import { SIDEBAR_DIRECTIONS, SIDEBAR_KNOWLEDGE, SIDEBAR_LEARNING } from './sidebar.constants'
import { SidebarFooter } from './sidebar-footer'
import { SidebarNavLink } from './sidebar-nav-link'
import {
  sidebarChevronClass,
  sidebarCollapseIcon,
  sidebarCollapseLabel,
  sidebarFolderClass,
  sidebarRootClass,
} from './sidebar.lib'
import styles from './sidebar.module.scss'
import type { SidebarNavGroupProps } from './sidebar.types'

function NavGroup({
  title,
  icon,
  expanded,
  sidebarOpen,
  tooltipActive,
  onToggle,
  children,
}: SidebarNavGroupProps) {
  return (
    <div className={sidebarFolderClass(expanded)}>
      <UiTooltip label={title} active={tooltipActive}>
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
      </UiTooltip>
      {expanded ? <div className={styles.sub}>{children}</div> : null}
    </div>
  )
}

export function Sidebar() {
  const open = useAppSelector((state) => state.ui.sidebarOpen)
  const mobileOpen = useAppSelector((state) => state.ui.mobileNavOpen)
  const dispatch = useAppDispatch()
  const location = useLocation()
  const [learningOpen, setLearningOpen] = useState(false)
  const [directionsOpen, setDirectionsOpen] = useState(false)
  const [knowledgeOpen, setKnowledgeOpen] = useState(false)

  const labelsVisible = open || mobileOpen
  const tooltipActive = open === false && mobileOpen === false

  const closeMobile = () => {
    if (mobileOpen) {
      dispatch(closeMobileNav())
    }
  }

  useEffect(() => {
    dispatch(closeMobileNav())
  }, [dispatch, location.pathname, location.hash])

  useEffect(() => {
    if (!mobileOpen) {
      return
    }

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
          <SidebarNavLink
            item={{ href: '/', label: 'Главная', icon: 'home' }}
            variant="item"
            sidebarOpen={labelsVisible}
            tooltipActive={tooltipActive}
            onNavigate={closeMobile}
            matchEnd
          />

          <NavGroup
            title="Направления"
            icon="pointer"
            expanded={directionsOpen}
            sidebarOpen={labelsVisible}
            tooltipActive={tooltipActive}
            onToggle={() => setDirectionsOpen((value) => !value)}
          >
            {SIDEBAR_DIRECTIONS.map((item) => (
              <SidebarNavLink
                key={item.href}
                item={item}
                variant="sub"
                sidebarOpen={labelsVisible}
                tooltipActive={tooltipActive}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>

          <NavGroup
            title="Обучение"
            icon="book"
            expanded={learningOpen}
            sidebarOpen={labelsVisible}
            tooltipActive={tooltipActive}
            onToggle={() => setLearningOpen((value) => !value)}
          >
            {SIDEBAR_LEARNING.map((item) => (
              <SidebarNavLink
                key={item.href}
                item={item}
                variant="sub"
                sidebarOpen={labelsVisible}
                tooltipActive={tooltipActive}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>

          <NavGroup
            title="База знаний"
            icon="knowledge"
            expanded={knowledgeOpen}
            sidebarOpen={labelsVisible}
            tooltipActive={tooltipActive}
            onToggle={() => setKnowledgeOpen((value) => !value)}
          >
            {SIDEBAR_KNOWLEDGE.map((item) => (
              <SidebarNavLink
                key={item.href}
                item={item}
                variant="sub"
                sidebarOpen={labelsVisible}
                tooltipActive={tooltipActive}
                onNavigate={closeMobile}
              />
            ))}
          </NavGroup>
        </nav>

        <SidebarFooter
          labelsVisible={labelsVisible}
          tooltipActive={tooltipActive}
          onNavigate={closeMobile}
        />
      </aside>
    </>
  )
}
