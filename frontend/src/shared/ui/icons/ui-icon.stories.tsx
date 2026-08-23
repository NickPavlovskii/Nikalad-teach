import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiIcon } from './ui-icon'
import { ICON_NAMES } from './ui-icon.constants'

const meta = {
  title: 'Icons/UiIcon',
  component: UiIcon,
  parameters: {
    docs: {
      description: {
        component:
          'Иконка из `shared/icons/assets/ui` через CSS mask. Цвет наследуется от `color` / `currentColor`.',
      },
    },
  },
  args: {
    name: 'home',
    width: 24,
    height: 24,
  },
  argTypes: {
    name: { control: 'select', options: [...ICON_NAMES] },
  },
} satisfies Meta<typeof UiIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Gallery: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, color: '#6d4aff' }}>
      {ICON_NAMES.filter((name) => name !== 'logo').map((name) => (
        <div key={name} style={{ width: 72, textAlign: 'center', fontSize: 11 }}>
          <UiIcon name={name} width={28} height={28} />
          <div>{name}</div>
        </div>
      ))}
    </div>
  ),
}
