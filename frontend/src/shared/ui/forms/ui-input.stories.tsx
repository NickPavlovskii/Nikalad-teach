import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiInput } from './ui-input'

const meta = {
  title: 'Forms/UiInput',
  component: UiInput,
  parameters: {
    docs: {
      description: {
        component: 'Поле ввода с опциональной подписью. Принимает стандартные атрибуты `<input>`.',
      },
    },
  },
  args: {
    label: 'Email',
    name: 'email',
    type: 'email',
    placeholder: 'you@example.com',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
