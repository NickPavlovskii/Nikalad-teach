export const contentKeys = {
  all: ['content'] as const,
  articles: () => [...contentKeys.all, 'articles'] as const,
  article: (slug: string) => [...contentKeys.articles(), slug] as const,
  videos: () => [...contentKeys.all, 'videos'] as const,
  video: (slug: string) => [...contentKeys.videos(), slug] as const,
}
