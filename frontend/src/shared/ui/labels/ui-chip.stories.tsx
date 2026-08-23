import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiChip } from './ui-chip'

const meta = {
  title: 'Labels/UiChip',
  component: UiChip,
  parameters: {
    docs: {
      description: {
        component: 'Чип / метка для тегов и статусов.',
      },
    },
  },
  args: {
    children: 'Frontend',
    tone: 'brand',
  },
} satisfies Meta<typeof UiChip>

export default meta
type Story = StoryObj<typeof meta>

export const Brand: Story = {}

export const Neutral: Story = {
  args: { tone: 'neutral', children: 'Draft' },
}
