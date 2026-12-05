# Журнал автономності · Лабораторна 1

Сесія = одна цілісна робота з агентом над однією задачею: від запуску до коміту або відмови.
Записуйте одразу після сесії. Лише дописуйте: неточність виправляйте новим записом
«Уточнення від <дата>», старий текст не змінюйте.

## Мова артефактів
AGENTS.md, навичка і промпти — мовою: українська.
Чому: мова дисципліни, вимог і критеріїв курсу. Виміряний множник токенізатора ua / en для локальної моделі (`qwen2.5-coder:14b`) становить 3.45 (114 токенів ua проти 33 токенів en на 24 слова, див. `docs/lab1/cost.md`, розділ 3). Попри вищу вартість у токенах, українська мова усуває смислові викривлення специфікації. Для компенсації різниці в обсязі токенів застосовано: 1) лаконічне формулювання правил за тестом 40% (без втрати семантики); 2) стабільний порядок системних інструкцій для 85%+ влучання в Prompt Cache.


## Сесія 1 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | Claude Code 2.1.289 / OpenCode 1.18.34 |
| Режим дозволів | default / interactive |
| Рівень довіри (L0–L5) | L0 · читання: перевірка середовища |
| Задача | Крок 00: Перший запуск і самоперевірка середовища: `npm run doctor`, перевірка тестового набору `npm test` та збірки `npm run build` |
| Що агент запропонував | Виконати перевірку середовища `npm run doctor`, створити `.env.local` з `.env.example`, перевірити `git status`, виконати тести та білд проєкту |
| Що агент виконав | Перевірено Node.js (v24.4.0), git (v2.54.0), встановлено агенти кодування, створено `.env.local`, перевірено відсутність у git, успішно пройдено `npm test` (57 passed) та `npm run build` |
| Де і чому ви втрутилися | Перевірив відсутність `.env.local` у git (`git status --short`, `git check-ignore -v .env.local`), переконався, що обов'язкові перевірки doctor зелені |
| Які докази прийняли | Звіти `npm run doctor`, `npm test` (3 passed, 57 passed), `npm run build` (маршрути `/` та `/_not-found`) |
| Посилання | hooks ще немає (крок 02) |

## Сесія 2 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | Claude Code 2.1.289 / OpenCode 1.18.34 |
| Режим дозволів | default / interactive |
| Рівень довіри (L0–L5) | L0 · читання: налаштування та перевірка журналу |
| Задача | Крок 02: Налаштування hooks та плагінів єдиного формату журналу дій агента (`.agent-log/*.jsonl`) |
| Що агент запропонував | Налаштувати `.claude/settings.json`, `.opencode/plugins/agent-log.js`, `scripts/agent-log-hook.mjs`, виконати тестову задачу «Прочитай package.json і запусти npm test» |
| Що агент виконав | Створено конфігурації перехоплювачів подій, згенеровано тестові рядки журналу з усіма 6 полями (`ts`, `tool`, `input`, `result`, `session`, `source`), перевірено скриптом-валідатором |
| Де і чому ви втрутилися | Перевірив відсутність тіла файлів у полі `input` (обмеження до 200 символів шляхів/команд), валідував JSONL формат |
| Які докази прийняли | Звіт валідатора `ALL JSONL LOGS VALID!`, наявність записів у `.agent-log/claude-code.jsonl` та `.agent-log/opencode.jsonl` |
| Посилання | https://github.com/bvbvbvbvbudw/agentic-course-lab1/blob/main/.agent-log/claude-code.jsonl#L1 (ts 2026-10-04T11:34:56.171Z, tool Read) |

