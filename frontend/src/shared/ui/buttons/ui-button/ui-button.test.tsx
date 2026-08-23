import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { UiButton } from './ui-button'
import { renderWithRouter } from '../../testing/render'

describe('UiButton', () => {
  it('renders children', () => {
    renderWithRouter(<UiButton>Сохранить</UiButton>)
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeInTheDocument()
  })

  it('calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderWithRouter(<UiButton onClick={onClick}>Клик</UiButton>)
    await user.click(screen.getByRole('button', { name: 'Клик' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders prepend and append icons by name', () => {
    const { container } = renderWithRouter(
      <UiButton prependIcon="telegram" appendIcon="chevron">
        Telegram
      </UiButton>,
    )
    expect(container.querySelectorAll('.ui-icon').length).toBeGreaterThanOrEqual(2)
  })

  it('is disabled when disabled prop is set', () => {
    renderWithRouter(<UiButton disabled>Нельзя</UiButton>)
    expect(screen.getByRole('button', { name: 'Нельзя' })).toBeDisabled()
  })

  it('renders iconOnly without text label in content', () => {
    renderWithRouter(
      <UiButton iconOnly aria-label="Закрыть">
        <span data-testid="icon-slot">×</span>
      </UiButton>,
    )
    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument()
    expect(screen.getByTestId('icon-slot')).toBeInTheDocument()
  })

  it('disables and shows spinner when loading', () => {
    const { container } = renderWithRouter(<UiButton loading>Сохранить</UiButton>)
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeDisabled()
    expect(container.querySelector('.animate-spin')).toBeTruthy()
  })
})
