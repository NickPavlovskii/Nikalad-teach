# Dev Trainer

Монорепозиторий: **React SPA** + два REST API с одним контрактом.

| Слой | Технологии | Порт |
| --- | --- | --- |
| Frontend | React, TypeScript, FSD, PWA | 5173 |
| PHP API | Laravel 13, только JSON | 8000 |
| Java API | Spring Boot 3.5, только JSON | 8080 |

## Как запустить PHP

На этой машине `php` и `composer` сейчас **не установлены**. Есть два пути.

### Вариант 1 — Docker (проще)

Что нужно:

1. [Docker Desktop](https://www.docker.com/products/docker-desktop/) для Windows
2. Запущенный Docker Engine (иконка кита в трее)

```bash
docker compose up --build php
```

Проверка: [http://localhost:8000/api/health](http://localhost:8000/api/health)

Остановка: `Ctrl+C`, затем `docker compose down`.

### Вариант 2 — PHP локально (Windows)

Что нужно:

- **PHP 8.3+** с расширениями: `openssl`, `mbstring`, `pdo_sqlite`, `curl`, `fileinfo`, `zip`
- **Composer**

Установка через winget (новый терминал после установки):

```powershell
winget install --id PHP.PHP.8.3
winget install --id Composer.Composer
```

Либо [Laravel Herd](https://herd.laravel.com) — PHP + Composer одной программой.

Запуск:

```powershell
cd backend
copy .env.example .env
composer install
php artisan key:generate
php artisan serve --host=127.0.0.1 --port=8000
```

Если `php` не находится — закройте Cursor и откройте снова, чтобы подтянуть PATH.

## Как запустить Java Spring

Локально Java тоже не стоит. Через Docker:

```bash
docker compose up --build java
```

Проверка: [http://localhost:8080/api/health](http://localhost:8080/api/health)

Если установлен JDK 21:

```bash
cd backend-java
mvn spring-boot:run
```

Оба API можно держать одновременно: PHP на 8000, Spring на 8080.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Какой бэкенд использовать — в `frontend/.env`:

```env
# Laravel
VITE_API_PROXY=http://localhost:8000

# Spring
# VITE_API_PROXY=http://localhost:8080
```

После смены прокси перезапустите `npm run dev`.

## REST API (одинаковый контракт)

Все ответы — JSON. HTML-страниц нет.

| Метод | URL | Ответ |
| --- | --- | --- |
| GET | `/api` | каталог эндпоинтов |
| GET | `/api/health` | `{ status, service, backend }` |
| GET | `/api/charts/progress` | серии Highcharts |
| GET | `/api/tracks` | `{ data: Track[] }` |
| GET | `/api/tracks/{id}` | `{ data: Track }` |
| POST | `/api/tracks` | `201 { data: Track }` |
| PUT | `/api/tracks/{id}` | `{ data: Track }` |
| DELETE | `/api/tracks/{id}` | `204` |

`backend` в health: `php-laravel` или `java-spring`.

## Глобальные UI-компоненты

Реестр: `frontend/src/shared/ui/register.ts`

```tsx
import { UiButton, UiChip, UiPageShell } from '@/shared/ui'
```
