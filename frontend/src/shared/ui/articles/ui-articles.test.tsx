import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiArticleCard } from './ui-article-card'
import { UiArticleRow } from './ui-article-row'
import { renderWithRouter } from '../testing/render'

describe('UiArticleCard', () => {
  it('renders title, excerpt and tag', () => {
    renderWithRouter(
      <UiArticleCard title="План" excerpt="На 2 недели" tag="Frontend" />,
    )
    expect(screen.getByText('План')).toBeInTheDocument()
    expect(screen.getByText('На 2 недели')).toBeInTheDocument()
    expect(screen.getByText('Frontend')).toBeInTheDocument()
  })
})

describe('UiArticleRow', () => {
  it('renders title and meta', () => {
    renderWithRouter(<UiArticleRow title="Closure" meta="12 мин" />)
    expect(screen.getByText('Closure')).toBeInTheDocument()
    expect(screen.getByText('12 мин')).toBeInTheDocument()
  })
})
