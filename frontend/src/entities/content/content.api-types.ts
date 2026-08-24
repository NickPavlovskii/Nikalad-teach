export interface ArticleApiDto {
  id: string
  slug: string
  title: string
  excerpt: string
  coverSrc?: string
  directionSlug?: string
  publishedAt: string
  bodyMarkdown?: string
}

export interface VideoApiDto {
  id: string
  slug: string
  title: string
  excerpt: string
  coverSrc?: string
  directionSlug?: string
  publishedAt: string
  videoUrl?: string
  durationSec?: number
}
