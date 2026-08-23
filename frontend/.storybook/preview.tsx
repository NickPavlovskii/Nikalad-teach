import type { Preview } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import '@/app/styles/tailwind.css'
import '@/app/styles/index.scss'
import './preview.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'surface',
      values: [
        { name: 'surface', value: '#f3f3f5' },
        { name: 'white', value: '#ffffff' },
        { name: 'dark', value: '#0a0d14' },
      ],
    },
    docs: {
      toc: true,
    },
    options: {
      storySort: {
        order: ['Introduction', 'Buttons', 'Cards', 'Forms', 'Labels', 'Feedback', 'Layout', 'Icons', 'Typography', 'Articles'],
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="niklad-story">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  tags: ['autodocs'],
}

export default preview
