import { describe, expect, it } from 'vitest'
import { uiIconSrc } from '@/shared/icons'
import { renderWithRouter } from '../testing/render'
import { UiIcon } from './ui-icon'

describe('UiIcon', () => {
  it('renders mask icon for named svg', () => {
    const { container } = renderWithRouter(<UiIcon name="home" width={24} height={24} />)
    const icon = container.querySelector('.ui-icon')
    expect(icon).toBeTruthy()
    expect(icon).toHaveStyle({
      maskImage: `url("${uiIconSrc('home')}")`,
    })
  })
})
