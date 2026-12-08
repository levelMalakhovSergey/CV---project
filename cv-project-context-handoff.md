# CV-project — контекст для новой сессии

*Подготовлено 2026-12-08 в другой (облачной) сессии Claude, чтобы передать контекст сессии, работающей непосредственно на компьютере пользователя (serhii-lp, Windows).*

## Кто пользователь и что за проект

Пользователь — Serhii Malakhov, Frontend Developer. Проект **CV-project** — React + TypeScript SPA на Feature-Sliced Design (изначально курсовой проект "Ulbi TV production-project": статьи/блог с авторизацией, профилями, комментариями, рейтингами), который Serhii расширил страницами под резюме/cover letter (`CowerLetterPage`, `AdminPanelPage`).

Локальный путь репозитория: `C:\Users\serzh\OneDrive\Рабочий стол\Foulders\projects\CV---project`

**ВАЖНО:** у пользователя в этом репозитории **330 незапушенных изменений в git** (его собственные слова). Новая сессия должна сначала выполнить `git status` и `git diff --stat`, чтобы понять, что уже изменено, и не затереть/не проигнорировать эту работу, прежде чем вносить любые правки.

## Стек проекта (на момент последнего полного аудита, 2026-09-22)

- React 18 + TypeScript, Redux Toolkit + RTK Query, react-router-dom, react-i18next (переводы в `public/locales/{en,ru}`)
- Двойная сборка: Webpack 5 (`config/build`, `webpack.config.ts`) и Vite (`vite.config.ts`)
- SCSS, кастомная система тем
- Мок-бэкенд: **`json-server`** (`json-server/index.js` + `db.json`) для локальной разработки, с локальными HTTPS-сертификатами
- Тесты: Jest + RTL, Cypress (e2e), Loki (визуальная регрессия), Storybook 6
- Линтеры: ESLint (Airbnb + кастомный плагин `eslint-plugin-ulbi-tv-plugin` для проверки правил FSD), stylelint, Prettier, Husky + lint-staged

Полный разбор структуры (слои FSD, папки entities/features/widgets/pages/shared) сохранён в доке проекта `claude/project-structure-and-stack.md` в claude.ai Project "CV-project".

## Деплой — что уже обсуждалось и сделано

1. Был подготовлен детальный пошаговый план деплоя **фронтенда** на AWS через **S3 + CloudFront** (без своего домена, ручной деплой без CI/CD, аккаунт AWS обычный email+пароль, профиль CLI `cv-project`, регион `eu-central-1`). План лежит в живом Claude Doc:
   **https://claude.ai/code/artifact/6a2857f1-301d-4147-86d0-9668a097d783**
   Статус: план полностью написан (регистрация аккаунта, безопасность root/IAM, AWS CLI, бакет, CloudFront + SPA-роутинг, deploy-скрипт, troubleshooting, стоимость/Free Tier). Ничего из него физически ещё не выполнено на реальном AWS-аккаунте.
2. Была попытка настроить **Agent Toolkit for AWS** (официальный AWS-репозиторий `aws/agent-toolkit-for-aws`, see `setup-instructions/setup.md`) — заблокировано: сетевая политика той облачной песочницы не пускала скачать официальный установщик AWS CLI v2 с `awscli.amazonaws.com` (403 от egress-прокси, разрешены были только npm/pypi/системные репозитории). Это ограничение чисто инфраструктурное для той сессии — **на локальной машине пользователя (где работает новая сессия) такого ограничения быть не должно**, так что этот шаг можно и нужно переделать локально, если AWS всё ещё нужен.
3. Существующие (ранее найденные в репо) заготовки деплоя: `.deploy/deploy.sh` + `.deploy/nginx.conf` (ручной VPS-деплой, домен `productionapputv.ru`), `.github/workflows/main.yml` (CI публикует только Storybook/отчёты тестов на GitHub Pages, не сам апп), `vercel.json` и `netlify.toml` (SPA rewrites — проект уже готов к статическому хостингу на Vercel/Netlify).

## Текущий приоритет пользователя (на 2026-12-08)

