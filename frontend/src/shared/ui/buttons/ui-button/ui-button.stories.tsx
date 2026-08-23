import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiButton } from './ui-button'

const meta = {
  title: 'Buttons/UiButton',
  component: UiButton,
  parameters: {
    docs: {
      description: {
        component:
          'Универсальная кнопка UI-kit: variant/size, иконки, iconOnly и loading.',
      },
    },
  },
  args: {
    children: 'Сохранить',
    variant: 'primary',
    size: 'md',
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'ghost', 'outline'] },
    size: { control: 'select', options: ['sm', 'md'] },
    prependIcon: { control: 'text' },
    appendIcon: { control: 'text' },
  },
} satisfies Meta<typeof UiButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Outline: Story = {
  args: { variant: 'outline', children: 'Отмена' },
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Подробнее' },
}

export const Small: Story = {
  args: { size: 'sm', children: 'Маленькая' },
}

export const WithIcons: Story = {
  args: {
    children: 'Telegram',
    prependIcon: 'telegram',
    appendIcon: 'chevron',
  },
}

export const Disabled: Story = {
  args: { disabled: true, children: 'Недоступно' },
}

export const Loading: Story = {
  args: { loading: true, loadingText: 'Сохраняем…', children: 'Сохранить' },
}

export const IconOnly: Story = {
  args: {
    iconOnly: true,
    'aria-label': 'Закрыть',
    variant: 'outline',
    children: '×',
  },
}
