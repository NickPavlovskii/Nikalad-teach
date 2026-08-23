import type { Meta, StoryObj } from '@storybook/react-vite'
import { stackIconSrc } from '@/shared/icons'
import { UiDirectionCard } from './ui-direction-card'

const meta = {
  title: 'Cards/UiDirectionCard',
  component: UiDirectionCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Карточка направления или стека. Может быть ссылкой (`to` / `href`) или кнопкой (`onClick`).',
      },
    },
  },
  args: {
    kicker: '01',
    title: 'Frontend',
    description: 'React, Vue, TypeScript и вопросы с реальных интервью.',
    tone: 'blue',
    to: '/directions/frontend',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiDirectionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const TallWithLogo: Story = {
  args: {
    size: 'tall',
    logo: stackIconSrc('react'),
    questions: '120 вопросов',
    hours: '18 ч',
    tone: 'purple',
    title: 'React',
    kicker: 'Библиотека',
  },
}

export const Yellow: Story = {
  args: { tone: 'yellow', title: 'Backend', kicker: '02' },
}
