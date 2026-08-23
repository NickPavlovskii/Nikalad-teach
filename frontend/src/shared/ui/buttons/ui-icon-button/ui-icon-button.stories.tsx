import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiIcon } from '@/shared/ui/icons'
import { UiIconButton } from './ui-icon-button'

const meta = {
  title: 'Buttons/UiIconButton',
  component: UiIconButton,
  parameters: {
    docs: {
      description: {
        component: 'Круглая кнопка только с иконкой. Обязателен `label` для доступности.',
      },
    },
  },
  args: {
    label: 'Закрыть',
    children: <UiIcon name="cross" width={18} height={18} />,
  },
} satisfies Meta<typeof UiIconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
