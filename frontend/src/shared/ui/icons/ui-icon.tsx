import { cn } from '@/shared/lib/cn'
import { iconSrc, isRasterIcon, resolveIconSize } from './ui-icon.lib'
import styles from './ui-icon.module.scss'
import type { UiIconProps } from './ui-icon.types'

/**
 * Иконка из `/public/images/icons/{name}.svg` (CSS mask) или PNG для логотипа.
 *
 * @param props.name — имя иконки (`'home'`, `'telegram'`, `'user'`…)
 * @param props.width — ширина (если не задано — дефолт из стилей)
 * @param props.height — высота
 * @param props.className — дополнительные CSS-классы (цвет через `currentColor` / `color`)
 * @param props.style — инлайн-стили
 *
 * @example
 * ```tsx
 * <UiIcon name="telegram" width={18} height={18} />
 * <UiIcon name="home" className="text-brand" />
 * ```
 */
export function UiIcon({
  name,
  className,
  width,
  height,
  style,
  ...props
}: UiIconProps) {
  const src = iconSrc(name)
  const hasExplicitSize = width !== undefined || height !== undefined
  const size = hasExplicitSize ? resolveIconSize(name, width, height) : null

  if (isRasterIcon(name)) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden
        className={cn(styles.icon, styles.logo, className)}
        width={hasExplicitSize ? size!.width : undefined}
        height={hasExplicitSize ? size!.height : undefined}
        style={hasExplicitSize ? { width: size!.width, height: size!.height, ...style } : style}
        {...props}
      />
    )
  }

  return (
    <span
      role="img"
      aria-hidden
      className={cn('ui-icon', styles.icon, styles.mask, className)}
      style={{
        ...(hasExplicitSize ? { width: size!.width, height: size!.height } : undefined),
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        ...style,
      }}
      {...props}
    />
  )
}
