# <img src="./frontend/public/images/niklad-logo-icon.png" alt="Niklad IT" width="48" height="48" /> Niklad IT

Платформа для подготовки к IT-собеседованиям: вопросы, задачи, направления и трек обучения.

**Prepare. Practice. Succeed.**

---

## Цель проекта

Помочь кандидату уверенно дойти до оффера:

- банк вопросов и задач по направлениям (Frontend, Backend, системный анализ) и стекам;
- понятный путь подготовки (roadmap);
- практика и разборы;
- прогресс и аналитика (в развитии);
- удобный веб и PWA — с телефона и с десктопа.

---

## О монорепозитории

Один продукт, три части. Фронт ходит в REST `/api`. Laravel и Spring отдают **один и тот же JSON-контракт** — бэкенд можно менять без переписывания UI.

| Часть | Стек | Порт | Папка |
| --- | --- | --- | --- |
| Frontend | React, TypeScript, Vite, FSD, PWA | 5173 | `frontend/` |
| PHP API | Laravel, только JSON | 8000 | `backend/` |
| Java API | Spring Boot, только JSON | 8080 | `backend-java/` |

Подробнее по фронту: [frontend/README.md](./frontend/README.md).

---

## Архитектура (кратко)

### Frontend (FSD)

```
app → pages → widgets → features → entities → shared
```

Импорт только вниз. UI-kit в `frontend/src/shared/ui`, реестр и auto-import — `ui-kit.manifest.ts`.

### Backend

- Только REST, без HTML-страниц.
- Общие эндпоинты под `/api` (health, tracks, charts…).
- CORS и origin фронта настраиваются на бэкенде.

### Стили на фронте

1. Tailwind — layout и базовая вёрстка  
2. Sass modules — виджеты  
3. Emotion — точечные динамические стили (`UiChip`)

---

## Быстрый старт

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Откроется [http://localhost:5173](http://localhost:5173).

Прокси API в `frontend/.env`:

```env
VITE_API_PROXY=http://localhost:8000   # Laravel
# VITE_API_PROXY=http://localhost:8080 # Spring
```

### Java API (Docker)

```bash
docker compose up --build java
```

Проверка: [http://localhost:8080/api/health](http://localhost:8080/api/health)

Локально (JDK 21):

```bash
cd backend-java
mvn spring-boot:run
```

### PHP API (Docker)

```bash
docker compose up --build php
```

Проверка: [http://localhost:8000/api/health](http://localhost:8000/api/health)

Локально нужны PHP 8.3+ и Composer — см. детали в истории запусков / `backend/`.

---

## REST API (общий контракт)

Все ответы — JSON.

| Метод | URL | Ответ |
| --- | --- | --- |
| GET | `/api` | каталог эндпоинтов |
| GET | `/api/health` | `{ status, service, backend }` |
| GET | `/api/charts/progress` | данные для графиков |
| GET | `/api/tracks` | `{ data: Track[] }` |
| GET | `/api/tracks/{id}` | `{ data: Track }` |
| POST | `/api/tracks` | `201 { data: Track }` |
| PUT | `/api/tracks/{id}` | `{ data: Track }` |
| DELETE | `/api/tracks/{id}` | `204` |

В `health` поле `backend`: `php-laravel` или `java-spring`.

---

## Структура репозитория

```
├── frontend/        # React SPA (Niklad IT)
├── backend/         # Laravel REST
├── backend-java/    # Spring Boot REST
├── docker-compose.yml
└── README.md
```
