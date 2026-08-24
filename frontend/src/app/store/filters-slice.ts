import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { QuestionFilters } from '@/entities/question'

interface FiltersState {
  questions: QuestionFilters
}

const initialState: FiltersState = {
  questions: {},
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setQuestionFilters(state, action: PayloadAction<QuestionFilters>) {
      state.questions = action.payload
    },
    patchQuestionFilters(state, action: PayloadAction<Partial<QuestionFilters>>) {
      const next = { ...state.questions, ...action.payload }
      if (
        action.payload.directionSlug !== undefined &&
        action.payload.directionSlug !== state.questions.directionSlug
      ) {
        next.stackSlug = undefined
      }
      state.questions = sanitizeFilters(next)
    },
    resetQuestionFilters(state, action: PayloadAction<QuestionFilters | undefined>) {
      state.questions = action.payload ?? {}
    },
  },
})

function sanitizeFilters(filters: QuestionFilters): QuestionFilters {
  const next: QuestionFilters = {}
  if (filters.directionSlug) next.directionSlug = filters.directionSlug
  if (filters.stackSlug) next.stackSlug = filters.stackSlug
  if (filters.difficulty) next.difficulty = filters.difficulty
  if (filters.type) next.type = filters.type
  if (filters.companySlug) next.companySlug = filters.companySlug
  if (filters.search?.trim()) next.search = filters.search.trim()
  return next
}

export const { setQuestionFilters, patchQuestionFilters, resetQuestionFilters } =
  filtersSlice.actions
export const filtersReducer = filtersSlice.reducer
