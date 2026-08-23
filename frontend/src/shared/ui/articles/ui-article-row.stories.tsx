import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiArticleRow } from './ui-article-row'

const meta = {
  title: 'Articles/UiArticleRow',
  component: UiArticleRow,
  parameters: {
    docs: {
      description: {
        component: 'Компактная строка статьи для списков.',
      },
    },
  },
  args: {
    title: 'Closure в JS',
    meta: '12 мин · Frontend',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 480, background: '#0f172a', padding: 16, borderRadius: 12 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiArticleRow>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
