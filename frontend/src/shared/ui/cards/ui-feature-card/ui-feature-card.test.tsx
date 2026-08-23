import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiFeatureCard } from './ui-feature-card'
import { renderWithRouter } from '../../testing/render'

describe('UiFeatureCard', () => {
  it('renders number, title and description', () => {
    renderWithRouter(
      <UiFeatureCard
        number="01"
        title="Банк вопросов"
        description="По стекам"
        href="#features"
      />,
    )
    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('Банк вопросов')).toBeInTheDocument()
    expect(screen.getByText('По стекам')).toBeInTheDocument()
  })
})
