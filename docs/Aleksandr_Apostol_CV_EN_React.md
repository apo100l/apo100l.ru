# Aleksandr Apostol

**Senior React Engineer**
React · TypeScript · Frontend Architecture · Testing & CI Quality · Observability — with team-lead experience

📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
📞 +7 911 024 94 04 · +995 595 004 964

---

## Profile

Senior React engineer with **14+ years of commercial software development**, about 10 of them in frontend. I work hands-on in **React / TypeScript**: large-application architecture and design systems, render profiling and code splitting, server state with React Query, server-side rendering, real-time UIs on WebSocket and WebGL, and a React Native app shipped to the App Store and Google Play.

Most recently I rebuilt automated testing for two production React SPAs at CIAN: audited the test suite, sped up the CI test stage and reduced its configured memory limit, replaced assertion-free smoke tests with behavioral tests and introduced mutation testing with Stryker. I also lead the SmartDeal team at CIAN (5 people across frontend, mobile and QA) and set up production monitoring with Prometheus / Grafana / ELK.

---

## Core Strengths

- **React architecture** — designed a large React application and a component design system shared by two SmartDeal projects; migrated frontend modules to React + TypeScript
- **Performance** — improved Core Web Vitals and memory usage through profiling, eliminating unnecessary re-renders and code splitting; real-time rendering of high-frequency data streams
- **Server state** — React Query for caching and background refetching
- **SSR** — built a React SSR frontend microservice for a public CIAN page in production
- **Testing & CI quality** — Vitest, Playwright E2E, behavioral tests for critical flows, changed-lines coverage checks, mutation testing (Stryker), faster CI test stages
- **Production observability** — alerting and business SLOs in Prometheus / Grafana / ELK, a shared frontend logging contract across applications
- **Mobile** — React Native app for electronic signatures with CryptoPro DSS integration
- **Technical leadership** — ADRs, API contract agreement between frontend and backend, code review, team standards and AI-assisted workflows

---

## Tech Stack

**Core:** React, TypeScript, JavaScript, React SSR, React Query, Redux, Redux-Saga, React Native, WebSocket, WebGL
**Testing:** Vitest, Playwright (E2E), unit and composition tests, Stryker (mutation testing), changed-lines coverage checks in CI
**Observability & CI:** Prometheus, Grafana, ELK, CI/CD, Jenkins, Git, Docker
**Also worked with:** Angular (v7–v20), Next.js (2019–2020), Node.js, Java / Spring, PHP / Laravel, RabbitMQ, PostgreSQL, MySQL
**AI tooling:** Claude Code, MCP servers, AI skills for team workflows, reviewing generated code

---

## Professional Experience

### Senior Frontend Developer — CIAN
*Jan 2024 – Present · Moscow / Remote*

SmartDeal moved to CIAN and I continued working on it. Official title: Senior Frontend Developer. Since January 2024 I have been the frontend tech lead for SmartDeal; since February 2026 I am also team lead and line manager of 5 people (2 frontend developers, iOS, Flutter, QA), with technical direction for three frontend applications and a mobile app.

**Automated frontend testing (2026)**

- Audited the tests of two React SPAs: 68% of test files were smoke tests with no assertions, line coverage was inflated by import side effects, and CI time went into building the import graph rather than running tests
- Moved the CI test stage to a fast non-isolated suite and an isolated suite for tests with shared state: measured run time per shard dropped from 61 to 25 s, and the test stage memory limit was reduced from 6 to 3 GB. Added a changed-lines coverage check (70% threshold) and a lint rule banning tests without assertions; moved full coverage and mutation testing to a post-release master build
- Covered critical signing, e-signature issuance, state-fee and authorization flows with behavioral tests instead of smoke renders (smoke-only files 79 → 34); the new checks surfaced defects. Introduced mutation testing with Stryker (full run 29 minutes, incremental check of changes 3–7 minutes) and raised the INN / SNILS / OGRN validation mutation score from 66.7% to 88.6%. Wrote the team's first frontend Definition of Done, review checklist and an AI skill for unit tests; verified results with QA and handed the standard over to the team

**Product engineering and leadership**

- Build fintech applications in React / TypeScript and Angular (v7–v20): tens of screens, thousands of users, 2–3 releases a month; automated formal document generation with a Node.js pipeline, reducing manual work for support and accounting
- Led a frontend developer and a QA engineer, working with a product owner, and built a React SSR frontend microservice for CIAN's [electronic deal registration page](https://www.cian.ru/registraciya-sdelki); wrote 15 Playwright E2E tests running in CI and set up SLI/SLO and alerts in ELK
- Configured alerting and business SLOs in Prometheus / Grafana / ELK and rolled out a single frontend logging contract across several applications: incidents and defects are more often detected before customers report them; worked with SRE on on-call rotations and automated postmortems
- Led the full rewrite of the SmartDeal mobile app from React Native (the first version I built myself) to native iOS and Flutter; the native version works more reliably with the CryptoPro DSS SDK and is released
- Wrote and defended an ADR for a multilingual public website (SSR microservice vs static generation); the chosen option without a server runtime was implemented. Introduced API contract agreement through a Decision Record Log and Definition of Ready/Done checkpoints with QA; after pilots they became the team standard

### Frontend Developer → Team Lead Frontend — SmartDeal.pro
*2021 – Jan 2024 · Moscow / Remote · team lead since 2022*

- Designed the architecture of a large React application and a component design system shared by two SmartDeal projects, which simplified their maintenance; migrated frontend modules to React + TypeScript
- Improved Core Web Vitals and reduced memory usage (profiling, eliminating unnecessary re-renders, code splitting); after that, customer reports of browser freezes stopped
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

**Self-employed Web Developer & Technical Consultant** (not currently active) — code audits, performance optimization and AI-assisted engineering for business clients.

---

## Education

**Peter the Great St. Petersburg Polytechnic University**
Engineer's Degree — Computers, Complexes, Systems and Networks
*Faculty of Technical Cybernetics · 2008 – 2012*

---

## Languages

- **Russian** — Native
- **English** — B2

