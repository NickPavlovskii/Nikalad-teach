import type { StorybookConfig } from '@storybook/react-vite'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import type { PluginOption } from 'vite'
import { mergeConfig } from 'vite'

function withoutPwa(plugins: PluginOption[] = []): PluginOption[] {
  return plugins.flat().filter((plugin) => {
    if (!plugin || typeof plugin !== 'object' || !('name' in plugin)) return true
    return !String(plugin.name).toLowerCase().includes('pwa')
  })
}

const config: StorybookConfig = {
  stories: ['../src/shared/ui/**/*.mdx', '../src/shared/ui/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  staticDirs: [
    '../public',
    { from: '../src/shared/icons/assets/brand', to: '/brand' },
  ],
  async viteFinal(config) {
    return mergeConfig(
      {
        ...config,
        plugins: withoutPwa(config.plugins as PluginOption[] | undefined),
      },
      {
        plugins: [tailwindcss()],
        resolve: {
          alias: {
            '@': fileURLToPath(new URL('../src', import.meta.url)),
          },
        },
      },
    )
  },
}

export default config
