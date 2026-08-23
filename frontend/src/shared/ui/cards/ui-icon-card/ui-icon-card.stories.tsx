import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiIconCard } from './ui-icon-card'

const meta = {
  title: 'Cards/UiIconCard',
  component: UiIconCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Карточка с иконкой, заголовком и описанием для маркетинговых блоков.',
      },
    },
  },
  args: {
    icon: 'face',
    title: 'Не знаете, с чего начать',
    children: 'Соберём персональный план подготовки под ваше направление.',
    layout: 'stack',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 420, background: '#fff', padding: 24, borderRadius: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiIconCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Horizontal: Story = {
  args: { layout: 'horizontal-left', icon: 'computer' },
}
