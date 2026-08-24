import { useQuery } from '@tanstack/react-query'
import { questionApi } from '../api/question-api'
import type { QuestionFilters } from '../question.types'
import { questionKeys } from './question-keys'

export function useQuestions(filters: QuestionFilters = {}) {
  return useQuery({
    queryKey: questionKeys.list(filters),
    queryFn: () => questionApi.getList(filters),
  })
}

export function useQuestion(id: string | undefined) {
  return useQuery({
    queryKey: questionKeys.detail(id ?? ''),
    queryFn: () => questionApi.getById(id!),
    enabled: Boolean(id),
  })
}
