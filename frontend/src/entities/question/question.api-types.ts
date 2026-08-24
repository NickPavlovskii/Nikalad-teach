export type QuestionDifficultyApi = 'junior' | 'middle' | 'senior'

export type QuestionTypeApi = 'theory' | 'practice' | 'live_coding'

export interface QuestionApiDto {
  id: string
  text: string
  answerShort?: string
  answerFull?: string
  directionSlug: string
  stackSlug: string
  difficulty: QuestionDifficultyApi
  type: QuestionTypeApi
  companySlugs: string[]
  tags: string[]
}
