import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiPageShell } from './ui-page-shell'
import { renderWithRouter } from '../testing/render'

describe('UiPageShell', () => {
  it('renders children', () => {
    renderWithRouter(
      <UiPageShell>
        <h1>Закладки</h1>
      </UiPageShell>,
    )
    expect(screen.getByRole('heading', { name: 'Закладки' })).toBeInTheDocument()
  })
})
