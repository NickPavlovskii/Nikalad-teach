import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiFeatureCard } from './ui-feature-card'

const meta = {
  title: 'Cards/UiFeatureCard',
  component: UiFeatureCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Цветная карточка преимущества с опциональным scribble-штрихом.',
      },
    },
  },
  args: {
    number: '01',
    title: 'Банк вопросов',
    description: 'По направлениям и стекам',
    tone: 'blue',
    stroke: 'exclamation',
    href: '#features',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiFeatureCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Underscore: Story = {
  args: { tone: 'pink', stroke: 'underscore', number: '02', title: 'Практика' },
}

export const Plain: Story = {
  args: { tone: 'yellow', stroke: 'none', number: '03', title: 'План' },
}