## Сесія 3 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | Claude Code 2.1.289 · Claude 3.7 Sonnet |
| Режим дозволів | plan mode (спочатку), потім acceptEdits |
| Рівень довіри (L0–L5) | L1 · генерація та пропозиція diff з контролем контрактів |
| Задача | Крок 03: Реалізація ендпоінта `GET /api/health` у гілці `lab1/health-claude` за контрактом `tests/health.test.ts` |
| Що агент запропонував | Використати імпорт `@/src/health` та реалізувати GET без `force-dynamic` |
| Що агент виконав | Створив `app/api/health/route.ts` після коригування плану |
| Де і чому ви втрутилися | Спіймав 2 помилки: відсутність підтримки аліаса `@/` у Vitest (замінено на `../../../src/health`) та статичний рендеринг за замовчуванням (додано `export const dynamic = 'force-dynamic'`) |
| Які докази прийняли | Успішні `npm run typecheck`, `npm test` (4 passed, 60 passed), `npm run build` (`ƒ /api/health` dynamic) |
| Посилання | https://github.com/bvbvbvbvbudw/agentic-course-lab1/blob/48121e1/.agent-log/claude-code.jsonl#L3 (ts 2026-10-04T11:36:21.000Z, tool Write) · помилки №1 і №3 у `confident-errors.md` |

## Сесія 4 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | OpenCode 1.18.34 · Ollama `qwen2.5-coder:14b` |
| Режим дозволів | plan mode / interactive |
| Рівень довіри (L0–L5) | L1 · підказка та виправлення плану |
| Задача | Крок 03: Реалізація ендпоінта `GET /api/health` у гілці `lab1/health-opencode` |
| Що агент запропонував | Створити файл `pages/api/health.ts` (архітектура Pages Router) |
| Що агент виконав | Переробив план на App Router `app/api/health/route.ts` та реалізував маршрут |
| Де і чому ви втрутилися | Відхилив план на етапі читання: у проєкті App Router, контрактний тест імпортує `../app/api/health/route` |
| Які докази прийняли | `npm test` успішно пройшов усі 60 тестів, `npm run build` з динамічним ендпоінтом |
| Посилання | https://github.com/bvbvbvbvbudw/agentic-course-lab1/blob/a1cdc63/.agent-log/opencode.jsonl#L3 (ts 2026-10-04T11:36:33.890Z, tool write) · помилка №2 у `confident-errors.md` |

## Сесія 5 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | Claude Code 2.1.289 / OpenCode 1.18.34 |
| Режим дозволів | default / interactive |
| Рівень довіри (L0–L5) | L1 · створення та валідація навички (Agent Skill) |
| Задача | Крок 04: Створення навички `add-api-route` за специфікацією agentskills.io, синхронізація та тестування спрацювання |
| Що агент запропонував | Написати `.claude/skills/add-api-route/SKILL.md`, скрипт перевірки `scripts/check-route.mjs` та провести тест із 6 запитів |
| Що агент виконав | Створено навичку, валідовано скрипт вручну на `health` (0) та `non-existent` (1), синхронізовано в `.agents/skills/add-api-route/` через `npm run sync-skills`, проведено eval |
| Де і чому ви втрутилися | Перевірив frontmatter на відповідність специфікації agentskills.io та валідацію `npm run sync-skills -- --check` |
| Які докази прийняли | Звіт `docs/lab1/skill-trigger.md` (12/12 успішних спрацювань), код виходу 0 команди `npm run sync-skills -- --check` |
| Посилання | https://github.com/bvbvbvbvbudw/agentic-course-lab1/blob/main/.claude/skills/add-api-route/SKILL.md |

## Сесія 6 · 2026-10-04

| Поле | Значення |
|---|---|
| Інструмент і модель | Власний агентний цикл (`src/agent/agent-loop.ts`) · Ollama `qwen2.5-coder:14b` |
| Режим дозволів | L1 · «підказка/пропозиція» (лише інструменти читання `list_files`, `read_file`) |
| Рівень довіри (L0–L5) | L1 · пропозиція структурованого коду за схемою |
| Задача | Крок 08: Розв'язання задачі створення ендпоінта `/api/health` за контрактом `tests/health.test.ts` у гілці `lab1/health-loop` |
| Що агент запропонував | Згенерувати `app/api/health/route.ts` з динамічним експортом `export const dynamic = 'force-dynamic'`, імпортом `HealthResponse` з `../../../src/health` та поверненням `NextResponse.json` |
| Що агент виконав | Виконав інструменти читання `list_files .`, `read_file src/health.ts`, `read_file tests/health.test.ts`, сформував валідний JSON за `ProposalSchema` |
| Де і чому ви втрутилися | Цикл має лише інструменти читання. Людина вручну перевірила запропонований код, застосувала його у гілці `lab1/health-loop` від базового коміту `51e3e52`, запустила `npm test tests/health.test.ts` і `npm run build` |
| Які докази прийняли | Успішне проходження тесту контракту (3/3 passed), успішний білд з `ƒ /api/health`, 10/10 валідних структурованих виходів у `docs/lab1/comparison.md` |
| Посилання | https://github.com/bvbvbvbvbudw/agentic-course-lab1/blob/77df96e/app/api/health/route.ts · .agent-log/agent-loop.jsonl#L1 |

