# Aleksandr Apostol

**Senior Frontend Engineer / Frontend Tech Lead**
React / TypeScript · Frontend Architecture · Quality & Testing · Fintech · Technical Leadership

📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
📞 +7 911 024 94 04 · +995 595 004 964

---

## Profile

Senior Frontend Engineer and Frontend Tech Lead: **14+ years of commercial software development**, about 10 of them in frontend with **React / TypeScript**.

I have been developing SmartDeal since 2021: I joined as its only frontend developer and became team lead in 2022. At CIAN I lead a team of 5 (frontend, iOS, Flutter, QA) and own the technical direction of three frontend applications and a mobile app. I combine leadership with hands-on development, focusing on architecture, automated testing and application reliability.

---

## Professional Experience

### Senior Frontend Developer — CIAN
*Jan 2024 – Present · Moscow / Remote*

The SmartDeal product moved to CIAN and I continued working on it. Official title: Senior Frontend Developer. Since January 2024 — frontend tech lead for SmartDeal; **since February 2026** — team lead and line manager of 5 people (2 frontend developers, iOS, Flutter, QA), technical direction for three frontend applications and a mobile app, working with SRE and platform teams.

**Development and products**

- Build fintech applications for SmartDeal in React / TypeScript and Angular (v7–v20): tens of screens, thousands of users, 2–3 releases a month across web and mobile; automated formal document generation with a Node.js pipeline, reducing manual work for support and accounting
- Launched CIAN's [electronic deal registration page](https://www.cian.ru/registraciya-sdelki) on cian.ru — a React SSR frontend microservice: led the team (a frontend developer and a QA engineer, working with a product owner) and developed it myself; wrote 15 Playwright E2E tests running in CI and set up SLI/SLO and alerts in ELK
- Led the full rewrite of the SmartDeal mobile app from React Native to Objective-C (iOS) and Flutter (Android); the native version works more reliably with the CryptoPro DSS SDK. The app is released: [App Store](https://apps.apple.com/ru/app/smartdeal-%D1%80%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%86%D0%B8%D1%8F-%D1%81%D0%B4%D0%B5%D0%BB%D0%BE%D0%BA/id1633996616) · [Google Play](https://play.google.com/store/apps/details?id=ru.practus.smartdeal) · [RuStore](https://www.rustore.ru/catalog/app/ru.practus.smartdeal). I built the first React Native version myself

**Quality and reliability**

- Configured alerting and business SLOs in Prometheus / Grafana / ELK and rolled out a single frontend logging contract across several applications within security and network-connectivity constraints: incidents and defects are more often detected before customers report them. Worked with SRE and platform teams to introduce on-call rotations and automate postmortems
- Introduced automated frontend testing (2026). An audit of two SPAs showed that 68% of test files were smoke tests with no assertions; replaced them in critical flows (signing, e-signature issuance, state fee, authorization) with behavioral tests — smoke-only files went from 79 to 34, and the new checks surfaced defects. Added tests based on mutation testing (Stryker): the mutation score of the INN / SNILS / OGRN validators rose from 66.7% to 88.6%
- Moved the CI test stage to a fast non-isolated suite and an isolated suite for tests with shared state: measured run time per shard dropped from 61 to 25 s; the test stage memory limit was reduced from 6 to 3 GB
- Introduced a team testing standard: a changed-lines coverage check (70% threshold), a lint rule banning tests without assertions, the first frontend Definition of Done, a review checklist and an AI skill for unit tests; verified the results with QA and handed the standard over to the team

**Technical decisions and leadership**

- Wrote and defended an ADR for a multilingual public website: the chosen option without a server runtime (instead of an SSR microservice) was implemented and the site is live
- Introduced frontend/backend API contract agreement through a Decision Record Log and, together with QA, Definition of Ready/Done checkpoints: after pilots they became the team standard, and delivery is measured against these stages
- Run 1:1s, retrospectives and demos and give regular feedback; led two performance review cycles, take part in hiring and quarterly planning; distributed ownership areas to reduce the bus factor

### Frontend Developer → Team Lead Frontend — SmartDeal.pro
*2021 – Jan 2024 · Moscow / Remote · team lead since 2022*

- Joined a product team of ~15 as its only frontend developer; in 2022, when frontend grew to 3 people, became team lead: estimates and deadlines, Scrum ceremonies, code review, aligning decisions with analysts and designers
- Designed the architecture of a large React application and a component design system shared by two SmartDeal projects, which simplified their maintenance; migrated frontend modules to React + TypeScript
- Personally built the SmartDeal electronic-signature mobile app in React Native for iOS and Android, integrating cryptographic providers and CryptoPro DSS
- Improved Core Web Vitals and reduced memory usage of the React application (profiling, eliminating unnecessary re-renders, code splitting); after that, customer reports of browser freezes stopped
- Set up server-state management with React Query: caching and background data refetching

### Frontend Engineer — Dinav Oy
*2020 – 2021 · Finland / Remote*

- Built React interfaces for radar and situational-awareness systems
- Implemented real-time visualization of high-frequency data streams with WebSocket and WebGL and optimized rendering performance
- Worked with an event-driven architecture on RabbitMQ; covered functionality with unit tests

### Contract Projects (Freelance)
*2019 – 2020 · Remote*

- **Medacom Technology (USA):** trade-sector products — frontend in Angular, React and Next.js (TypeScript), backend in Java / Spring, CI
- **Dislang (Latvia):** transport and maritime logs — React / Redux, TypeScript, unit and E2E tests

### Software Web Developer — Lanit-Tercom
*May 2016 – Nov 2019 · Saint Petersburg*

- Built the frontend of medical and industrial systems (EMIAS, GPN, MDClone and others) in Angular, React / Redux and TypeScript; took part in estimation, code review, unit and E2E testing

### Software Web Developer — Electronic Components Ltd.
*Jan 2012 – May 2016 · Saint Petersburg*

- Built and maintained an e-commerce CRM: backend in PHP / Laravel with MySQL and PostgreSQL, UI in JavaScript / jQuery / Vue; estimated tasks and planned timelines

---

## Key Skills

- **Frontend:** `React.js`, `TypeScript`, `JavaScript`, `React Query`, `Redux`, `Angular` (v7–v20), `React Native`, `Next.js`, `SSR`, `WebSocket`, `WebGL`.
- **Architecture & quality:** large-SPA architecture, design systems, performance profiling, `ADR`, `Code Review`, `Vitest`, `Playwright`, `Unit / E2E`, mutation testing (`Stryker`).
- **Leadership & delivery:** line management, 1:1s and SBI feedback, performance reviews, hiring, quarterly planning, `DoR / DoD`, Decision Record Log, cross-team coordination.
- **Observability & infrastructure:** `Prometheus`, `Grafana`, `ELK`, SLOs and alerting, on-call and postmortems, `CI/CD`, `Jenkins`, `Git`, `Docker`.
- **Backend:** `Node.js`, `Java / Spring`, `PHP / Laravel`, `REST APIs`, `RabbitMQ`, `PostgreSQL`, `MySQL`.
- **AI tooling:** `Claude Code`, `MCP`, AI skills for the team, reviewing generated code.

---

## Personal Projects

- **MCP servers for Jira and Confluence** — give AI assistants access to tasks and documentation in corporate Jira and Confluence; TypeScript / Node.js npm packages with browser-based SSO (built on an extended open-source Jira MCP server). [Jira MCP](https://www.npmjs.com/package/@apo100l/mcp-jira-server) · [Confluence MCP](https://www.npmjs.com/package/@apo100l/mcp-conf-server)
- **Vigil** — local-first application security scanner: runs a suite of OSS scanners in Docker and validates findings with Claude Code; analyzes a copy of the repository whose history has secrets replaced with placeholders. SARIF / Markdown reports, runs in CI. [GitHub](https://github.com/apo100l/vigil)

---

## Independent Practice

**Self-employed Web Developer & Technical Consultant** (not currently active)
Code audits, performance optimization, SEO and technical fixes, and AI-assisted engineering for business clients.

---

## Education

**Peter the Great St. Petersburg Polytechnic University**
Engineer's Degree — Computers, Complexes, Systems and Networks
*Faculty of Technical Cybernetics · 2008 – 2012*

---

## Languages

- **Russian** — Native
- **English** — B2

