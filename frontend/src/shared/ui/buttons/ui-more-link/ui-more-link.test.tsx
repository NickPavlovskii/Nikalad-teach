import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiMoreLink } from './ui-more-link'
import { renderWithRouter } from '../../testing/render'

describe('UiMoreLink', () => {
  it('renders link with arrow icon', () => {
    const { container } = renderWithRouter(<UiMoreLink to="/#questions">Все вопросы</UiMoreLink>)
    const link = screen.getByRole('link', { name: /Все вопросы/ })
    expect(link).toHaveAttribute('href', '/#questions')
    expect(container.querySelector('.ui-icon')).toBeTruthy()
  })

  it('forwards to prop to Link', () => {
    renderWithRouter(<UiMoreLink to="/directions/frontend">Стек</UiMoreLink>)
    expect(screen.getByRole('link', { name: 'Стек' })).toHaveAttribute(
      'href',
      '/directions/frontend',
    )
  })
})
