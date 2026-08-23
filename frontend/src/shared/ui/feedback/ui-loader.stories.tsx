import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiLoader } from './ui-loader'

const meta = {
  title: 'Feedback/UiLoader',
  component: UiLoader,
  parameters: {
    docs: {
      description: {
        component: 'Индикатор загрузки со спиннером и текстом.',
      },
    },
  },
  args: {
    label: 'Загружаем вопросы…',
  },
} satisfies Meta<typeof UiLoader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
