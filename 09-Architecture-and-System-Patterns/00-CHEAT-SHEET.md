# Architecture, OOP, SOLID & Design Patterns — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-OOP-Principles/](01-OOP-Principles/README.md)

---

## 1. SOLID Principles at a Glance

| Letter | Principle | One-Line Rule |
| :---: | :--- | :--- |
| **S** | Single Responsibility | A module/class should have one reason to change |
| **O** | Open / Closed | Open for extension, closed for modification |
| **L** | Liskov Substitution | Subtypes must safely replace their base type |
| **I** | Interface Segregation | Prefer small, focused interfaces over fat ones |
| **D** | Dependency Inversion | Depend on abstractions, not concrete implementations |

---

## 2. GoF Design Patterns You Actually Use in JS/React

| Category | Pattern | Everyday Example |
| :--- | :--- | :--- |
| **Creational** | Factory | `createApiClient(env)` |
| **Creational** | Singleton | Logger / DB pool instance |
| **Structural** | Adapter | Normalize third-party API response shape |
| **Structural** | Facade | Custom hook wrapping complex store/API calls |
| **Structural** | Decorator | HOC / Express middleware |
| **Behavioral** | Observer / Pub-Sub | DOM events, RxJS, Redux store, EventEmitter |
| **Behavioral** | Strategy | Pluggable validation/payment/sorting strategies |
| **Behavioral** | Command | Undo/redo history stacks |

---

## 3. Monolith vs. Microservices vs. Micro-Frontends

| Architecture | Pros | Main Tradeoff |
| :--- | :--- | :--- |
| **Modular Monolith** | Simple deploy, easy refactors, strong types | Single scaling unit |
| **Microservices** | Independent scaling, team autonomy, polyglot | Distributed latency, tracing, eventual consistency |
| **Micro-Frontends** | Independent team deploys, incremental migration | Shared design system, bundle duplication, runtime coupling |

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Why do modern React codebases favor **composition over inheritance**?
<details><summary>Show Answer</summary>

Deep inheritance hierarchies create rigid coupling. Composition (`children`, render props, custom hooks, HOCs) lets you combine independent behaviors flexibly without fragile base-class bugs.
</details>

### Q2. In Micro-Frontends, what problem does **Webpack Module Federation** solve?
<details><summary>Show Answer</summary>

It allows separately built & deployed apps to **dynamically load remote modules at runtime** while sharing singleton dependencies (like `react` and `react-dom`) so they aren't bundled twice.
</details>

### Q3. When should you NOT split a monolith into microservices?
<details><summary>Show Answer</summary>

When the team is small, domain boundaries aren't stable yet, or you lack automated CI/CD, distributed tracing, and contract testing. Start with a **modular monolith**!
</details>
