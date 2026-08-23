import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiLoader } from './ui-loader'
import { renderWithRouter } from '../testing/render'

describe('UiLoader', () => {
  it('shows default label', () => {
    renderWithRouter(<UiLoader />)
    expect(screen.getByRole('status')).toHaveTextContent('Загрузка…')
  })

  it('shows custom label', () => {
    renderWithRouter(<UiLoader label="Загружаем…" />)
    expect(screen.getByRole('status')).toHaveTextContent('Загружаем…')
  })
})
