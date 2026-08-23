import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiIconCard } from './ui-icon-card'
import { renderWithRouter } from '../../testing/render'

describe('UiIconCard', () => {
  it('renders title and children', () => {
    renderWithRouter(
      <UiIconCard icon="face" title="Не знаете, с чего начать">
        План подготовки
      </UiIconCard>,
    )
    expect(screen.getByText('Не знаете, с чего начать')).toBeInTheDocument()
    expect(screen.getByText('План подготовки')).toBeInTheDocument()
  })
})