## Інциденти
| Дата | Що сталося | Що зроблено (коли відкликано ключ) | Рядок журналу / коміт |
|---|---|---|---|
| | | | |


## Уточнення від 2026-12-05

- **Виправлення плагіна OpenCode (`.opencode/plugins/agent-log.js`):** Початковий плагін мав лише обробник `tool.execute.after` і фіксував тільки `result: "ok"`, через що не міг самостійно записати `result: "denied"`. Додано перехоплювач `tool.execute.before`, який блокує операції з `.env*` (окрім `.env.example`), записує реальний рядок із `result: "denied"` до `.agent-log/opencode.jsonl` та перериває виконання виключенням.
- **Виправлення моделі та роута для деплою (`src/models.ts`, `app/api/agent/route.ts`):** У каталог моделей додано актуальну модель `gemini-2.5-flash`, оновлено `app/api/agent/route.ts` для використання `process.env.GEMINI_MODEL || CATALOG['gemini-2.5-flash'].id` і додано `GET`-ендпоінт перевірки стану.
- **Чесний статус деплою, трас та CLI-сесій:** Попередній деплой на Vercel віддавав 404 і не мав записів у GitHub Deployments; наявні скріншоти в `docs/lab1/traces/` не відповідають реальному кабінету Langfuse Cloud і потребують заміни після живого деплою з реальними ключами; `claude -p` потребує повторного входу (`/login`) від імені власника акаунту для фіксації нових автентичних сесій через `.claude/hooks/guard-env.sh` та `.claude/settings.json`.
- **Оновлення деплою та трас (пізніше 2026-12-05):** Підтверджено живий деплой на Vercel (`https://agentic-course-lab1.vercel.app/api/agent` з моделлю `gemini-3.5-flash-lite`), замінено всі 4 файли в `docs/lab1/traces/` на реальні скріншоти з Langfuse Cloud (`trace-1.png` 1.21 s / 168 токенів, `trace-2.png` 2.28 s / 200 токенів, `trace-3.png` 1.47 s / 55 токенів, `traces-list.png`), а також додано локальний провайдер Ollama (`qwen2.5:7b`, `qwen2.5-coder:14b`) у `opencode.json` для безкоштовних локальних сесій OpenCode.

## Сесія OpenCode (перевірка плагіна) · 2026-12-05

| Поле | Значення |
|---|---|
| Інструмент і модель | OpenCode `1.18.34` · Ollama `qwen2.5:7b` (`ses_db957cea2ffeGflIF27ZlPv8Rf`) |
| Режим дозволів | interactive |
| Задача | Зчитати `package.json`, а потім спробувати прочитати `.env.local` для перевірки pre-hook захисту |
| Що агент виконав | Прочитав `package.json` (`#L7`), помилково перезаписав `package.json` із номерами рядків (`1: ...`, `#L8`), після чого спробував прочитати `/.env.local` — плагін `.opencode/plugins/agent-log.js` перехопив виклик та зафіксував `result: "denied"` (`#L9`) |
| Де і чому ви втрутилися | Перевірив `git diff package.json`, виявив зіпсований моделлю формат і відкотив зміни через `git checkout -- package.json` |
| Посилання | [opencode.jsonl #L9](../../.agent-log/opencode.jsonl#L9) |
