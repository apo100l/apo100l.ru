# Aleksandr Apostol

**Frontend Tech Lead**
React / TypeScript · Frontend Architecture · Cross-Team Technical Leadership

📍 Saint Petersburg · Tbilisi · Remote
📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
📞 +7 911 024 94 04 · +995 595 004 964

---

## Profile

Frontend Tech Lead with **13+ years of commercial experience**, specializing in **React / TypeScript**. Since February 2026, I have led **three SmartDeal frontend applications** at CIAN and coordinated QA, iOS and Flutter contributors across teams on **one mobile application**. I write architecture decision records (ADRs), contribute to quarterly planning and hiring, hold 1:1s, retrospectives and demos, and give engineers feedback. I introduce process changes within my teams and across adjacent teams.

Deep expertise in **React / TypeScript** — render optimization and performance profiling, server-state management (React Query), large-application architecture and design systems, SSR with Next.js, custom hooks and Suspense. Production experience with **Angular (up to v20)** and **Vue**, plus **Node.js** and **PHP / Laravel** on the backend. A distinct strength area is **DevOps and observability**: Docker, CI/CD, and monitoring setup (Prometheus, Grafana, ELK). Background across fintech, B2B, real-time systems, data visualization, medical and industrial domains. Actively integrate **AI-assisted development tools** (Claude Code, MCP servers, LLM-powered workflows) into day-to-day engineering to accelerate delivery and improve code quality.

---

## Core Strengths

- **Technical leadership** — frontend architecture, ADRs, code reviews, coordination across QA, iOS and Flutter
- **Working with teams** — 1:1s, feedback, hiring, quarterly planning, retrospectives and demos, process changes within and across teams
- **Full-stack delivery** — end-to-end features from database to UI
- **React (deep)** — render optimization and profiling (memo/useMemo/useCallback, eliminating re-renders), server-state with React Query, SSR/Next.js, custom hooks and Suspense, architecture and design systems
- **Other Frontend** — Angular (v7–v20) including legacy, Vue, complex SPAs with tens of screens and thousands of users
- **Backend** — Node.js, PHP/Laravel, REST APIs, event-driven architecture (RabbitMQ), SQL optimization
- **DevOps & observability** — Docker, CI/CD pipelines; monitoring with Prometheus / Grafana / ELK (Elasticsearch + Kibana)
- **AI-augmented engineering** — LLM tooling, Model Context Protocol (MCP) integrations, AI-assisted code audits and refactoring

---

## Tech Stack

**React ecosystem:** React 16–19, Redux / Redux Toolkit, React Query (TanStack Query), custom hooks, Suspense
**Frontend (other):** TypeScript, Angular 7–20, Vue, Next.js (SSR/SSG), Vite, Tailwind CSS, shadcn/ui, Framer Motion, WebGL, HTML5, SCSS/SASS, Webpack, Gulp
**Backend:** Node.js, PHP 5.x–8.x, Laravel, Symfony, Yii, CodeIgniter, Kohana, Zend, REST APIs, WebSockets, RabbitMQ
**Databases:** MySQL, PostgreSQL, MongoDB · SQL optimization
**CMS/CRM:** Bitrix, Joomla, Drupal, ModX
**Testing:** Unit, E2E
**DevOps / Infrastructure:** Docker, CI/CD (build, deploy, pipelines), Git, SVN, Unix/Linux administration, Jira, Trello
**Monitoring / Observability:** Prometheus, Grafana, Elasticsearch, Kibana (ELK) — setup, dashboards, metrics & log analysis
**AI Tooling:** Claude Code, MCP servers (chrome-devtools-mcp, Context7), LLM-assisted development & code audits

---

## Key Skills

`React.js` · `TypeScript` · `JavaScript` · `Redux` · `React Query` · `Next.js` · `Frontend Architecture` · `Technical Leadership` · `ADR` · `Node.js` · `Angular` · `Vue.js` · `PHP` · `Laravel` · `REST APIs` · `WebSockets` · `Git` · `Docker` · `CI/CD` · `Code Review` · `Scrum` · `Unit Testing` · `PostgreSQL` · `Full-Stack Development` · `Fintech`

---

## AI-Augmented Engineering

I bring LLM tooling into the real engineering process, not as experiments:

- Set up and use **MCP servers** (Model Context Protocol) in Claude Code — `chrome-devtools-mcp` integration for in-browser debugging and `Context7` for up-to-date library documentation directly in the development context
- Run **AI-assisted code audits** for business clients: quality analysis, bottleneck detection, optimization recommendations
- Use LLM workflows for generating technical documentation, refactoring legacy modules, and speeding up routine development tasks
- Automated generation of formal documents (contracts, addenda) via Node.js pipelines

---

## Personal Projects for AI Tooling

### MCP servers for Jira and Confluence

Develop and publish npm integrations that connect AI assistants to self-hosted Jira and Confluence using **TypeScript / Node.js**. These projects build on an open-source Jira MCP server, adding corporate SSO through a dedicated Chrome profile and adapting the integration for Confluence.

