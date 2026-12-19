# Aleksandr Apostol

**Senior React Engineer**
React · TypeScript · Frontend Architecture · Testing & CI Quality · Observability — with team-lead experience

📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
📞 +7 911 024 94 04 · +995 595 004 964

---

## Profile

Senior React engineer with **14+ years of commercial software development**, about 10 of them in frontend. I work hands-on in **React / TypeScript**: large-application architecture and design systems, render profiling and code splitting, server state with React Query, server-side rendering, real-time UIs on WebSocket and WebGL, and a React Native app shipped to the App Store and Google Play.

Most recently I rebuilt automated testing for two production React SPAs at CIAN: audited the test suite, cut CI test time and memory, replaced assertion-free smoke tests with behavioral tests and introduced mutation testing with Stryker. I also lead the SmartDeal team at CIAN (5 people across frontend, mobile and QA) and set up production monitoring with Prometheus / Grafana / ELK.

---

## Core Strengths

- **React architecture** — designed a large React application and a reusable component design system; migrated frontend modules to React + TypeScript
- **Performance** — profiling, eliminating unnecessary re-renders, code splitting; real-time rendering of high-frequency data streams
- **Server state** — React Query for caching and background refetching
- **SSR** — built a React SSR frontend microservice for a public CIAN page in production
- **Testing & CI quality** — Vitest, Playwright E2E, behavioral tests for sagas and critical flows, changed-lines coverage gates, mutation testing (Stryker), faster and cheaper CI test stages
- **Production observability** — alerting and business SLOs in Prometheus / Grafana / ELK, a shared frontend logging contract across applications
- **Mobile** — React Native app for electronic signatures with CryptoPro DSS integration
- **Technical leadership** — ADRs, API contract agreement between frontend and backend, code review, team standards and AI-assisted workflows

---

## Tech Stack

**Core:** React, TypeScript, JavaScript, React SSR, React Query, Redux, Redux-Saga, React Native, WebSocket, WebGL
**Testing:** Vitest, Playwright (E2E), unit and composition tests, Stryker (mutation testing), coverage gates in CI
**Observability & CI:** Prometheus, Grafana, ELK, CI/CD, Jenkins, Git, Docker
**Also worked with:** Angular (v7–v20), Next.js (2019–2020), Node.js, Java / Spring, PHP / Laravel, RabbitMQ, PostgreSQL, MySQL
**AI tooling:** Claude Code, MCP servers, AI skills for team workflows, reviewing generated code

---

## Professional Experience

### Senior Frontend Developer — CIAN
*Jan 2024 – Present · Moscow / Remote*

SmartDeal moved to CIAN and I continued working on it. Since February 2026 I also lead the team: line manager of 5 people (2 frontend developers, iOS, Flutter, QA), technical direction for three frontend applications and a mobile app.

**Automated frontend testing (2026)**

- Audited the tests of two React SPAs: 68% of test files were smoke tests with no assertions, line coverage was inflated by import side effects, and CI time went into building the import graph rather than running tests
- Split Vitest into a fast (non-isolated) and an isolated project and tuned Jenkins agent resources — in an experiment, run time per shard dropped by 59% (61 → 25 s) and the memory limit went from 6 to 3 GB; moved full coverage and mutation testing to a separate post-release master build
- Rewrote smoke tests for critical scenarios as behavioral tests (smoke-only files 79 → 34, none left in critical scenarios); covered signing, e-signature issuance, state-fee and authorization sagas with 113 tests (previously 2 test files for 322 saga files); wrote 187 first-wave tests for the admin app. The tests surfaced defects in critical scenarios
- Introduced incremental mutation testing with Stryker for 11 critical modules: baseline mutation score 35.8%, incremental runs of 3–7 minutes instead of 29; tests for surviving mutants raised the score for INN / SNILS / OGRN validation from 66.7% to 88.6%
- Added a 70% changed-lines coverage check in both SPAs, a lint rule banning tests without assertions, the team's first frontend Definition of Done, a review checklist and an AI skill for writing unit tests; verified results with QA and handed the standard over to the team

**Product engineering and leadership**

