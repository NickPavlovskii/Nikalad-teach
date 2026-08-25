CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    display_name    VARCHAR(120) NOT NULL,
    email           VARCHAR(255) UNIQUE,
    avatar_url      TEXT,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_login_at   TIMESTAMPTZ
);

CREATE TYPE oauth_provider AS ENUM ('google', 'vk', 'telegram');

CREATE TABLE oauth_accounts (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider          oauth_provider NOT NULL,
    provider_user_id  VARCHAR(255) NOT NULL,
    provider_email    VARCHAR(255),
    raw_profile       JSONB,
    linked_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (provider, provider_user_id)
);
CREATE INDEX idx_oauth_accounts_user ON oauth_accounts(user_id);

CREATE TABLE refresh_tokens (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash   VARCHAR(255) NOT NULL UNIQUE,
    user_agent   TEXT,
    ip_address   INET,
    expires_at   TIMESTAMPTZ NOT NULL,
    revoked_at   TIMESTAMPTZ,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);

CREATE TABLE directions (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug        VARCHAR(60) NOT NULL UNIQUE,
    title       VARCHAR(120) NOT NULL,
    description TEXT,
    color       VARCHAR(20),
    sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE stacks (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    direction_id  UUID NOT NULL REFERENCES directions(id) ON DELETE CASCADE,
    slug          VARCHAR(60) NOT NULL,
    title         VARCHAR(120) NOT NULL,
    logo_src      TEXT,
    sort_order    INT NOT NULL DEFAULT 0,
    UNIQUE (direction_id, slug)
);
CREATE INDEX idx_stacks_direction ON stacks(direction_id);

CREATE TABLE companies (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug            VARCHAR(80) NOT NULL UNIQUE,
    name            VARCHAR(150) NOT NULL,
    logo_src        TEXT,
    description     TEXT,
    interview_note  TEXT
);

CREATE TYPE question_difficulty AS ENUM ('junior', 'middle', 'senior');
CREATE TYPE question_type AS ENUM ('theory', 'practice', 'live_coding');

CREATE TABLE questions (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    direction_id  UUID NOT NULL REFERENCES directions(id),
    stack_id      UUID NOT NULL REFERENCES stacks(id),
    text          TEXT NOT NULL,
    answer_short  TEXT,
    answer_full   TEXT,
    difficulty    question_difficulty NOT NULL,
    type          question_type NOT NULL,
    is_published  BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_questions_stack ON questions(stack_id);
CREATE INDEX idx_questions_direction_difficulty ON questions(direction_id, difficulty);

CREATE TABLE tags (
    id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name  VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE question_tags (
    question_id  UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    tag_id       UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (question_id, tag_id)
);

CREATE TABLE question_companies (
    question_id  UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    company_id   UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    PRIMARY KEY (question_id, company_id)
);
CREATE INDEX idx_question_companies_company ON question_companies(company_id);

CREATE TABLE tasks (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    direction_id  UUID NOT NULL REFERENCES directions(id),
    stack_id      UUID NOT NULL REFERENCES stacks(id),
    title         VARCHAR(200) NOT NULL,
    description   TEXT NOT NULL,
    starter_code  TEXT,
    difficulty    question_difficulty NOT NULL,
    is_published  BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_tasks_stack ON tasks(stack_id);

CREATE TABLE task_test_cases (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id    UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    input      TEXT NOT NULL,
    expected   TEXT NOT NULL,
    is_hidden  BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE task_companies (
    task_id     UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    PRIMARY KEY (task_id, company_id)
);

CREATE TYPE attempt_result AS ENUM ('correct', 'incorrect', 'partial');

CREATE TABLE question_attempts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id     UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    result          attempt_result NOT NULL,
    short_solution  TEXT,
    full_solution   TEXT,
    time_spent_sec  INT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_qa_user_created ON question_attempts(user_id, created_at DESC);
CREATE INDEX idx_qa_question ON question_attempts(question_id);
CREATE INDEX idx_qa_user_question ON question_attempts(user_id, question_id, created_at DESC);

CREATE TABLE task_attempts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    task_id         UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    result          attempt_result NOT NULL,
    short_solution  TEXT,
    full_solution   TEXT,
    time_spent_sec  INT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_ta_user_created ON task_attempts(user_id, created_at DESC);
CREATE INDEX idx_ta_task ON task_attempts(task_id);

CREATE TABLE articles (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug          VARCHAR(150) NOT NULL UNIQUE,
    title         VARCHAR(250) NOT NULL,
    cover_src     TEXT,
    excerpt       TEXT,
    body_markdown TEXT NOT NULL,
    direction_id  UUID REFERENCES directions(id),
    published_at  TIMESTAMPTZ
);

CREATE TABLE videos (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug            VARCHAR(150) NOT NULL UNIQUE,
    title           VARCHAR(250) NOT NULL,
    cover_src       TEXT,
    excerpt         TEXT,
    video_url       TEXT NOT NULL,
    duration_sec    INT,
    direction_id    UUID REFERENCES directions(id),
    published_at    TIMESTAMPTZ
);

CREATE TYPE collection_item_type AS ENUM ('question', 'task', 'article', 'video');

CREATE TABLE collections (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug         VARCHAR(150) NOT NULL UNIQUE,
    title        VARCHAR(250) NOT NULL,
    description  TEXT
);

CREATE TABLE collection_items (
    collection_id  UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
    item_type      collection_item_type NOT NULL,
    item_id        UUID NOT NULL,
    sort_order     INT NOT NULL DEFAULT 0,
    PRIMARY KEY (collection_id, item_type, item_id)
);

CREATE TYPE bookmark_item_type AS ENUM ('question', 'task', 'article', 'video');

CREATE TABLE bookmarks (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_type   bookmark_item_type NOT NULL,
    item_id     UUID NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (user_id, item_type, item_id)
);
CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