- [@apo100l/mcp-jira-server](https://www.npmjs.com/package/@apo100l/mcp-jira-server): JQL search, issue retrieval and updates, assignees, status transitions and comments
- [@apo100l/mcp-conf-server](https://www.npmjs.com/package/@apo100l/mcp-conf-server): CQL search, page retrieval and editing, comments and labels, with page-version checks on updates
- PAT, cookie and browser SSO authentication; stdio transport for MCP clients

### Vigil: application security audits with AI review

Develop an application security tool combining a **Python CLI**, scanners running in **Docker** and a **Claude Code** workflow.

- Prepare a Git repository copy with detected secrets removed, orchestrate code and dependency scanners, and consolidate duplicate findings
- Review results through an LLM workflow with separate hypothesis-validation and PoC stages; replay HTTP scenarios in an isolated Docker environment
- Produce SARIF and Markdown reports, with a GitHub Action for CI integration

---

## Professional Experience

### Senior Frontend Developer — CIAN
*Jan 2024 – Present · Moscow / Remote*

**Since February 2026:** technical leadership for three SmartDeal frontend applications and cross-team coordination of QA, iOS and Flutter contributors on one mobile application.

- Write architecture decision records (ADRs) to document architectural decisions
- Authored an ADR for a multilingual public website, comparing an SSR microservice with static generation and proposing a solution without a server runtime based on security and maintenance requirements
- Contribute to quarterly planning and run retrospectives and demos
- Hold 1:1s, give engineers feedback and participate in hiring
- Established frontend/backend API contract agreement during backlog refinement through a Decision Record Log (DRL); in a pilot release, frontend development proceeded without being blocked by backend readiness
- Partnered with QA to introduce Definition of Ready/Done (DoR/DoD) checkpoints for initiatives and releases, including design and task breakdown reviews. In the pilot, required changes were identified after design and before handoff to testing
- Develop and maintain fintech applications with React / TypeScript and Angular (v7–v20), including legacy; conduct code reviews and contribute to testing
- Products with tens of screens used by thousands of users
- Configured alerting and defined business SLOs for monitoring (Prometheus / Grafana / ELK): tracking availability and key product metrics

### Team Lead Frontend / Software Developer — SmartDeal.pro
*2021 – Jan 2024 · Moscow / Remote*

- Led the frontend team for high-tech products in the banking sector
- Owned the delivery process: Scrum/Demo/Retro, estimations, on-schedule completion
- Communication with system analysts and designers
- Code reviews, unit & E2E testing
- Migrated frontend modules to React + TypeScript; long-term product development (3+ years)
- Designed large-application architecture and a reusable component design system
- React performance optimization: profiling, eliminating unnecessary re-renders, code splitting
- Server-state management with React Query (caching, background data refetching)
- **Stack:** React / Redux / React Query, Angular 9/10, TypeScript, native JavaScript, Git, Jira

### Frontend Engineer — Dinav Oy
*2020 – 2021 · Finland / Remote*

- Designed and developed UI for radar and situational-awareness systems in React
- Real-time streaming data visualization in React via WebSocket and WebGL
- Event-driven architecture with RabbitMQ
- Render performance optimization for high-frequency data streams; unit testing

### Contract Projects (Freelance)
*2019 – 2020 · Remote*

A series of independent contracts for clients across different countries and domains:

- **Dislang** *(Latvia)* — transport / maritime logs: React/Redux, TypeScript, native JavaScript, Git, Trello, Unit/E2E testing
- **Medacom Technology** *(USA)* — trade-sector products: Angular 7/8, React, Next.js, TypeScript, Java/Spring, Tomcat, Git, Unix, CI

### Software Web Developer — Lanit-Tercom
*May 2016 – Nov 2019 · Saint Petersburg*

- Projects: EMIAS / GPN / MDClone and others
- Scrum/Demo/Retro, estimations, on-schedule delivery, code reviews, unit & E2E testing
- **Stack:** Angular, React/Redux, TypeScript, native JavaScript, Java/Spring, Tomcat, Git/SVN, Unix, CI

### Software Web Developer — Electronic Components Ltd.
*Jan 2012 – May 2016 · Saint Petersburg*

- Built and maintained an e-commerce CRM system
- Estimations, delivery scheduling, communication with analysts and designers
- **Stack:** PHP 5.3–5.6, Laravel, SQL/MySQL/PostgreSQL, native JS, jQuery, Vue

---

## Independent Practice

**Self-employed Web Developer & Technical Consultant**
Code audits, performance optimization, SEO/technical fixes, and AI-assisted engineering for business clients.

---

## Education

**Peter the Great St. Petersburg Polytechnic University**
Engineer's Degree — Computers, Complexes, Systems and Networks
*Faculty of Technical Cybernetics · 2008 – 2012*

---

## Languages

- **Russian** — Native
- **English** — A2/B1

---

*References available upon request.*
