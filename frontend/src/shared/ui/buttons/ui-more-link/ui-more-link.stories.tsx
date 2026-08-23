import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiMoreLink } from './ui-more-link'

const meta = {
  title: 'Buttons/UiMoreLink',
  component: UiMoreLink,
  parameters: {
    docs: {
      description: {
        component: 'Текстовая ссылка «ещё →» для секций. Использует React Router `to`.',
      },
    },
  },
  args: {
    to: '/#questions',
    children: 'Все вопросы',
  },
} satisfies Meta<typeof UiMoreLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
