import type { ArticleApiDto, VideoApiDto } from './content.api-types'
import type { Article, Video } from './content.types'

export function mapArticleFromApi(dto: ArticleApiDto): Article {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    excerpt: dto.excerpt ?? '',
    coverSrc: dto.coverSrc,
    directionSlug: dto.directionSlug,
    publishedAt: dto.publishedAt,
    bodyMarkdown: dto.bodyMarkdown ?? '',
  }
}

export function mapVideoFromApi(dto: VideoApiDto): Video {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    excerpt: dto.excerpt ?? '',
    coverSrc: dto.coverSrc,
    directionSlug: dto.directionSlug,
    publishedAt: dto.publishedAt,
    videoUrl: dto.videoUrl ?? '',
    durationSec: dto.durationSec ?? 0,
  }
}
