import type { ContentMeta } from '@/shared/types/content-meta.types'

export type QuestionDifficulty = ContentMeta['difficulty']

export type QuestionType = 'theory' | 'practice' | 'live-coding'

export interface Question extends ContentMeta {
  id: string
  text: string
  answerShort?: string
  answerFull?: string
  type: QuestionType
  tags: string[]
  bookmarked?: boolean
}

export interface QuestionFilters {
  directionSlug?: string
  stackSlug?: string
  difficulty?: QuestionDifficulty
  type?: QuestionType
  companySlug?: string
  search?: string
}
