import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UiInput } from './ui-input'
import { renderWithRouter } from '../testing/render'

describe('UiInput', () => {
  it('renders label and input', () => {
    renderWithRouter(<UiInput label="Email" name="email" placeholder="you@example.com" />)
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
  })
})
