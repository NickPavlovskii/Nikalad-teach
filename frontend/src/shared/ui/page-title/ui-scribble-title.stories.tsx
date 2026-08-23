import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiScribbleTitle } from './ui-scribble-title'

const meta = {
  title: 'Typography/UiScribbleTitle',
  component: UiScribbleTitle,
  parameters: {
    docs: {
      description: {
        component: 'Заголовок с выделенным словом и жёлтым рукописным штрихом.',
      },
    },
  },
  args: {
    before: 'К офферу уверенно — с ',
    highlight: (
      <span>
        <span style={{ color: '#1b1b1f' }}>Niklad</span>
        <span style={{ color: '#00a8ff' }}> IT</span>
      </span>
    ),
  },
} satisfies Meta<typeof UiScribbleTitle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
