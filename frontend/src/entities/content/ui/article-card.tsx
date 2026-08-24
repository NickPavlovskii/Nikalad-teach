import { Link } from 'react-router-dom'
import { DIRECTION_TITLES } from '@/entities/direction'
import type { DirectionSlug } from '@/entities/direction'
import { cn } from '@/shared/lib/cn'
import { articlePath, formatPublishedDate } from '../content.lib'
import type { Article } from '../content.types'
import styles from './content-card.module.scss'

interface ArticleCardProps {
  article: Article
  className?: string
}

export function ArticleCard({ article, className }: ArticleCardProps) {
  const directionLabel = article.directionSlug
    ? DIRECTION_TITLES[article.directionSlug as DirectionSlug]
    : undefined

  return (
    <Link to={articlePath(article.slug)} className={cn(styles.card, className)}>
      <div className={styles.meta}>
        {directionLabel ? <UiChip tone="neutral">{directionLabel}</UiChip> : null}
        <span className={styles.date}>{formatPublishedDate(article.publishedAt)}</span>
      </div>
      <h3 className={styles.title}>{article.title}</h3>
      <p className={styles.excerpt}>{article.excerpt}</p>
    </Link>
  )
}
