export interface BaseContent {
  id: string
  slug: string
  title: string
  coverSrc?: string
  directionSlug?: string
  publishedAt: string
}

export interface Article extends BaseContent {
  excerpt: string
  bodyMarkdown: string
}

export interface Video extends BaseContent {
  excerpt: string
  videoUrl: string
  durationSec: number
}
