import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiChip } from './ui-chip'
import { renderWithRouter } from '../testing/render'

describe('UiChip', () => {
  it('renders children', () => {
    renderWithRouter(<UiChip tone="brand">Frontend</UiChip>)
    expect(screen.getByText('Frontend')).toBeInTheDocument()
  })
})
