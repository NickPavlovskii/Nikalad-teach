# Тесты UI-kit (`shared/ui`)

Unit-тесты глобальных компонентов дизайн-системы Niklad IT.

| | |
| --- | --- |
| Стек | Vitest + Testing Library + jsdom |
| Конфиг | `frontend/vitest.config.ts` |
| Setup | `src/shared/ui/testing/setup.ts` |
| Рендер | `renderWithRouter` — обёртка в `MemoryRouter` (нужна для `Link` / `to`) |
| Область | `src/shared/ui/**/*.{test,spec}.{ts,tsx}` |

```bash
npm run test          # один прогон
npm run test:watch    # watch
npm run test:ui       # с coverage
```

Всего: **26 тестов** в **15 файлах**.

---

## Инфраструктура

| Файл | Назначение |
| --- | --- |
| `testing/setup.ts` | подключает `@testing-library/jest-dom`, чистит DOM после каждого теста |
| `testing/render.tsx` | `renderWithRouter(ui)` — рендер с React Router без браузера |

---

## Buttons

### `UiButton` — `buttons/ui-button/ui-button.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders children` | кнопка рендерится с доступным именем из `children` |
| `calls onClick` | клик вызывает переданный `onClick` один раз |
| `renders prepend and append icons by name` | `prependIcon` / `appendIcon` создают минимум две `.ui-icon` |
| `is disabled when disabled prop is set` | при `disabled` кнопка недоступна (`toBeDisabled`) |
| `renders iconOnly without text label in content` | `iconOnly` + `aria-label`, контент — только children |
| `disables and shows spinner when loading` | `loading` → disabled + `.animate-spin` |
### `UiMoreLink` — `buttons/ui-more-link/ui-more-link.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders link with arrow icon` | ссылка с текстом, корректный `href`, иконка `.ui-icon` |
| `forwards to prop to Link` | `to` пробрасывается в `href` |

### `UiIconButton` — `buttons/ui-icon-button/ui-icon-button.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `exposes accessible label` | `label` попадает в accessible name кнопки (a11y) |
| `forwards variant and onClick to UiButton` | обёртка пробрасывает `variant` и `onClick` |

---

## Cards

### `UiDirectionCard` — `cards/ui-direction-card/ui-direction-card.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders as router link when to is set` | при `to` карточка — `Link` с нужным `href`, заголовок на экране |
| `shows stats when provided` | `questions` и `hours` отображаются в блоке статистики |

### `UiFeatureCard` — `cards/ui-feature-card/ui-feature-card.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders number, title and description` | на экране номер, заголовок и описание |

### `UiIconCard` — `cards/ui-icon-card/ui-icon-card.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders title and children` | заголовок и контент (`children`) рендерятся |

---

## Forms & selection

### `UiInput` — `forms/ui-input.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders label and input` | виден `label`, у поля есть `placeholder` |

### `UiCheckbox` — `selection-controls/ui-checkbox.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `toggles checked state` | чекбокс связан с подписью; клик переключает `checked` |

### `UiRadio` — `selection-controls/ui-radio.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders labeled radio` | radio с accessible name из `label` и атрибутом `value` |

---

## Labels & feedback

### `UiChip` — `labels/ui-chip.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders children` | текст чипа отображается (в т.ч. с `tone="brand"`) |

### `UiLoader` — `feedback/ui-loader.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `shows default label` | `role="status"` и текст по умолчанию «Загрузка…» |
| `shows custom label` | кастомный `label` подставляется в статус |

---

## Layout & typography

### `UiPageShell` — `layout/ui-page-shell.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders children` | оболочка страницы рендерит переданный контент |

### `UiBrandTitle` — `page-title/ui-titles.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders as h1 by default` | по умолчанию заголовок — `<h1>` с текстом |

### `UiScribbleTitle` — `page-title/ui-titles.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders before and highlight` | на экране `before`, `highlight` и `after` |

---

## Articles & icons

### `UiArticleCard` — `articles/ui-articles.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders title, excerpt and tag` | заголовок, краткий текст и тег |

### `UiArticleRow` — `articles/ui-articles.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders title and meta` | заголовок строки и мета (например время чтения) |

### `UiIcon` — `icons/ui-icon.test.tsx`

| Тест | Что проверяет |
| --- | --- |
| `renders mask icon for named svg` | элемент `.ui-icon` с CSS-mask на URL из `shared/icons/assets/ui` |

---

## Что тесты **не** покрывают

- визуальный регресс и скриншоты (это Storybook + ручной просмотр);
- все варианты `variant` / `tone` / `size` у каждого компонента;
- интеграцию с Redux, API и страницами;
- виджеты (`widgets/*`) — только глобальный UI-kit.

Новые тесты кладите рядом с компонентом: `ui-*.test.tsx`.
