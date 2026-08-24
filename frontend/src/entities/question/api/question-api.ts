import { http } from '@/shared/api/http'
import type { PageResponse } from '@/shared/api/page-response'
import { mapQuestionFromApi, mapQuestionTypeToApi } from '../question.mapper'
import type { QuestionApiDto } from '../question.api-types'
import type { Question, QuestionFilters } from '../question.types'

function toApiParams(filters: QuestionFilters = {}) {
  return {
    direction: filters.directionSlug,
    stack: filters.stackSlug,
    difficulty: filters.difficulty,
    type: filters.type ? mapQuestionTypeToApi(filters.type) : undefined,
    company: filters.companySlug,
    search: filters.search,
    page: 0,
    size: 200,
  }
}

export const questionApi = {
  async getList(filters: QuestionFilters = {}): Promise<Question[]> {
    const { data } = await http.get<PageResponse<QuestionApiDto>>('/questions', {
      params: toApiParams(filters),
    })
    return data.content.map(mapQuestionFromApi)
  },

  async getById(id: string): Promise<Question> {
    const { data } = await http.get<QuestionApiDto>(`/questions/${id}`)
    return mapQuestionFromApi(data)
  },
}
