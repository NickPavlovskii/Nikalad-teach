import { Link, NavLink } from 'react-router-dom'
import { UiTooltip } from '@/shared/ui/tooltip'
import { isSidebarRouteHref, sidebarNavItemClass } from './sidebar.lib'
import styles from './sidebar.module.scss'
import type { SidebarNavLinkProps } from './sidebar.types'

export function SidebarNavLink({
  item,
  sidebarOpen,
  tooltipActive,
  onNavigate,
  variant,
  matchEnd = false,
}: SidebarNavLinkProps) {
  const content = (
    <>
      <UiIcon name={item.icon} />
      {sidebarOpen ? <span>{item.label}</span> : null}
    </>
  )

  if (variant === 'sub') {
    if (isSidebarRouteHref(item.href)) {
      return (
        <UiTooltip label={item.label} active={tooltipActive}>
          <Link to={item.href} className={styles.subItem} onClick={onNavigate}>
            {content}
          </Link>
        </UiTooltip>
      )
    }

    return (
      <UiTooltip label={item.label} active={tooltipActive}>
        <a href={item.href} className={styles.subItem} onClick={onNavigate}>
          {content}
        </a>
      </UiTooltip>
    )
  }

  return (
    <UiTooltip label={item.label} active={tooltipActive}>
      <NavLink
        to={item.href}
        end={matchEnd}
        className={({ isActive }) => sidebarNavItemClass(isActive)}
        onClick={onNavigate}
      >
        {content}
      </NavLink>
    </UiTooltip>
  )
}
