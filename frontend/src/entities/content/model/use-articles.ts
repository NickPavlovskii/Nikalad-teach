import { useQuery } from '@tanstack/react-query'
import { contentApi } from '../api/content-api'
import { contentKeys } from './content-keys'

export function useArticles() {
  return useQuery({
    queryKey: contentKeys.articles(),
    queryFn: () => contentApi.getArticles(),
  })
}

export function useArticle(slug: string | undefined) {
  return useQuery({
    queryKey: contentKeys.article(slug ?? ''),
    queryFn: () => contentApi.getArticle(slug!),
    enabled: Boolean(slug),
  })
}

export function useVideos() {
  return useQuery({
    queryKey: contentKeys.videos(),
    queryFn: () => contentApi.getVideos(),
  })
}

export function useVideo(slug: string | undefined) {
  return useQuery({
    queryKey: contentKeys.video(slug ?? ''),
    queryFn: () => contentApi.getVideo(slug!),
    enabled: Boolean(slug),
  })
}
