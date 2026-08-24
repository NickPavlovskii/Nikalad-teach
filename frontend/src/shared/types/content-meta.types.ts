export type ContentDifficulty = 'junior' | 'middle' | 'senior'

export interface ContentMeta {
  directionSlug: string
  stackSlug: string
  difficulty: ContentDifficulty
  companySlugs: string[]
}
