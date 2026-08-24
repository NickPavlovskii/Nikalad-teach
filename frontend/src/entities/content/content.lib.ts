import type { Article, Video } from './content.types'

export function articlePath(slug: string): string {
  return `/knowledge/articles/${slug}`
}

export function articlesListPath(): string {
  return '/knowledge/articles'
}

export function videoPath(slug: string): string {
  return `/knowledge/videos/${slug}`
}

export function videosListPath(): string {
  return '/knowledge/videos'
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours > 0) {
    return `${hours} ч ${minutes} мин`
  }
  return `${minutes} мин`
}

export function formatPublishedDate(isoDate: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate))
}

export function articlesByDirection(articles: Article[], directionSlug: string | undefined): Article[] {
  if (!directionSlug) {
    return articles
  }
  return articles.filter((article) => article.directionSlug === directionSlug)
}

export function videosByDirection(videos: Video[], directionSlug: string | undefined): Video[] {
  if (!directionSlug) {
    return videos
  }
  return videos.filter((video) => video.directionSlug === directionSlug)
}
