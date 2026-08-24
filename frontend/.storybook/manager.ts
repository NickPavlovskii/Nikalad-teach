import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Niklad IT UI',
    brandUrl: '/',
    // staticDirs: ../public → http://localhost:6006/storybook-brand.png
    brandImage: '/storybook-brand.png',
    brandTarget: '_self',
    colorPrimary: '#6d4aff',
    colorSecondary: '#6d4aff',
    appBg: '#f3f3f5',
    appContentBg: '#ffffff',
    appPreviewBg: '#f3f3f5',
    appBorderColor: 'rgba(27, 27, 31, 0.08)',
    appBorderRadius: 12,
    textColor: '#1b1b1f',
    textMutedColor: '#6b6b75',
    barTextColor: '#6b6b75',
    barSelectedColor: '#6d4aff',
    barHoverColor: '#5b3de8',
    barBg: '#ffffff',
    inputBg: '#ffffff',
    inputBorder: 'rgba(27, 27, 31, 0.12)',
    inputTextColor: '#1b1b1f',
    inputBorderRadius: 10,
    fontBase: '"Inter", "Segoe UI", system-ui, sans-serif',
    fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  }),
})
