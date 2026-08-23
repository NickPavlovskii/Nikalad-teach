import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiRadio } from './ui-radio'
import { renderWithRouter } from '../testing/render'

describe('UiRadio', () => {
  it('renders labeled radio', () => {
    renderWithRouter(<UiRadio label="Frontend" name="direction" value="frontend" />)
    expect(screen.getByRole('radio', { name: 'Frontend' })).toHaveAttribute('value', 'frontend')
  })
})