Пользователь вернулся к проекту после долгого перерыва. Два приоритетных таска:

### 1. Перенести «нашу БД» на Vercel

Уточнено с пользователем: под «БД» имеется в виду **мок-API на json-server + `db.json`** (`json-server/index.js`, `json-server/db.json`, `json-server/cert.pem`, `json-server/key.pem` в корне репо) — никакой другой, настоящей базы данных в проекте не было на момент последнего аудита. Задача: перенести этот мок-API на Vercel.

Практические варианты для новой сессии (нужно решить/предложить пользователю, с учётом его 330 незапушенных изменений — возможно, он уже сам что-то сделал в эту сторону):
- обернуть json-server как serverless-функцию Vercel (catch-all API route, `api/[...slug].ts`, использующая `json-server`'s router/middleware программно над `db.json`);
- либо заменить на реальное хранилище (Vercel Postgres / Vercel KV / Vercel Blob), если пользователь предпочтёт не тащить json-server в serverless-окружение (json-server по умолчанию держит состояние в памяти/файле — в serverless это не персистентно между вызовами без внешнего стораджа).

Нужно уточнить у пользователя, какой из этих двух путей ему нужен, если он сам не прояснит это после просмотра кода.

### 2. Обновить текст резюме на сайте по присланному документу

Пользователь прислал PDF своего резюме (`Serhii_Malakhov_-_Frontend_Developer.pdf`). Нужно найти, где на сайте (вероятно, в `CowerLetterPage`, `AboutPage`, в данных профиля/`User` entity, или в отдельном JSON/конфиге с данными резюме) выводится текст резюме, и обновить его согласно актуальному содержанию. Полный текст резюме — ниже, чтобы не просить файл заново:

---

**Serhii Malakhov**
Frontend Developer / AI/ML Engineer — React / React Native / TypeScript / AI-assisted development (Claude Code, N8N)
Krakow, Poland · CET/CEST (UTC+1/+2) · +48 795 547 225 · serzhmalakhov02@gmail.com

**SUMMARY**
Frontend Developer with 5+ years of experience building production React, React Native, and TypeScript applications across fintech, gaming, and automation projects. Single-handedly architected and shipped a cryptocurrency trading platform's admin system from the ground up — using React Hooks, Custom Hooks, Context API, and Vite within a monorepo setup, with Docker containerization and frontend-side PDF/DOCX document generation — delivered live casino games, and built AI-agent automation tooling with N8N and AI tools such as Claude, including CRM data workflows (Keeper CRM, Metabase). Comfortable owning a project end-to-end — architecture, testing (Vitest/Jest, Cypress, Playwright), and deployment — within Agile, cross-functional teams. Available for remote or hybrid roles across European time zones.

**SKILLS**
- Frontend: React (Hooks, Custom Hooks, Context API), React Native, Vue, Next.js, TypeScript, JavaScript, HTML5, CSS, Tailwind CSS, Ant Design, Redux / Redux Saga / Jotai, React Query
- Build tools & testing: Vite, Vitest, Jest, Cypress, Playwright, unit / integration / e2e testing
- APIs & Backend: REST & GraphQL APIs, Node.js, Fetch / Axios, PostgreSQL, C#, C++, Java, Spring, Python (currently learning)
- Document generation: frontend-side PDF and DOCX generation for reports and exports
- Tooling: Git, Docker, monorepo setups, Webpack, Figma, Jira, Confluence
- Ways of working: Agile / Scrum, cross-functional collaboration
- AI-assisted development: Claude Code, N8N

**WORK EXPERIENCE**

*BGaming — Frontend Game Developer* (Mar 2026 – Jun 2026 | Remote)
- Owned full-lifecycle frontend development for casino games, from pre-launch build through post-launch support, within Agile sprints.
- Monitored live games for stability issues and shipped fixes and feature updates for derivative products with minimal downtime.
- Coordinated with QA and game designers to resolve reported bugs and balance issues after release.

*PowerIt — Frontend / AI/ML Engineer, Manager Assistant* (Aug 2025 – Present | Krakow)
- Built N8N automation workflows that automated client research and lead generation, cutting down manual prospecting work for the team.
- Pulled data from Keeper CRM to visualize in Metabase, and verified data accuracy after a CRM data migration, supporting reporting and decision-making.
- Used Claude (Anthropic) alongside N8N to design automation workflows, generate code, and speed up client research and reporting tasks.
- Developed and maintained client-facing websites using HTML, JavaScript/TypeScript, CSS, React, and WordPress.
- Contributed frontend work to the company's Vue-based web application.

*Freelance — Frontend Developer* (Mar 2025 – Aug 2025 | Remote)
- Designed and built client websites end-to-end using React, HTML, CSS, SASS, and WordPress, from requirements through launch.
- Worked directly with clients to scope requirements, then delivered and handed off finished sites.

*Superfund Technologies — Frontend Developer* (Apr 2022 – Feb 2025 | Krakow)
- Single-handedly architected and built a cryptocurrency trading platform's admin website from scratch within a monorepo setup (Vite-based build), owning system design, technology stack, and deployment decisions end-to-end.
- Built the admin system's real-time market data visualization, trade monitoring, and user management tools, integrating REST/GraphQL APIs via Fetch and Axios, and serving as the operational hub for monitoring trading activity, managing accounts, and overseeing platform security.
- Built custom React Hooks and used Context API alongside Jotai for state management; maintained code quality with Vitest/Jest unit tests plus Cypress and Playwright end-to-end tests, reaching 90%+ test coverage on critical components.
- Implemented frontend-side PDF and DOCX document generation for the platform's reporting and export features.
- Containerized the application with Docker and worked within an Agile team — daily stand-ups, sprint planning, retrospectives — managing feature branches and pull requests through Git.
- Contributed to the companion React Native mobile app, including real-time price alerts, portfolio management, secure authentication with biometric verification, and live order-book visualization.

**EDUCATION**

*Advanced Frontend Course* (Aug 2025 – Dec 2025 | Poland)
Studied Redux, testing (unit, integration, e2e, screenshot), i18n for multi-language support, and JSON Server; built the CV Project (live demo) as final project.

*Kharkiv Polytechnic Institute — Bachelor's Degree, Software Development* (2017 – 2021 | Kharkiv)
Coursework: C++, C#, MySQL, JavaScript, TypeScript, PostgreSQL, Figma, OOP.

*A-Level Frontend Course* (Sep 2020 – Feb 2021 | Kharkiv)
Coursework: React, OOP, ASP.NET, Databases, JavaScript.

**PROJECTS**
- ingame.com.ua — Large, feature-rich website for a quest-room (escape room) company, built with React, PostgreSQL, and WordPress, with extensive booking and business logic.
- nosaldesign.com — Website for a home-design ordering service, built with HTML, JavaScript, CSS, and WordPress.
- nika-patent.com.ua — Website for a patent-law firm, built with HTML, JavaScript, CSS, and WordPress, integrated with Ukraine's national patent database.
- jobadvice.agency — Agency website built with HTML, JavaScript, CSS, and WordPress.
- EL-Lugo — Online store built with HTML, JavaScript, CSS, and WordPress, integrated with a worldwide shipping/delivery service.

**LANGUAGES**
English — C1 | Polish — B2 | Ukrainian — Native | Russian — Fluent

---

## Что новой сессии стоит сделать первым делом

1. `cd` в репозиторий, `git status` + `git diff --stat` — понять масштаб и характер 330 незапушенных изменений, прежде чем что-либо трогать.
2. Найти текущий код мок-API (`json-server/`) и место на сайте, где рендерится текст резюме (вероятно `src/pages/CowerLetterPage` или `src/entities/User`/`src/pages/AboutPage` — нужно грепнуть по ключевым фразам из старого резюме).
3. Уточнить у пользователя (если неочевидно из кода) — serverless-обёртка json-server на Vercel или переход на настоящую БД (Vercel Postgres/KV) для переноса.
4. Свериться с пользователем, актуален ли ещё план AWS (S3+CloudFront) — похоже, приоритет сместился на Vercel, но план в доке никто не отменял.
