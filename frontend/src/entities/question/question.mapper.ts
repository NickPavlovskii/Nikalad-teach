import type { QuestionApiDto, QuestionTypeApi } from './question.api-types'
import type { Question, QuestionType } from './question.types'

export function mapQuestionTypeFromApi(type: QuestionTypeApi): QuestionType {
  if (type === 'live_coding') {
    return 'live-coding'
  }
  return type
}

export function mapQuestionTypeToApi(type: QuestionType): QuestionTypeApi {
  if (type === 'live-coding') {
    return 'live_coding'
  }
  return type
}

export function mapQuestionFromApi(dto: QuestionApiDto): Question {
  return {
    id: dto.id,
    text: dto.text,
    answerShort: dto.answerShort,
    answerFull: dto.answerFull,
    directionSlug: dto.directionSlug,
    stackSlug: dto.stackSlug,
    difficulty: dto.difficulty,
    type: mapQuestionTypeFromApi(dto.type),
    companySlugs: dto.companySlugs,
    tags: dto.tags,
  }
}
