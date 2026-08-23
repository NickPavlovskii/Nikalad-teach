import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiBrandTitle } from './ui-brand-title'
import { UiScribbleTitle } from './ui-scribble-title'
import { renderWithRouter } from '../testing/render'

describe('UiBrandTitle', () => {
  it('renders as h1 by default', () => {
    renderWithRouter(<UiBrandTitle>Заголовок</UiBrandTitle>)
    expect(screen.getByRole('heading', { level: 1, name: 'Заголовок' })).toBeInTheDocument()
  })
})

describe('UiScribbleTitle', () => {
  it('renders before and highlight', () => {
    renderWithRouter(<UiScribbleTitle before="С " highlight="Niklad" after=" IT" />)
    expect(screen.getByText(/С/)).toBeInTheDocument()
    expect(screen.getByText('Niklad')).toBeInTheDocument()
    expect(screen.getByText(/IT/)).toBeInTheDocument()
  })
})
