import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiBrandTitle } from './ui-brand-title'

const meta = {
  title: 'Typography/UiBrandTitle',
  component: UiBrandTitle,
  parameters: {
    docs: {
      description: {
        component: 'Крупный заголовок страницы в брендовом стиле.',
      },
    },
  },
  args: {
    children: 'Подготовка к собеседованию',
    as: 'h1',
  },
} satisfies Meta<typeof UiBrandTitle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
