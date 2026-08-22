export function menuItemClassName(
  styles: Record<string, string>,
  danger?: boolean,
): string {
  return danger ? `${styles.menuItem} ${styles.menuItemDanger}` : styles.menuItem
}
