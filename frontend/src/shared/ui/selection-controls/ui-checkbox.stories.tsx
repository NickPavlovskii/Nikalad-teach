import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiCheckbox } from './ui-checkbox'

const meta = {
  title: 'Forms/UiCheckbox',
  component: UiCheckbox,
  parameters: {
    docs: {
      description: {
        component: 'Чекбокс с подписью справа.',
      },
    },
  },
  args: {
    label: 'Запомнить меня',
    name: 'remember',
  },
} satisfies Meta<typeof UiCheckbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}
