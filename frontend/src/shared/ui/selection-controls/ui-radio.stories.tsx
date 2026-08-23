import type { Meta, StoryObj } from '@storybook/react-vite'
import { UiRadio } from './ui-radio'

const meta = {
  title: 'Forms/UiRadio',
  component: UiRadio,
  parameters: {
    docs: {
      description: {
        component: 'Радиокнопка с подписью. Группируйте через одинаковый `name`.',
      },
    },
  },
  args: {
    label: 'Frontend',
    name: 'direction',
    value: 'frontend',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <UiRadio label="Frontend" name="direction" value="frontend" defaultChecked />
      <UiRadio label="Backend" name="direction" value="backend" />
      <UiRadio label="Системный анализ" name="direction" value="analysis" />
    </div>
  ),
} satisfies Meta<typeof UiRadio>

export default meta
type Story = StoryObj<typeof meta>

export const Group: Story = {}
