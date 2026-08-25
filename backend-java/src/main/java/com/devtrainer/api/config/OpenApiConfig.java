package com.devtrainer.api.config;

import io.swagger.v3.oas.models.ExternalDocumentation;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import io.swagger.v3.oas.models.tags.Tag;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    public static final String DEMO_USER_ID = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
    public static final String DEMO_QUESTION_ID = "e0000001-0001-4000-8000-000000000001";

    @Bean
    public OpenAPI nikladOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Niklad IT API — Docs")
                        .description(API_DESCRIPTION)
                        .version("0.1.0")
                        .contact(new Contact()
                                .name("Niklad IT")
                                .url("http://localhost:5173")))
                .externalDocs(new ExternalDocumentation()
                        .description("OpenAPI JSON (машинный)")
                        .url("http://localhost:8080/api-docs"))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Local backend")
                ))
                .tags(List.of(
                        new Tag().name("Health").description("Проверка живости сервиса и краткий каталог"),
                        new Tag().name("Directions").description("Направления: frontend, backend, analysis"),
                        new Tag().name("Stacks").description("Стеки внутри направления (React, Java, SQL…)"),
                        new Tag().name("Companies").description("Компании и заметки по формату собеседования"),
                        new Tag().name("Questions").description("Банк вопросов с фильтрами и пагинацией"),
                        new Tag().name("Knowledge").description("Статьи и видео базы знаний")
                ));
    }

    private static final String API_DESCRIPTION = """
            # Документация Niklad IT API

            Публичный REST API банка вопросов к собеседованию и базы знаний.
            Данные читаются из **PostgreSQL** (миграции Flyway `V1` схема + `V2` seed).

            > Личный кабинет (analytics / bookmarks / attempts / users), tasks и collections
            > пока **скрыты** из Swagger (`@Hidden`) — эндпоинты в коде есть, вернём после auth.

            ---

            ## Быстрый старт

            1. Подними БД и API: `docker compose up -d postgres java`
            2. Открой этот Swagger UI
            3. Разверни любой метод → **Try it out** → **Execute**

            Альтернатива без UI:

            ```bash
            curl http://localhost:8080/api/v1/health
            curl "http://localhost:8080/api/v1/questions?direction=frontend&size=5"
            ```

            ---

            ## Модель данных (кратко)

            ```
            Direction ──< Stack
                 │
                 └──< Question >── Company
                        │
                        └── Tag

            Article / Video ──> Direction (опционально)
            ```

            | Сущность | Примеры slug |
            |----------|----------------|
            | Direction | `frontend`, `backend`, `analysis` |
            | Stack | `react`, `javascript`, `java`, `sql`, `bpmn` |
            | Company | `yandex`, `vk`, `sber`, `ozon` |
            | Question type | `theory`, `practice`, `live_coding` |
            | Difficulty | `junior`, `middle`, `senior` |

            На фронте тип `live_coding` мапится в `live-coding`.

            ---

            ## Типовые сценарии

            ### 1. Банк вопросов (как страница `/bank`)

            ```bash
            # все опубликованные (первая страница)
            curl "http://localhost:8080/api/v1/questions?page=0&size=20"

            # frontend + React + middle
            curl "http://localhost:8080/api/v1/questions?direction=frontend&stack=react&difficulty=middle"

            # вопросы компании
            curl "http://localhost:8080/api/v1/questions?company=yandex"

            # поиск по тексту / тегу
            curl "http://localhost:8080/api/v1/questions?search=hooks"
            ```

            Ответ — страница:

            ```json
            {
              "content": [
                {
                  "id": "e0000001-0001-4000-8000-000000000001",
                  "text": "Чем отличается useEffect от useLayoutEffect?",
                  "answerShort": "useLayoutEffect синхронный до paint.",
                  "directionSlug": "frontend",
                  "stackSlug": "react",
                  "difficulty": "middle",
                  "type": "theory",
                  "companySlugs": ["vk", "yandex"],
                  "tags": ["hooks", "render"]
                }
              ],
              "page": 0,
              "size": 20,
              "totalElements": 10,
              "totalPages": 1
            }
            ```

            ### 2. Карточка вопроса (полный ответ)

            ```bash
            curl http://localhost:8080/api/v1/questions/e0000001-0001-4000-8000-000000000001
            ```

            В деталях есть `answerShort` + `answerFull`.

            ### 3. Собеседования по компаниям (`/companies`)

            ```bash
            curl http://localhost:8080/api/v1/companies
            curl http://localhost:8080/api/v1/companies/yandex
            ```

            У компании: `description`, `interviewNote` (формат этапов).

            ### 4. Направления и стеки (`/directions/...`)

            ```bash
            curl http://localhost:8080/api/v1/directions
            curl http://localhost:8080/api/v1/directions/frontend
            curl http://localhost:8080/api/v1/directions/frontend/stacks
            # то же через query:
            curl "http://localhost:8080/api/v1/stacks?direction=frontend"
            ```

            ### 5. База знаний

            ```bash
            curl http://localhost:8080/api/v1/knowledge/articles
            curl http://localhost:8080/api/v1/knowledge/articles/event-loop-explained
            curl http://localhost:8080/api/v1/knowledge/videos
            curl http://localhost:8080/api/v1/knowledge/videos/react-hooks-deep-dive
            ```

            ---

            ## Справочник query-параметров `/api/v1/questions`

            | Параметр | Тип | Пример | Описание |
            |----------|-----|--------|----------|
            | `direction` | string | `frontend` | slug направления |
            | `stack` | string | `react` | slug стека |
            | `difficulty` | enum | `middle` | junior / middle / senior |
            | `type` | enum | `theory` | theory / practice / live_coding |
            | `company` | string | `yandex` | slug компании |
            | `search` | string | `event-loop` | текст вопроса или тег |
            | `page` | int | `0` | страница с нуля |
            | `size` | int | `20` | размер страницы |

            ---

            ## Seed (что уже в БД)

            После старта backend (Flyway):

            - 3 направления, стеки (включая `bpmn` для analysis)
            - 4 компании
            - 10 вопросов с тегами и привязкой к компаниям
            - 4 статьи, 3 видео
            - demo user (для будущих личных API): `%s`

            ---

            ## Ошибки

            | HTTP | Когда |
            |------|--------|
            | `200` | OK |
            | `404` | slug/id не найден |
            | `400` | невалидные параметры / body |

            Машинная схема: [`/api-docs`](http://localhost:8080/api-docs).
            """.formatted(DEMO_USER_ID);
}
