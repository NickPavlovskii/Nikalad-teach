import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { resetQuestionFilters, setQuestionFilters } from '@/app/store/filters-slice'
import {
  QuestionCard,
  type Question,
  type QuestionFilters,
} from '@/entities/question'
import { useAppDispatch } from '@/shared/lib/hooks'
import { UiEmptyState } from '@/shared/ui/feedback/ui-empty-state'
import { UiInput } from '@/shared/ui/forms/ui-input'
import {
  companyFilterOptions,
  difficultyFilterOptions,
  directionFilterOptions,
  filterFieldClass,
  filtersTitle,
  isFilterLocked,
  stackFilterOptions,
  typeFilterOptions,
} from './question-filters.lib'
import styles from './question-filters.module.scss'
import type { QuestionFiltersWidgetProps } from './question-filters.types'

function toFormValues(filters: QuestionFilters = {}): QuestionFilters {
  return {
    directionSlug: filters.directionSlug ?? '',
    stackSlug: filters.stackSlug ?? '',
    difficulty: filters.difficulty,
    type: filters.type,
    companySlug: filters.companySlug ?? '',
    search: filters.search ?? '',
  }
}

function toStoreFilters(values: QuestionFilters): QuestionFilters {
  return {
    directionSlug: values.directionSlug || undefined,
    stackSlug: values.stackSlug || undefined,
    difficulty: values.difficulty || undefined,
    type: values.type || undefined,
    companySlug: values.companySlug || undefined,
    search: values.search?.trim() || undefined,
  }
}

export function QuestionFiltersWidget({
  allQuestions,
  companyNames = {},
  initialFilters,
  lockedFields = [],
  title,
  backHref,
}: QuestionFiltersWidgetProps) {
  const dispatch = useAppDispatch()
  const { control, reset, setValue } = useForm<QuestionFilters>({
    defaultValues: toFormValues(initialFilters),
    mode: 'onChange',
  })

  const values = useWatch({ control }) as QuestionFilters
  const initialKey = JSON.stringify(initialFilters ?? {})

  useEffect(() => {
    const next = toFormValues(initialFilters)
    reset(next)
    dispatch(resetQuestionFilters(toStoreFilters(next)))
  }, [dispatch, initialKey, initialFilters, reset])

  useEffect(() => {
    dispatch(setQuestionFilters(toStoreFilters(values)))
  }, [dispatch, values])

  const directionOptions = directionFilterOptions()
  const stackOptions = stackFilterOptions(values.directionSlug || undefined)
  const difficultyOptions = difficultyFilterOptions()
  const typeOptions = typeFilterOptions()
  const companyOptions = companyFilterOptions(allQuestions, companyNames)
  const heading = filtersTitle(title, toStoreFilters(values), companyNames)

  return (
    <section className={styles.section} aria-labelledby="question-filters-title">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          {backHref ? (
            <Link to={backHref} className={styles.back}>
              ← Назад
            </Link>
          ) : null}
          <h1 id="question-filters-title" className={styles.title}>
            {heading}
          </h1>
          <p className={styles.count}>{allQuestions.length} материалов</p>
        </div>
      </div>

      <form className={styles.filters} onSubmit={(event) => event.preventDefault()}>
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <UiInput
              label="Поиск"
              placeholder="Текст или тег"
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
              className={styles.search}
            />
          )}
        />

        <FilterSelect
          label="Направление"
          locked={isFilterLocked('directionSlug', lockedFields)}
          value={values.directionSlug ?? ''}
          options={directionOptions}
          onChange={(value) => {
            setValue('directionSlug', value, { shouldDirty: true })
            setValue('stackSlug', '', { shouldDirty: true })
          }}
        />

        <FilterSelect
          label="Стек"
          locked={isFilterLocked('stackSlug', lockedFields)}
          value={values.stackSlug ?? ''}
          options={stackOptions}
          onChange={(value) => setValue('stackSlug', value, { shouldDirty: true })}
        />

        <FilterSelect
          label="Сложность"
          locked={isFilterLocked('difficulty', lockedFields)}
          value={values.difficulty ?? ''}
          options={difficultyOptions}
          onChange={(value) =>
            setValue('difficulty', (value || undefined) as QuestionFilters['difficulty'], {
              shouldDirty: true,
            })
          }
        />

        <FilterSelect
          label="Тип"
          locked={isFilterLocked('type', lockedFields)}
          value={values.type ?? ''}
          options={typeOptions}
          onChange={(value) =>
            setValue('type', (value || undefined) as QuestionFilters['type'], {
              shouldDirty: true,
            })
          }
        />

        <FilterSelect
          label="Компания"
          locked={isFilterLocked('companySlug', lockedFields)}
          value={values.companySlug ?? ''}
          options={companyOptions}
          onChange={(value) => setValue('companySlug', value, { shouldDirty: true })}
        />
      </form>

      {allQuestions.length === 0 ? (
        <UiEmptyState
          title="Ничего не найдено"
          description="Сбросьте фильтры или измените поиск — в банке пока нет совпадений."
          icon="question"
        />
      ) : (
        <ul className={styles.list}>
          {allQuestions.map((question: Question) => (
            <li key={question.id}>
              <QuestionCard question={question} companyNames={companyNames} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function FilterSelect({
  label,
  value,
  options,
  locked,
  onChange,
}: {
  label: string
  value: string
  options: Array<{ value: string; label: string }>
  locked: boolean
  onChange: (value: string) => void
}) {
  return (
    <label className={`${styles.field} ${filterFieldClass(locked)}`}>
      <span className={styles.label}>{label}</span>
      <select
        className={styles.select}
        value={value}
        disabled={locked}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Все</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
