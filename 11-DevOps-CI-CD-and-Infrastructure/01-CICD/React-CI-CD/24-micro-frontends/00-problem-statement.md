# **Micro Frontends — Senior React Developer Explanation**

Micro Frontends are an architectural approach for building large frontend applications by splitting them into independently developed and potentially independently deployed frontend applications.

The most important distinction:

**Micro Frontends solve organizational and deployment problems, not simply component-size problems.**

For example, imagine a banking application with multiple teams:

- User team owns customer profiles.
- Payments team owns payments.
- Reports team owns financial reports.
- Platform team owns authentication, navigation and shared infrastructure.

Each team can own its frontend independently while users experience one unified application.

## **1. What are Micro Frontends?**

### **Traditional Monolithic Frontend**

One React application contains all features.

**Single React Application**

**User Module**

**Payment Module**

**Reports Module**

**Cart Module**

One application, typically one build and deployment pipeline.

Advantages:

- Simple deployment.
- Easy local development.
- Shared dependencies.
- Straightforward communication.
- Easier end-to-end testing.

Disadvantages as the organization grows:

- Teams may block each other.
- Build times can increase.
- Shared releases create coordination overhead.
- Ownership boundaries become unclear.

### **Micro Frontend Architecture**

Split the application into independently owned applications.

**Main Shell / Container**

Routing · Navigation · Authentication integration · Layout

**User App**

Team A

Independent deployment

**Cart App**

Team B

Independent deployment

**Reports App**

Team C

Independent deployment

One user experience composed from multiple frontend applications.

Each application can have:

- Its own repository or clearly isolated codebase.
- Its own build pipeline.
- Its own deployment.
- Its own team ownership.
- Its own testing strategy.

However, independent deployment is an architectural capability, not an automatic guarantee. The integration and release process must be designed to support it.

## **2. Why use Micro Frontends?**

| Benefit                | Practical example                                        |
| ---------------------- | -------------------------------------------------------- |
| Independent deployment | Payments team deploys without rebuilding Reports         |
| Team autonomy          | Teams own their domain and release schedule              |
| Smaller codebases      | Each team maintains a focused application                |
| Technology flexibility | Different teams can use compatible frontend technologies |
| Clear ownership        | Errors and feature changes have identifiable owners      |
| Scalability            | Teams can grow independently                             |

### **Important senior-level distinction**

Micro Frontends do not automatically improve:

- Runtime performance.
- Application loading speed.
- Code quality.
- Maintainability.
- Developer productivity.

In fact, they can make each of these worse if poorly designed.

For example, three independently deployed React applications may each load their own React runtime, increasing JavaScript size and memory usage.

## **3. Common Micro Frontend approaches**

### **A. Module Federation**

Useful for runtime module composition

Module Federation allows independently built applications to expose and consume modules at runtime.

Example:

```plaintext
Host Application
      |
      | loads remote module
      |
      +------ User Remote
      |
      +------ Payment Remote
      |
      +------ Reports Remote
```

Webpack Module Federation is a common implementation. Modern bundler ecosystems also have federation solutions.

Example conceptual configuration:

**Host application**

```javascript
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    user: "user@http://localhost:3001/remoteEntry.js",
    payment: "payment@http://localhost:3002/remoteEntry.js",
  },
});
```

**User remote**

```javascript
new ModuleFederationPlugin({
  name: "user",
  filename: "remoteEntry.js",
  exposes: {
    "./UserApp": "./src/UserApp",
  },
});
```

Host application:

```typescript
import React, { Suspense, lazy } from "react";

const UserApp = lazy(
  () => import("user/UserApp")
);

export function App() {
  return (
    <Suspense fallback={<p>Loading user module...</p>}>
      <UserApp />
    </Suspense>
  );
}
```

This is conceptual Webpack configuration; production setup also requires TypeScript declarations, remote URL management, shared dependency policy and deployment configuration.

**Important:** A remote module can fail to load after deployment. Use an error boundary and a meaningful fallback around remote applications.

### **B. Single-SPA**

Single-SPA manages multiple frontend applications within one browser environment.

Each application can register lifecycle functions:

```typescript
registerApplication({
  name: "@company/user",
  app: () => import("@company/user"),
  activeWhen: ["/user"],
});
```

The framework determines which application should be mounted based on the current route.

Useful when:

- Different applications have separate lifecycle management.
- Multiple frameworks must coexist.
- Teams need independent application registration.

### **C. Iframe-based Micro Frontends**

Each application runs in its own iframe.

**Main Application**

**IFRAME BOUNDARY**

**Payments**

**Reports**

Separate document and JavaScript execution contexts.

Advantages:

- Stronger browser-level isolation.
- CSS isolation.
- Independent runtime environments.
- Useful for third-party or legacy applications.

Disadvantages:

- Cross-frame communication complexity.
- Authentication integration.
- Navigation and deep-link handling.
- Responsive layout challenges.
- Accessibility and focus management.
- Additional resource usage.

Use `postMessage` with strict origin validation for cross-origin communication. Never trust arbitrary messages from an iframe.

## **4. How should the Main Shell work?**

The Main Shell is responsible for application-wide capabilities, not every business feature.

Typical responsibilities:

| Main Shell owns                  | Individual Micro Frontend owns  |
| -------------------------------- | ------------------------------- |
| Global navigation                | Feature-specific screens        |
| Route composition                | Feature-specific routes         |
| Authentication integration       | Feature permissions and UI      |
| Global layout                    | Feature layout                  |
| Shared design system integration | Feature components              |
| Global error handling            | Feature-specific error handling |
| Application-level telemetry      | Feature-level telemetry         |

### **Example React structure**

```plaintext
apps/
├── shell/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   ├── auth/
│   │   └── layout/
│   └── package.json
│
├── user/
│   ├── src/
│   │   ├── UserApp.tsx
│   │   └── features/
│   └── package.json
│
├── payments/
│   ├── src/
│   │   ├── PaymentApp.tsx
│   │   └── features/
│   └── package.json
│
└── reports/
    ├── src/
    │   ├── ReportsApp.tsx
    │   └── features/
    └── package.json
```

The shell should not become a central application that owns all business logic. Otherwise, the architecture simply recreates a monolith with extra deployment complexity.

## **5. How do Micro Frontends communicate?**

This is one of the most important architectural decisions.

Suppose the user updates their profile, and the Reports application needs to refresh its customer information.

There are several approaches.

