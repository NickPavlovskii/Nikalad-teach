export const uiKitRegistry = [
  { tag: 'ui-article-card', exportName: 'UiArticleCard' },
  { tag: 'ui-article-row', exportName: 'UiArticleRow' },
  { tag: 'ui-brand-title', exportName: 'UiBrandTitle' },
  { tag: 'ui-button', exportName: 'UiButton' },
  { tag: 'ui-checkbox', exportName: 'UiCheckbox' },
  { tag: 'ui-chip', exportName: 'UiChip' },
  { tag: 'ui-direction-card', exportName: 'UiDirectionCard' },
  { tag: 'ui-feature-card', exportName: 'UiFeatureCard' },
  { tag: 'ui-icon', exportName: 'UiIcon' },
  { tag: 'ui-icon-button', exportName: 'UiIconButton' },
  { tag: 'ui-icon-card', exportName: 'UiIconCard' },
  { tag: 'ui-input', exportName: 'UiInput' },
  { tag: 'ui-loader', exportName: 'UiLoader' },
  { tag: 'ui-more-link', exportName: 'UiMoreLink' },
  { tag: 'ui-page-shell', exportName: 'UiPageShell' },
  { tag: 'ui-radio', exportName: 'UiRadio' },
  { tag: 'ui-scribble-title', exportName: 'UiScribbleTitle' },
] as const

export type UiKitExportName = (typeof uiKitRegistry)[number]['exportName']
export type UiKitTag = (typeof uiKitRegistry)[number]['tag']

export const uiKitAutoImports: UiKitExportName[] = uiKitRegistry.map((entry) => entry.exportName)
