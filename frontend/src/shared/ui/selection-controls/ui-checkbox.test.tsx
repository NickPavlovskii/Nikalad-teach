import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { UiCheckbox } from './ui-checkbox'
import { renderWithRouter } from '../testing/render'

describe('UiCheckbox', () => {
  it('toggles checked state', async () => {
    const user = userEvent.setup()
    renderWithRouter(<UiCheckbox label="Запомнить" name="remember" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Запомнить' })
    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })
})
