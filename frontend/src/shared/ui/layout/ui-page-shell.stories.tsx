import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiPageShell } from './ui-page-shell'

const meta = {
  title: 'Layout/UiPageShell',
  component: UiPageShell,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Обёртка страницы с центрированием и ограничением ширины.',
      },
    },
  },
  args: {
    width: 'lg',
    children: (
      <div>
        <h1 style={{ marginTop: 0 }}>Закладки</h1>
        <p>Контент страницы внутри оболочки.</p>
      </div>
    ),
  },
} satisfies Meta<typeof UiPageShell>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
