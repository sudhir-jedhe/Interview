# **8. Cross-Scenario Architecture Comparison**

These seven scenarios use many of the same architectural principles, but their priorities differ.

| Scenario                | Biggest challenge             | Recommended solution               |
| ----------------------- | ----------------------------- | ---------------------------------- |
| Banking dashboard       | Security and data integration | Feature-based architecture + BFF   |
| E-commerce              | Search, cart, checkout        | Server state + API integration     |
| Multi-tenant SaaS       | Tenant isolation              | Tenant-aware architecture          |
| Real-time notifications | Live event delivery           | WebSocket / SSE                    |
| Large data table        | Rendering and data volume     | Server pagination + virtualization |
| Authentication platform | Identity and permissions      | OIDC + centralized identity        |
| Component architecture  | Reusability and consistency   | Design system + component library  |

## **8.1 Which technologies would you choose?**

| Requirement         | Technology options                |
| ------------------- | --------------------------------- |
| Frontend            | React + TypeScript                |
| Routing             | React Router                      |
| Local state         | useState / useReducer             |
| Global client state | Redux Toolkit / Zustand           |
| Server state        | TanStack Query / RTK Query        |
| Forms               | React Hook Form                   |
| Validation          | Zod                               |
| API communication   | Fetch / Axios                     |
| Real-time           | WebSocket / SSE                   |
| Large tables        | TanStack Table + TanStack Virtual |
| UI components       | Custom design system              |
| Documentation       | Storybook                         |
| Testing             | Vitest / Jest + RTL               |
| E2E testing         | Playwright / Cypress              |
| Monorepo            | Nx / Turborepo                    |
| Micro frontends     | Module Federation                 |
| SSR                 | Next.js                           |
| Monitoring          | Sentry / Datadog                  |
| CI/CD               | GitHub Actions                    |
| Deployment          | Docker + Nginx + CDN              |

These are technology options, not requirements to use every tool in every project.