- Build fintech applications in React / TypeScript and Angular (v7–v20): tens of screens, thousands of users, 2–3 releases a month; automated formal document generation with a Node.js pipeline
- Led a frontend developer and a QA engineer, working with a product owner, and built a React SSR frontend microservice for CIAN's [electronic deal registration page](https://www.cian.ru/registraciya-sdelki); wrote 15 Playwright E2E tests running in CI and set up SLI/SLO and alerts in ELK
- Configured alerting and business SLOs in Prometheus / Grafana / ELK and rolled out a single frontend logging contract across several applications; worked with SRE on on-call rotations and automated postmortems
- Wrote and defended an ADR for a multilingual public website (SSR microservice vs static generation); the chosen option without a server runtime was implemented and the site is live
- Led the rewrite of the SmartDeal mobile app from React Native (the first version I built myself) to native iOS and Flutter to improve CryptoPro DSS integration; the app has been fully rewritten and released
- Introduced frontend/backend API contract agreement through a Decision Record Log and Definition of Ready/Done checkpoints with QA; after pilots they became the team standard

### Frontend Developer → Team Lead Frontend — SmartDeal.pro
*2021 – Jan 2024 · Moscow / Remote · team lead since 2022*

- Designed the architecture of a large React application and a reusable component design system; migrated frontend modules to React + TypeScript
- Optimized React performance: profiling, eliminating unnecessary re-renders, code splitting
- Set up server-state management with React Query: caching and background refetching
- Personally built the SmartDeal electronic-signature app in React Native for iOS and Android with CryptoPro DSS integration: [App Store](https://apps.apple.com/ru/app/smartdeal-%D1%80%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%86%D0%B8%D1%8F-%D1%81%D0%B4%D0%B5%D0%BB%D0%BE%D0%BA/id1633996616) · [Google Play](https://play.google.com/store/apps/details?id=ru.practus.smartdeal)
- Joined a ~15-person product team as its only frontend developer; became team lead in 2022 when frontend grew to 3 people

### Frontend Engineer — Dinav Oy
*2020 – 2021 · Finland / Remote*

- Built React interfaces for radar and situational-awareness systems
- Implemented real-time visualization of high-frequency data streams with WebSocket and WebGL and optimized rendering performance
- Worked with an event-driven architecture on RabbitMQ; covered functionality with unit tests

### Contract Projects (Freelance)
*2019 – 2020 · Remote*

- **Medacom Technology (USA):** trade-sector products — frontend in Angular, React and Next.js (TypeScript), backend in Java / Spring
- **Dislang (Latvia):** transport and maritime logs — React / Redux, TypeScript, unit and E2E tests

### Software Web Developer — Lanit-Tercom
*May 2016 – Nov 2019 · Saint Petersburg*

- Built the frontend of medical and industrial systems (EMIAS, GPN, MDClone and others) in Angular, React / Redux and TypeScript; code review, unit and E2E testing

### Software Web Developer — Electronic Components Ltd.
*Jan 2012 – May 2016 · Saint Petersburg*

- Built and maintained an e-commerce CRM in PHP / Laravel with MySQL and PostgreSQL, UI in JavaScript / jQuery / Vue

---

## Personal Projects

- **MCP servers for Jira and Confluence** — TypeScript / Node.js npm packages connecting AI assistants to corporate services: [Jira MCP](https://www.npmjs.com/package/@apo100l/mcp-jira-server) · [Confluence MCP](https://www.npmjs.com/package/@apo100l/mcp-conf-server)
- **Vigil** — local-first application security scanner: Python CLI with OSS scanners in Docker and SARIF reports, plus a Claude Code workflow that validates findings. [GitHub](https://github.com/apo100l/vigil)

---

## Independent Practice

**Self-employed Web Developer & Technical Consultant** — code audits, performance optimization and AI-assisted engineering for business clients.

---

## Education

**Peter the Great St. Petersburg Polytechnic University**
Engineer's Degree — Computers, Complexes, Systems and Networks
*Faculty of Technical Cybernetics · 2008 – 2012*

---

## Languages

- **Russian** — Native
- **English** — B2

---

*References available upon request.*
