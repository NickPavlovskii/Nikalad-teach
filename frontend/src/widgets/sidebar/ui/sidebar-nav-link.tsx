import { Link, NavLink } from 'react-router-dom'
import { isSidebarRouteHref, sidebarNavItemClass } from './sidebar.lib'
import styles from './sidebar.module.scss'
import type { SidebarNavLinkProps } from './sidebar.types'

export function SidebarNavLink({
  item,
  sidebarOpen,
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
        <Link to={item.href} className={styles.subItem} onClick={onNavigate}>
          {content}
        </Link>
      )
    }

    return (
      <a href={item.href} className={styles.subItem} onClick={onNavigate}>
        {content}
      </a>
    )
  }

  return (
    <NavLink
      to={item.href}
      end={matchEnd}
      className={({ isActive }) => sidebarNavItemClass(isActive)}
      onClick={onNavigate}
    >
      {content}
    </NavLink>
  )
}
