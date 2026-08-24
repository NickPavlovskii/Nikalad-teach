import { Link } from 'react-router-dom'
import { DIRECTION_TITLES } from '@/entities/direction'
import type { DirectionSlug } from '@/entities/direction'
import { cn } from '@/shared/lib/cn'
import { formatDuration, formatPublishedDate, videoPath } from '../content.lib'
import type { Video } from '../content.types'
import styles from './content-card.module.scss'

interface VideoCardProps {
  video: Video
  className?: string
}

export function VideoCard({ video, className }: VideoCardProps) {
  const directionLabel = video.directionSlug
    ? DIRECTION_TITLES[video.directionSlug as DirectionSlug]
    : undefined

  return (
    <Link to={videoPath(video.slug)} className={cn(styles.card, className)}>
      <div className={styles.meta}>
        {directionLabel ? <UiChip tone="brand">{directionLabel}</UiChip> : null}
        <span className={styles.date}>{formatDuration(video.durationSec)}</span>
      </div>
      <h3 className={styles.title}>{video.title}</h3>
      <p className={styles.excerpt}>{video.excerpt}</p>
      <span className={styles.date}>{formatPublishedDate(video.publishedAt)}</span>
    </Link>
  )
}
