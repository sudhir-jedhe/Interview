# What Is a Micro-Frontend Architecture?

## 1. Definition
A **Micro-Frontend (MFE)** splits a large frontend application into smaller, independently built, tested, and deployed vertical slices owned by separate autonomous teams — composed together at build time or runtime into one seamless user experience.

## 2. Integration Strategies Compared

| Strategy | When Composed | Pros | Tradeoffs |
| :--- | :--- | :--- | :--- |
| **Webpack / Vite Module Federation** | Runtime (browser) | True independent deploys, shared singleton React | Runtime version drift, config complexity |
| **Build-time npm packages** | CI build time | Simple, strong TS contracts | Requires rebuilding shell on every change |
| **Edge / Server-Side Composition** | Request time (CDN/SSR) | Fast TTFB, SEO-friendly | Complex routing & shared client state |
| **`<iframe>` isolation** | Runtime | Total CSS/JS sandbox | Poor UX (modals, routing, a11y, sizing) |

## 3. When NOT to Use Micro-Frontends

> **Answer:** Avoid MFEs for small teams (< 15–20 frontend devs) or tightly coupled UIs. Start with a **modular monolith / monorepo (Turborepo + pnpm)** — you get clean boundaries without distributed runtime complexity.

## 4. Production Pillars
- Wrap every remote MFE in a **React Error Boundary** + fallback UI so one failing remote never crashes the shell.
- Share a single **design system** + **auth session** contract + **RUM observability** tagged by MFE name.
