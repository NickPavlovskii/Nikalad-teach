import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { UiIcon } from '@/shared/ui/icons'
import { UiIconButton } from './ui-icon-button'
import { renderWithRouter } from '../../testing/render'

describe('UiIconButton', () => {
  it('exposes accessible label', () => {
    renderWithRouter(
      <UiIconButton label="Закрыть">
        <span>×</span>
      </UiIconButton>,
    )
    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument()
  })

  it('forwards variant and onClick to UiButton', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderWithRouter(
      <UiIconButton label="Telegram" variant="primary" onClick={onClick}>
        <UiIcon name="telegram" width={18} height={18} />
      </UiIconButton>,
    )
    await user.click(screen.getByRole('button', { name: 'Telegram' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
