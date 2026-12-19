# Aleksandr Apostol

**Senior Frontend Engineer / Frontend Tech Lead**
React / TypeScript · Frontend Architecture · Quality & Testing · Fintech · Technical Leadership

📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
📞 +7 911 024 94 04 · +995 595 004 964

---

## Profile

Frontend engineer and team lead with **14+ years of commercial software development**: about 10 years in frontend (**React / TypeScript**, Angular), preceded by backend work in PHP / Laravel (2012–2016) and later Java / Spring (2019–2020) and Node.js automation. I lead the **SmartDeal team at CIAN** — 5 people across frontend, iOS, Flutter and QA — and own the technical direction of three frontend applications and a mobile app.

I have worked on SmartDeal since 2021: I joined as its only frontend developer and became team lead in 2022. I designed the React application architecture and design system, personally built the React Native e-signature app, and later led its full rewrite to native iOS and Flutter. In 2026 I built out automated frontend testing: an audit, faster CI, behavioral and mutation tests, and a team-wide standard.

---

## Professional Experience

### Senior Frontend Developer — CIAN
*Jan 2024 – Present · Moscow / Remote*

The SmartDeal product moved to CIAN and I continued working on it. **Since February 2026:** team lead and line manager of 5 people (2 frontend developers, iOS, Flutter, QA); technical direction for three frontend applications and a mobile app; working with SRE and platform teams.

- Build fintech applications for SmartDeal in React / TypeScript and Angular (v7–v20): tens of screens, thousands of users, 2–3 releases a month across web and mobile. Automated the generation of formal documents with a Node.js pipeline
- Led a frontend developer and a QA engineer, working with a product owner, and built a React SSR frontend microservice for CIAN's [electronic deal registration page](https://www.cian.ru/registraciya-sdelki); wrote 15 Playwright E2E tests running in CI and set up SLI/SLO and alerts in ELK
- Led the rewrite of the SmartDeal mobile app from React Native (the first version I built myself) to Objective-C on iOS and Flutter on Android to improve CryptoPro DSS integration. The app has been fully rewritten and released: [App Store](https://apps.apple.com/ru/app/smartdeal-%D1%80%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D1%80%D0%B0%D1%86%D0%B8%D1%8F-%D1%81%D0%B4%D0%B5%D0%BB%D0%BE%D0%BA/id1633996616) · [Google Play](https://play.google.com/store/apps/details?id=ru.practus.smartdeal) · [RuStore](https://www.rustore.ru/catalog/app/ru.practus.smartdeal)
- Wrote and defended an ADR for a multilingual public website, comparing an SSR microservice with static generation. The chosen option without a server runtime was implemented and the site is live
- Made delivery and quality measurable: introduced frontend/backend API contract agreement through a Decision Record Log and, together with QA, Definition of Ready/Done checkpoints. After pilots I ran a team demo; the practices became the team standard and delivery is now measured against these stages
- Run 1:1s, retrospectives and demos, and give feedback using the SBI model (Situation–Behavior–Impact); led two performance review cycles and take part in hiring and quarterly planning. Distributed ownership areas and shared technical context to reduce the bus factor
- Configured alerting and business SLOs in Prometheus / Grafana / ELK and rolled out a single frontend logging contract across several applications within security and network-connectivity constraints. Worked with SRE and platform teams to introduce on-call rotations and automate postmortems

**Automated frontend testing for SmartDeal (2026)**

- Audited the tests of two SPAs: 68% of test files were smoke tests with no assertions, line coverage was inflated by import side effects, and CI time went into building the import graph rather than running tests
- Sped up the CI test stage: split Vitest into a fast (non-isolated) and an isolated project and tuned Jenkins agent resources — in an experiment, run time per shard dropped by 59% (61 → 25 s) and the memory limit went from 6 to 3 GB; moved full coverage and mutation testing to a separate post-release master build
- Rewrote smoke tests for critical scenarios as behavioral tests: smoke-only files went from 79 to 34, with none left in critical scenarios. Covered signing, e-signature issuance, state-fee and authorization sagas with 113 tests (previously 2 test files for 322 saga files) and wrote 187 first-wave tests for the admin app; the tests surfaced defects in critical scenarios
- Introduced incremental mutation testing (Stryker) for 11 critical modules: baseline mutation score 35.8%, incremental runs of 3–7 minutes instead of 29. Added tests for surviving mutants — the mutation score for Russian tax, social-insurance and company-registration number validation (INN / SNILS / OGRN) rose from 66.7% to 88.6%
- Introduced a changed-lines coverage check (70% threshold) in both SPAs with an exception process for urgent fixes, and a lint rule banning tests without assertions; wrote the team's first frontend Definition of Done, review checklist, PR template and an AI skill for writing unit tests. Ran a team demo, verified the results with QA and handed the standard and skill over to the team to evolve

### Frontend Developer → Team Lead Frontend — SmartDeal.pro
*2021 – Jan 2024 · Moscow / Remote · team lead since 2022*

- Joined a product team of ~15 as its only frontend developer; in 2022, when frontend grew to 3 people, became team lead: estimates and deadlines, Scrum ceremonies, code review, aligning decisions with analysts and designers
- Designed the architecture of a large React application and a reusable component design system; migrated frontend modules to React + TypeScript
- Personally built the SmartDeal electronic-signature mobile app in React Native for iOS and Android, integrating cryptographic providers and CryptoPro DSS
- Optimized React application performance: profiling, eliminating unnecessary re-renders, code splitting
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

- **MCP servers for Jira and Confluence** — TypeScript / Node.js npm packages connecting AI assistants to corporate services; extended an open-source Jira MCP server with browser-based SSO and a Confluence adaptation. [Jira MCP](https://www.npmjs.com/package/@apo100l/mcp-jira-server) · [Confluence MCP](https://www.npmjs.com/package/@apo100l/mcp-conf-server)
- **Vigil** — local-first application security scanner: a Python CLI scrubs secrets from git history, runs OSS scanners in Docker and produces SARIF / Markdown reports, running in CI without an LLM; a separate Claude Code workflow validates findings and documents reproducible exploitation steps. [GitHub](https://github.com/apo100l/vigil)

---

## Independent Practice

**Self-employed Web Developer & Technical Consultant**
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

---

*References available upon request.*
