import { Link } from 'react-router-dom'
import { DIRECTION_TITLES } from '@/entities/direction'
import type { DirectionSlug } from '@/entities/direction'
import { cn } from '@/shared/lib/cn'
import { articlesListPath, formatPublishedDate } from '../content.lib'
import type { Article } from '../content.types'
import styles from './content-detail.module.scss'

interface ArticleDetailProps {
  article: Article
  className?: string
}

export function ArticleDetail({ article, className }: ArticleDetailProps) {
  const directionLabel = article.directionSlug
    ? DIRECTION_TITLES[article.directionSlug as DirectionSlug]
    : undefined

  return (
    <article className={cn(styles.detail, className)}>
      <Link to={articlesListPath()} className={styles.back}>
        ← К статьям
      </Link>
      <header className={styles.head}>
        {directionLabel ? <UiChip tone="neutral">{directionLabel}</UiChip> : null}
        <h1 className={styles.title}>{article.title}</h1>
        <p className={styles.meta}>{formatPublishedDate(article.publishedAt)}</p>
      </header>
      <div className={styles.body}>{article.bodyMarkdown}</div>
    </article>
  )
}
