# **13. Monorepos with Nx and Turborepo**

## **13.1 What is a Monorepo?**

A Monorepo (Monolithic Repository) is a repository that contains multiple applications and shared packages.

Instead of maintaining separate Git repositories for every application, teams can manage related projects in one repository.

### **Without Monorepo**

```text
Git Repositories
|
|-- banking-shell
|
|-- payment-app
|
|-- investment-app
|
|-- shared-components
|
|-- shared-utils
```

Problem:

- Shared code must be versioned and distributed.
- Dependency upgrades can become difficult.
- Cross-project changes require coordination.
- Multiple repositories need separate CI/CD pipelines.

### **With Monorepo**

```text
enterprise-platform/
|
|-- apps/
|   |
|   |-- banking-shell/
|   |-- payment-app/
|   |-- investment-app/
|   |-- admin-app/
|
|-- packages/
|   |
|   |-- ui-components/
|   |-- design-system/
|   |-- shared-utils/
|   |-- authentication/
|   |-- api-client/
|
|-- package.json
|-- nx.json / turbo.json
```

[🚀 React Monorepo Architecture with pnpm Workspaces | by Jasmin Bhesaniya | Medium](https://images.openai.com/static-rsc-4/DqxNl8Y6QKIYU0IGzBnTpxUy-3xRO0VrkelNBDQCPkKK3GiXZfIYQzNzC7_aU6GJIc6FneycEj1uq6ufhUGhMkdTBq9MCv1YqAVvSf-RmOCmM6d9ozHp7wUNEz8o2PHFh9w82dC7u2feMWIbtZoqBcwJEAUSwxRzt5g4VJ8z3rQ?purpose=inline)

[medium.com](https://medium.com/%40jasminbhesaniya/react-monorepo-architecture-with-pnpm-workspaces-fb5c4d3e89b4?utm_source=chatgpt.com)

### **Benefits**

1. Shared code management.
2. Centralized dependency management.
3. Easier cross-project refactoring.
4. Consistent development standards.
5. Shared component libraries.
6. Build and test orchestration.
7. Dependency-aware CI/CD.

### **Disadvantages**

- Repository can become large.
- Build orchestration becomes important.
- Dependency boundaries need enforcement.
- CI/CD configuration can be complicated.
- Teams need clear ownership and contribution rules.

## **13.2 What is Nx?**

Nx is a build system and development platform for managing monorepos.

It supports:

- Multiple applications.
- Shared libraries.
- Dependency graphs.
- Affected builds and tests.
- Build caching.
- Task orchestration.
- Code generation.
- Dependency boundary enforcement.
- CI optimization.

### **Nx Project Structure**

```text
banking-platform/
|
|-- apps/
|   |
|   |-- banking-web/
|   |-- admin-web/
|   |-- payment-web/
|
|-- libs/
|   |
|   |-- shared/
|   |-- ui/
|   |-- authentication/
|   |-- payment-data-access/
|
|-- nx.json
|-- package.json
```

### **Example: Create an Nx React Workspace**

```bash
npx create-nx-workspace@latest banking-platform
```

Follow the workspace setup prompts to choose the appropriate React or integrated workspace configuration.

For an existing workspace with the React plugin installed, commands commonly include:

```text
nx show projects
```

List workspace projects.

```text
nx build banking-web
```

Build the banking application.

```text
nx test banking-web
```

Run its tests.

```text
nx graph
```

Visualize project dependencies.

```text
nx affected -t build
```

Build projects affected by changes, based on Nx's project graph and the selected comparison range.

### **Nx Dependency Graph**

Imagine:

```text
banking-web
     |
     +------> ui-library
     |
     +------> authentication
     |
     +------> payment-data-access
                     |
                     v
                 api-client
```

Nx can understand these project relationships and determine which tasks may need to run after a change.

### **Nx Caching**

Suppose a shared UI library has not changed.

Nx can reuse a previous build result when the task inputs and configuration match the cached result.

This avoids unnecessary work.

Nx can also support distributed caching and task execution, depending on the workspace and configured services.

## **13.3 What is Turborepo?**

Turborepo is a high-performance build system for JavaScript and TypeScript monorepos.

It focuses on:

- Task orchestration.
- Build caching.
- Dependency-aware execution.
- Parallel task execution.
- Remote caching.
- Workspace integration.

### **Turborepo Project Structure**

```text
banking-platform/
|
|-- apps/
|   |
|   |-- web/
|   |-- admin/
|   |-- payments/
|
|-- packages/
|   |
|   |-- ui/
|   |-- shared-utils/
|   |-- eslint-config/
|   |-- tsconfig/
|
|-- package.json
|-- turbo.json
```

### **Example: Root package.json**

```json
{
  "name": "banking-platform",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev",
    "test": "turbo run test",
    "lint": "turbo run lint"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  }
}
```

### **Example: turbo.json**

```json
{
  "$schema": "https://turborepo.dev/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "build/**"]
    },
    "test": {
      "dependsOn": ["^build"],
      "outputs": ["coverage/**"]
    },
    "lint": {
      "outputs": []
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

`dependsOn: ["^build"]` means a project's dependency projects should have their build tasks completed first.

Commands:

```bash
npx turbo run build
```

```bash
npx turbo run test
```

```bash
npx turbo run lint
```

```bash
npx turbo run build --filter=web
```

The exact task names and filters depend on your workspace configuration.

## **13.4 Nx vs Turborepo**

| Feature               | Nx                                             | Turborepo                                       |
| --------------------- | ---------------------------------------------- | ----------------------------------------------- |
| Primary focus         | Monorepo platform and build system             | Monorepo task orchestration                     |
| Dependency graph      | Built-in project graph                         | Task/package dependency graph                   |
| Task caching          | Yes                                            | Yes                                             |
| Remote caching        | Yes                                            | Yes                                             |
| Code generators       | Extensive                                      | More focused on task workflows                  |
| Dependency boundaries | Built-in tooling and plugins                   | Usually enforced through other tooling          |
| Framework integration | Broad plugin ecosystem                         | Works with many framework ecosystems            |
| Best fit              | Large workspaces needing architectural tooling | Workspaces needing efficient task orchestration |

**Interview point:** Nx and Turborepo are not alternatives to React, Webpack, or Vite. They operate at the repository and build-orchestration level.

A project can use React with Vite inside an Nx or Turborepo monorepo.

## **13.5 Shared Packages in a Monorepo**

Example:

```text
packages/
|
|-- ui/
|   |-- src/
|       |-- Button.tsx
|       |-- Input.tsx
|       |-- Modal.tsx
|
|-- shared-utils/
|   |-- src/
|       |-- dateFormatter.ts
|       |-- currencyFormatter.ts
|
|-- api-client/
|   |-- src/
|       |-- httpClient.ts
```

An application can consume shared packages:

```js
import { Button } from "@banking/ui";

import { formatCurrency } from "@banking/shared-utils";
```

This allows multiple applications to reuse the same implementation.

### **Monorepo vs Microfrontend**

These concepts solve different problems.

| Monorepo                                     | Microfrontend                                         |
| -------------------------------------------- | ----------------------------------------------------- |
| Repository organization strategy             | Frontend architecture strategy                        |
| Multiple projects in one repository          | Multiple independently composed frontend applications |
| Shared source code is convenient             | Runtime integration may be required                   |
| Can use one or multiple deployment pipelines | Often supports independent deployment                 |
| Can contain a monolithic frontend            | Can contain multiple microfrontends                   |

You can have:

- A monorepo containing a monolithic React application.
- A monorepo containing multiple microfrontends.
- Multiple repositories containing microfrontends.
- A monorepo containing several independent React applications.

