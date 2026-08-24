import { http } from '@/shared/api/http'
import type { ArticleApiDto, VideoApiDto } from '../content.api-types'
import { mapArticleFromApi, mapVideoFromApi } from '../content.mapper'
import type { Article, Video } from '../content.types'

export const contentApi = {
  async getArticles(): Promise<Article[]> {
    const { data } = await http.get<ArticleApiDto[]>('/knowledge/articles')
    return data.map(mapArticleFromApi)
  },

  async getArticle(slug: string): Promise<Article> {
    const { data } = await http.get<ArticleApiDto>(`/knowledge/articles/${slug}`)
    return mapArticleFromApi(data)
  },

  async getVideos(): Promise<Video[]> {
    const { data } = await http.get<VideoApiDto[]>('/knowledge/videos')
    return data.map(mapVideoFromApi)
  },

  async getVideo(slug: string): Promise<Video> {
    const { data } = await http.get<VideoApiDto>(`/knowledge/videos/${slug}`)
    return mapVideoFromApi(data)
  },
}
