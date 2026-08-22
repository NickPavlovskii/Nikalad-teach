import { UiIcon } from '@/shared/ui/icons'
import type { HTMLAttributes } from 'react'
import styles from './header.module.scss'

interface UserAvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'lg'
}

export function UserAvatar({ size = 'sm', className, ...props }: UserAvatarProps) {
  const rootClass =
    size === 'lg'
      ? `${styles.avatar} ${styles.avatarLg} ${className ?? ''}`
      : `${styles.avatar} ${className ?? ''}`

  return (
    <span className={rootClass.trim()} {...props}>
      <UiIcon name="user" className={styles.avatarIcon} />
    </span>
  )
}
