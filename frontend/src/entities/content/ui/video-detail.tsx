import { Link } from 'react-router-dom'
import { DIRECTION_TITLES } from '@/entities/direction'
import type { DirectionSlug } from '@/entities/direction'
import { cn } from '@/shared/lib/cn'
import { formatDuration, formatPublishedDate, videosListPath } from '../content.lib'
import type { Video } from '../content.types'
import styles from './content-detail.module.scss'

interface VideoDetailProps {
  video: Video
  className?: string
}

export function VideoDetail({ video, className }: VideoDetailProps) {
  const directionLabel = video.directionSlug
    ? DIRECTION_TITLES[video.directionSlug as DirectionSlug]
    : undefined

  return (
    <article className={cn(styles.detail, className)}>
      <Link to={videosListPath()} className={styles.back}>
        ← К видео
      </Link>
      <header className={styles.head}>
        {directionLabel ? <UiChip tone="brand">{directionLabel}</UiChip> : null}
        <h1 className={styles.title}>{video.title}</h1>
        <p className={styles.meta}>
          {formatDuration(video.durationSec)} · {formatPublishedDate(video.publishedAt)}
        </p>
      </header>
      <p className={styles.excerpt}>{video.excerpt}</p>
      <a href={video.videoUrl} className={styles.link} target="_blank" rel="noreferrer">
        Смотреть видео
      </a>
    </article>
  )
}
