# <img src="./src/shared/icons/assets/brand/niklad-logo-icon.png" alt="Niklad IT" width="48" height="48" /> Niklad IT — Frontend

React SPA для подготовки к IT-собеседованиям: банк вопросов, направления (Frontend / Backend / Системный анализ), практика и трек обучения.

**Слоган:** Prepare. Practice. Succeed.

---

## Цель проекта

Помочь кандидату уверенно пройти собеседование:

- собрать вопросы и задачи по направлениям и стекам;
- дать понятный путь подготовки (roadmap);
- показать прогресс и слабые места (аналитика — в планах);
- работать как PWA: удобно с телефона и десктопа.

Фронтенд общается с REST API (`/api`) на Spring Boot. Прокси задаётся через `VITE_API_PROXY`.

---

## Стек

| | |
| --- | --- |
| UI | React 19, TypeScript, Vite |
| Стили | Tailwind, Sass modules, Emotion |
| Состояние | Redux Toolkit (UI: sidebar, mobile menu) |
| Роутинг | React Router |
| PWA | vite-plugin-pwa |
| UI docs | Storybook |
| Тесты | Vitest + Testing Library |

---

## Архитектура (FSD)

Слои сверху вниз — импорт только **вниз**:

```
app/        → оболочка, роутер, store, глобальные стили
pages/      → страницы (композиция виджетов)
widgets/    → крупные блоки: header, sidebar, hero, directions…
features/   → (пока пусто) действия пользователя
entities/   → (пока пусто) бизнес-сущности
shared/     → UI-kit, config, api, lib
```

| Слой | Примеры |
| --- | --- |
| `pages` | главная, направление `/directions/:slug`, закладки |
| `widgets` | sidebar, header, home-banner, roadmap, pain-points |
| `shared/ui` | глобальные компоненты `UiButton`, `UiIcon`, `UiDirectionCard`… |

Публичный API слайса — `index.ts`. UI-kit регистрируется в `src/shared/ui/kit/ui-kit.manifest.ts` и подключается через auto-import (без ручного `import` в виджетах).

Подробнее о монорепо и бэкенде — в корневом [README](../README.md).

---

## Запуск

```bash
npm install
npm run dev
```

Откроется [http://localhost:5173](http://localhost:5173).

Прокси API в `.env` (см. `.env.example`):

```env
VITE_API_PROXY=http://localhost:8080
```

| Скрипт | Назначение |
| --- | --- |
| `npm run dev` | разработка |
| `npm run build` | production-сборка |
| `npm run preview` | локальный просмотр сборки |
| `npm run storybook` | Storybook UI-kit ([http://localhost:6006](http://localhost:6006)) |
| `npm run build-storybook` | статическая сборка Storybook |
| `npm run test` | unit-тесты глобальных `Ui*` |
| `npm run test:watch` | тесты в watch-режиме |
| `npm run test:ui` | тесты с coverage |
| `npm run icons:logo` | пересборка логотипа / favicon / PWA-иконок |

---

## Storybook и тесты UI-kit

Глобальные компоненты из `src/shared/ui` описаны в Storybook (docs + a11y) в стиле сайта: surface `#f3f3f5`, бренд `#6d4aff`.

```bash
npm run storybook
npm run test
```

Stories и тесты лежат рядом с компонентами: `*.stories.tsx`, `*.test.tsx`.

Описание всех unit-тестов и что они проверяют: [TESTS.md](./src/shared/ui/TESTS.md).

---

## Структура `src/` (кратко)

```
src/
  app/          # App shell, router, Redux, styles
  pages/        # Home, Direction, Bookmarks
  widgets/      # UI-блоки страниц
  shared/
    icons/      # все иконки приложения (ui, stacks, strokes, brand)
    ui/         # дизайн-система (Ui*)
    config/     # env, бренд, mock-user
    api/        # axios-клиент
    lib/        # cn, hooks
  public/images # баннеры, PWA-логотип (niklad-logo.png)
```
