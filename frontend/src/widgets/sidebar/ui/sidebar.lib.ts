import styles from './sidebar.module.scss'

export function sidebarFolderClass(expanded: boolean): string {
  return `${styles.folder} ${expanded ? styles.folderExpanded : ''}`
}

export function sidebarChevronClass(expanded: boolean): string {
  return `${styles.chevron} ${expanded ? '' : styles.chevronClosed}`
}

export function sidebarNavItemClass(
  styles: Record<string, string>,
  isActive: boolean,
): string {
  return isActive ? `${styles.item} ${styles.active}` : styles.item
}

export function sidebarCollapseIcon(open: boolean): 'collapse' | 'expand' {
  return open ? 'collapse' : 'expand'
}

export function sidebarCollapseLabel(open: boolean): string {
  return open ? 'Свернуть меню' : 'Развернуть меню'
}

export function sidebarRootClass(open: boolean, mobileOpen: boolean): string {
  const classes = [styles.sidebar, open ? styles.open : styles.collapsed]
  if (mobileOpen) classes.push(styles.mobileOpen)
  return classes.join(' ')
}

export function isSidebarRouteHref(href: string): boolean {
  return href.startsWith('/')
}
