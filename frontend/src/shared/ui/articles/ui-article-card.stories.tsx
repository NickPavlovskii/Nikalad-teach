import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiArticleCard } from './ui-article-card'

const meta = {
  title: 'Articles/UiArticleCard',
  component: UiArticleCard,
  parameters: {
    docs: {
      description: {
        component: 'Карточка превью статьи с опциональным тегом.',
      },
    },
  },
  args: {
    title: 'Как готовиться к собеседованию',
    excerpt: 'План на 2 недели с разбором типовых вопросов.',
    tag: 'Frontend',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiArticleCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
