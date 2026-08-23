import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiDirectionCard } from './ui-direction-card'
import { renderWithRouter } from '../../testing/render'

describe('UiDirectionCard', () => {
  it('renders as router link when to is set', () => {
    renderWithRouter(
      <UiDirectionCard
        kicker="01"
        title="Frontend"
        description="React и TypeScript"
        to="/directions/frontend"
      />,
    )
    expect(screen.getByRole('link')).toHaveAttribute('href', '/directions/frontend')
    expect(screen.getByText('Frontend')).toBeInTheDocument()
  })

  it('shows stats when provided', () => {
    renderWithRouter(
      <UiDirectionCard
        kicker="01"
        title="React"
        description="Desc"
        questions="120 вопросов"
        hours="18 ч"
        href="#questions"
      />,
    )
    expect(screen.getByText('120 вопросов')).toBeInTheDocument()
    expect(screen.getByText('18 ч')).toBeInTheDocument()
  })
})
