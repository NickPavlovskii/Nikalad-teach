# <img src="./public/images/niklad-logo-icon.png" alt="Niklad IT" width="48" height="48" /> Niklad IT — Frontend

React SPA для подготовки к IT-собеседованиям: банк вопросов, направления (Frontend / Backend / Системный анализ), практика и трек обучения.

**Слоган:** Prepare. Practice. Succeed.

---

## Цель проекта

Помочь кандидату уверенно пройти собеседование:

- собрать вопросы и задачи по направлениям и стекам;
- дать понятный путь подготовки (roadmap);
- показать прогресс и слабые места (аналитика — в планах);
- работать как PWA: удобно с телефона и десктопа.

Фронтенд общается с REST API (`/api`). В монорепо один контракт для Laravel и Spring — переключение через `VITE_API_PROXY`.

---

## Стек

| | |
| --- | --- |
| UI | React 19, TypeScript, Vite |
| Стили | Tailwind, Sass modules, Emotion |
| Состояние | Redux Toolkit (UI: sidebar, mobile menu) |
| Роутинг | React Router |
| PWA | vite-plugin-pwa |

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

Подробнее о монорепо и бэкендах — в корневом [README](../README.md).

---

## Запуск

```bash
npm install
npm run dev
```

Откроется [http://localhost:5173](http://localhost:5173).

Прокси API в `.env` (см. `.env.example`):

```env
VITE_API_PROXY=http://localhost:8000   # Laravel
# VITE_API_PROXY=http://localhost:8080 # Spring
```

| Скрипт | Назначение |
| --- | --- |
| `npm run dev` | разработка |
| `npm run build` | production-сборка |
| `npm run preview` | локальный просмотр сборки |
| `npm run icons:logo` | пересборка логотипа / favicon / PWA-иконок |

---

## Структура `src/` (кратко)

```
src/
  app/          # App shell, router, Redux, styles
  pages/        # Home, Direction, Bookmarks
  widgets/      # UI-блоки страниц
  shared/
    ui/         # дизайн-система (Ui*)
    config/     # env, бренд, mock-user
    api/        # axios-клиент
    lib/        # cn, hooks
  public/images # логотипы, иконки, баннеры, strokes
```
