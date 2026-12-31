# **Senior React Developer Interview Preparation**

These questions test whether you can make sound engineering decisions, diagnose production problems, design maintainable frontend architecture, and take ownership of features.

I'll cover each topic with practical examples, senior-level considerations, and interview-ready answers.

# **1. React Performance & Optimization**

## **1.1 How do you identify and eliminate unnecessary component re-renders?**

First, I identify whether the re-render is actually causing a performance problem. A component re-render is not automatically bad.

**Debugging tools:**

- React DevTools Profiler: identify frequently rendered components and their render duration.
- React Developer Tools: inspect component props and state.
- Browser Performance panel: identify scripting, layout and rendering bottlenecks.
- Production metrics: Core Web Vitals, interaction latency and long tasks.

### **Example: Unnecessary child re-render**

```javascript
import React, { useState, memo } from "react";

const UserProfile = memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});

function Dashboard() {
  const [count, setCount] = useState(0);

  const user = {
    name: "John",
  };

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <UserProfile user={user} />
    </>
  );
}
```

Even though `UserProfile` is wrapped in `React.memo`, it renders again because `user` is a new object on every parent render.

### **Solution**

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  const user = React.useMemo(
    () => ({
      name: "John",
    }),
    [],
  );

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <UserProfile user={user} />
    </>
  );
}
```

Now the object reference remains stable.

### **Other optimization strategies**

| Problem                          | Solution                                           |
| -------------------------------- | -------------------------------------------------- |
| Unstable object props            | `useMemo` when worthwhile                          |
| Unstable callback props          | `useCallback` when worthwhile                      |
| Expensive child rendering        | `React.memo`                                       |
| Large context updates            | Split contexts or use selector-based subscriptions |
| Large lists                      | Virtualization                                     |
| Unnecessary state updates        | Avoid setting unchanged state                      |
| Expensive calculations           | Profile, then memoize                              |
| State too high in component tree | Move state closer to consumers                     |

**Senior-level point:** Before adding memoization, check whether state can be localized, component boundaries improved, or expensive work removed. Memoization has its own comparison and maintenance costs.

## **1.2 What strategies help reduce JavaScript bundle size?**

The goal is to reduce the JavaScript that users must download, parse, compile and execute.

### **Main strategies**

1. Tree shaking: remove unused exports.
2. Code splitting: divide the application into smaller chunks.
3. Lazy loading: load features when needed.
4. Replace unnecessarily large dependencies.
5. Import only required library modules.
6. Avoid duplicate dependencies.
7. Compress assets using Brotli or gzip.
8. Analyze production bundles.
9. Remove development-only code from production.
10. Use server rendering or static rendering where appropriate to improve initial content delivery.

### **Example: Avoid importing an entire library**

Potentially expensive:

```javascript
import * as lodash from "lodash";
```

More targeted:

```javascript
import debounce from "lodash/debounce";
```

The actual result depends on the library's module format and bundler configuration, so verify the output rather than assuming tree shaking worked.

### **Bundle analysis**

For Vite:

```bash
npm install -D rollup-plugin-visualizer
```

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
});
```

This helps identify large dependencies and unexpectedly large chunks.

## **1.3 How do you improve the overall performance of a React application?**

I approach performance systematically rather than applying memoization everywhere.

| Area        | Optimization                                                |
| ----------- | ----------------------------------------------------------- |
| Rendering   | Reduce unnecessary re-renders                               |
| JavaScript  | Code splitting and tree shaking                             |
| Lists       | Virtualization                                              |
| API         | Caching, pagination and request deduplication               |
| Images      | Responsive images and modern formats                        |
| Network     | Compression and CDN                                         |
| State       | Normalize data and localize state                           |
| Interaction | Debounce expensive search and use transitions appropriately |
| CSS         | Avoid expensive layout and paint patterns                   |
| Monitoring  | Track Web Vitals and real-user performance                  |

### **Example: Large transaction table**

Suppose a financial dashboard displays 50,000 transactions.

Rendering all 50,000 rows creates unnecessary DOM nodes.

Instead, use virtualization:

```bash
npm install @tanstack/react-virtual
```

Conceptually:

```javascript
const rowVirtualizer = useVirtualizer({
  count: transactions.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
  overscan: 5,
});
```

Only visible rows plus a small buffer are rendered.

This reduces DOM work and improves scrolling responsiveness.

### **Web Vitals**

| Metric | What it measures           |
| ------ | -------------------------- |
| LCP    | Loading performance        |
| INP    | Interaction responsiveness |
| CLS    | Visual stability           |

I monitor these metrics in real-user conditions and use browser profiling to investigate the underlying cause.

## **1.4 How do lazy loading and code splitting improve application efficiency?**

**Code splitting** separates the application into multiple JavaScript chunks.

**Lazy loading** delays loading a component or module until it is needed.

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));
const Settings = lazy(() => import("./Settings"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Reports />
    </Suspense>
  );
}
```

A more realistic route-level example:

```javascript
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Reports = lazy(() => import("./pages/Reports"));
const Settings = lazy(() => import("./pages/Settings"));

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/reports",
    element: <Reports />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
]);

function App() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
```

This example uses React Router's data router with lazy React components. For route-level splitting, React Router also supports its own route `lazy` property.

**Benefits:**

- Smaller initial JavaScript payload.
- Faster initial loading for users who don't visit every feature.
- Better separation of feature bundles.
- Less JavaScript to parse and execute initially.

**Trade-off:** Too many small chunks can increase network overhead. Group related features and measure real-world loading performance.

# **2. Reusable Component Design**

## **2.1 How do you build reusable components without making them overly complex?**

I follow a simple principle:

**Build reusable components around stable, repeated UI behavior—not around every possible future requirement.**

Example: a reusable Button.

```javascript
function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

Usage:

```javascript
<Button variant="primary" onClick={save}>
  Save
</Button>

<Button variant="secondary">
  Cancel
</Button>
```

This component owns button presentation and standard button behavior. It does not need to understand business logic such as saving an order or submitting a payment.

### **Design principles**

- Single responsibility.
- Composition over excessive configuration.
- Sensible defaults.
- Accessibility built in.
- Controlled/uncontrolled behavior when appropriate.
- Explicit props and TypeScript types.
- Avoid excessive boolean props.

Bad design:

```javascript
<Button isPrimary isSecondary isLarge isSmall isRounded isSquare />
```

These flags can create contradictory combinations.

Prefer a clear API:

```javascript
<Button variant="primary" size="large" />
```

## **2.2 What factors do you consider when designing a flexible component API?**

I consider:

1. Purpose: what problem does the component solve?
2. API simplicity: are props easy to understand?
3. Composition: can consumers customize content?
4. Accessibility: keyboard, focus and screen-reader support.
5. State ownership: controlled versus uncontrolled.
6. Extensibility: can new variants be added without breaking existing usage?
7. Type safety: are invalid prop combinations prevented?
8. Backward compatibility: will changes break existing consumers?

### **Example: Modal component API**

```javascript
<Modal open={isOpen} onClose={handleClose} title="Delete transaction">
  <p>Are you sure you want to continue?</p>
</Modal>
```

A well-designed Modal should manage:

- Focus placement when opened.
- Focus restoration when closed.
- Escape-key behavior.
- Background interaction and focus management.
- Accessible labeling.
- Appropriate dialog semantics.

The consumer should supply content and business actions.

## **2.3 How do you decide whether a component should be shared or remain feature-specific?**

I look for repeated requirements, stable behavior and clear ownership.

| Shared component     | Feature-specific component |
| -------------------- | -------------------------- |
| Button               | InvestmentSummary          |
| Modal                | PortfolioAllocation        |
| Input                | TaxDeclarationForm         |
| DataTable primitives | TransactionHistory         |
| Dropdown             | BeneficiarySelector        |

### **Example**

Suppose three features need a table.

Instead of creating one highly configurable `UniversalTable` that understands transactions, employees and investments, create:

```plaintext
components/
  DataTable/
    DataTable.jsx
    DataTableHeader.jsx
    DataTableRow.jsx

features/
  transactions/
    TransactionTable.jsx

  investments/
    InvestmentTable.jsx

  employees/
    EmployeeTable.jsx
```

The shared layer handles generic table behavior. Each feature owns its domain-specific columns, formatting and actions.

**Senior-level answer:**

"I don't extract components simply because two files look similar. I look for stable shared behavior and a clear abstraction. I prefer a feature-specific component until a real reuse pattern emerges, because premature abstraction often creates complex APIs."

# **3. API Integration & Backend Collaboration**

## **3.1 How do you manage API failures, loading indicators, and error responses?**

I manage API states explicitly and keep the UI predictable.

A typical API request has four states:

- Idle
- Loading
- Success
- Error

For production applications, I also consider empty results, cancellation, retries and stale responses.

### **Example using a custom hook**

```javascript
import { useEffect, useState } from "react";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}
```

Usage:

```javascript
function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading users...</p>;

  if (error) {
    return <p role="alert">Unable to load users.</p>;
  }

  if (!users.length) {
    return <p>No users found.</p>;
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

For applications with multiple API calls, caching and server-state synchronization, I would generally consider TanStack Query rather than implementing all request lifecycle management manually.

### **Production considerations**

| Scenario             | Handling                                        |
| -------------------- | ----------------------------------------------- |
| 400                  | Display validation feedback                     |
| 401                  | Refresh authentication or request login         |
| 403                  | Display authorization message                   |
| 404                  | Show not-found state                            |
| 409                  | Handle conflict or duplicate operation          |
| 429                  | Respect rate-limit information and retry policy |
| 500                  | Show generic server error                       |
| Network failure      | Show retry option                               |
| Request cancellation | Avoid treating it as an error                   |

Never expose internal stack traces or sensitive backend error details to the frontend.

## **3.2 How do you approach tasks involving backend dependencies?**

I start by clarifying the feature requirements and the API dependency before implementing the UI.

My approach:

1. Understand the business requirement.
2. Identify the required data and user interactions.
3. Discuss the API contract with the backend developer.
4. Agree on request/response structures.
5. Agree on validation and error responses.
6. Use mock data or a mock API if the backend is not ready.
7. Integrate with the real endpoint.
8. Test success, failure, empty and edge cases.
9. Validate the complete feature with QA.

### **Example: Portfolio dashboard**

Frontend requires:

```http
GET /api/portfolio/summary
```

Expected response:

```json
{
  "totalValue": 500000,
  "investedAmount": 400000,
  "profitLoss": 100000,
  "currency": "INR"
}
```

While the backend is being developed, I can create a mock implementation that follows the agreed contract.

```javascript
export async function getPortfolioSummary() {
  return {
    totalValue: 500000,
    investedAmount: 400000,
    profitLoss: 100000,
    currency: "INR",
  };
}
```

The component can be developed and tested without waiting for the backend.

When the actual endpoint is ready, replace the mock implementation in the service layer rather than changing every component.

## **3.3 How do you collaborate with backend developers to define and maintain API contracts?**

I prefer agreeing on the API contract before parallel frontend and backend implementation begins.

A contract should define:

- Endpoint and HTTP method.
- Request parameters and body.
- Response structure.
- Field types and nullability.
- Validation rules.
- Authentication and authorization.
- Error response format.
- Pagination and sorting.
- Idempotency requirements for relevant operations.
- Versioning and compatibility expectations.

### **Example API contract**

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json
Idempotency-Key: order-request-123
```

Request:

```json
{
  "productId": "P101",
  "quantity": 2
}
```

Success response:

```json
{
  "orderId": "ORD101",
  "status": "PENDING",
  "totalAmount": 2000
}
```

Validation error:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Invalid request",
  "fieldErrors": {
    "quantity": "Must be greater than zero"
  }
}
```

### **Tools and practices**

| Tool / practice     | Purpose                                |
| ------------------- | -------------------------------------- |
| OpenAPI / Swagger   | API documentation                      |
| Postman             | API testing and sharing                |
| TypeScript types    | Frontend type safety                   |
| Mock Service Worker | Mock API behavior                      |
| Contract tests      | Verify consumer/provider compatibility |
| Git pull requests   | Review contract changes                |

**Senior-level point:** A TypeScript interface alone does not validate a runtime API response. I validate untrusted API data when the consequences of incorrect data justify it, using a schema validator such as Zod.

# **4. Project Experience & Ownership**

This section is especially important for senior interviews. Interviewers want to know what you personally delivered, why you made particular decisions, and what changed because of your work.

Your answers should distinguish your actual responsibilities from the overall team's work.

## **4.1 Explain your previous projects, their architecture, and business objectives.**

Use this structure:

1. Project overview.
2. Business objective.
3. Architecture.
4. Technologies.
5. Your responsibilities.
6. Major challenges.
7. Business or technical outcomes.

### **Example: Wealth Management Platform**

Use this as a structure and adjust it to match your actual project.

**Project overview**

"A wealth management platform helps customers manage their financial goals, investments, portfolio performance, insurance and retirement planning."

**Business objective**

- Provide customers with a consolidated financial view.
- Track investments and financial goals.
- Display portfolio performance.
- Help users manage financial information.
- Provide secure access to financial data.

**Possible architecture**

React + TypeScript Frontend

API Gateway / Authentication

Portfolio API

Investment API

Customer API

Reporting API

Backend Services and Databases

**Frontend responsibilities you might describe if accurate:**

- Developed reusable React components.
- Integrated REST APIs.
- Implemented forms and validation.
- Built portfolio dashboards and data visualizations.
- Managed application state.
- Improved rendering and loading performance.
- Collaborated with QA and backend developers.
- Participated in code reviews and releases.

## **4.2 What major technical challenges did you encounter, and how did you resolve them?**

Use the STAR approach:

- **Situation:** What was the problem?
- **Task:** What were you responsible for?
- **Action:** What did you do?
- **Result:** What improved?

### **Example 1: Large transaction table**

**Situation:** A transaction page needed to display a large number of records, and rendering too many rows affected responsiveness.

**Task:** Improve performance without changing the business functionality.

**Action:**

- Investigated rendering with React Profiler.
- Implemented server-side pagination.
- Used list virtualization where appropriate.
- Avoided unnecessary re-renders.
- Optimized filtering and sorting.

**Result:** Reduced unnecessary DOM rendering and improved the table's responsiveness.

### **Example 2: Multiple dependent API calls**

**Situation:** A dashboard required customer information, portfolio data and investment details.

**Action:**

- Identified independent and dependent API calls.
- Executed independent requests in parallel.
- Used cancellation to avoid stale results.
- Added loading and error states.
- Avoided duplicate requests where possible.

Example:

```javascript
const [customer, portfolio] = await Promise.all([
  getCustomer(customerId),
  getPortfolio(customerId),
]);

const investments = await getInvestments(portfolio.id);
```

If one independent request is allowed to fail without blocking the other, consider `Promise.allSettled` or independent query states instead.

### **Example 3: Reusable component architecture**

**Situation:** Multiple screens implemented similar form controls and validation behavior.

**Action:**

- Identified stable common UI behavior.
- Extracted reusable form components.
- Used controlled props and composition.
- Kept domain-specific rules inside feature modules.

**Result:** Reduced duplication and improved consistency across screens.

## **4.3 What were your responsibilities and contributions across different projects?**

A good senior-level answer separates technical contribution from team-level responsibility.

| Area                 | Example responsibility                        |
| -------------------- | --------------------------------------------- |
| Requirement analysis | Clarify acceptance criteria                   |
| Architecture         | Decide component and feature structure        |
| Development          | Build React features and integrations         |
| Code quality         | PR reviews and coding standards               |
| Performance          | Profile and optimize bottlenecks              |
| API collaboration    | Agree on API contracts                        |
| Testing              | Unit and integration tests                    |
| Release              | Support CI/CD and production validation       |
| Teamwork             | Coordinate with QA, backend and product teams |

### **Interview-ready answer**

"Across my projects, I have contributed to frontend architecture, reusable component development, API integration, state management, performance optimization and code reviews. I work with designers, backend developers, QA and product stakeholders to clarify requirements and deliver features end to end.

I also take ownership of technical issues, investigate their root causes, suggest solutions and validate the result after deployment."

Use only responsibilities that genuinely reflect your experience.

# **5. Responsive UI Development**

## **5.1 How do you maintain consistent layouts across browsers and devices?**

I focus on standards-based CSS, responsive layouts and cross-browser testing.

My approach:

1. Use semantic HTML.
2. Use Flexbox and CSS Grid.
3. Prefer relative units such as `%`, `rem`, `vw` and `fr`.
4. Avoid fixed widths where content needs to adapt.
5. Use consistent spacing and typography tokens.
6. Test different viewport sizes.
7. Test browser-specific behavior.
8. Check keyboard and touch interactions.
9. Optimize images for different devices.

### **Example**

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 900px) {
  .dashboard {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
```

Use browser testing tools such as Chrome DevTools device emulation, and test important flows on actual devices when possible.

## **5.2 What is your approach to mobile-first development?**

Mobile-first means designing the base experience for smaller screens and progressively enhancing it for larger screens.

```css
/* Mobile first */
.container {
  width: 100%;
  padding: 1rem;
}

/* Tablet and above */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
    margin: auto;
  }
}

/* Desktop */
@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
  }
}
```

### **Why mobile-first?**

- Encourages prioritization of essential content.
- Reduces unnecessary layout complexity.
- Makes responsive behavior easier to reason about.
- Helps avoid designing around desktop-only assumptions.

## **5.3 How do you handle different screen sizes and responsive breakpoints?**

I choose breakpoints based on when the content or layout stops working well—not simply based on device names.

Common starting points:

| Breakpoint | Typical use                      |
| ---------- | -------------------------------- |
| 480px      | Small mobile                     |
| 768px      | Tablet                           |
| 1024px     | Small desktop / tablet landscape |
| 1280px     | Desktop                          |

These are starting points, not universal standards.

### **Example: Responsive sidebar**

```css
.layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
}

.sidebar {
  display: block;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }
}
```

For more advanced layouts, CSS Grid, container queries and responsive component behavior can be more useful than adding many media queries.

# **6. Code Reviews & Team Collaboration**

## **6.1 How do you respond to feedback during code reviews?**

I treat code review feedback as an opportunity to improve code quality.

My approach:

1. Understand the reviewer's concern.
2. Ask for clarification if necessary.
3. Evaluate the suggestion technically.
4. Make changes when appropriate.
5. Explain my reasoning when I disagree.
6. Update tests and documentation if needed.
7. Resolve comments before merging.

**Interview-ready answer:**

"I take code review feedback constructively. I focus on the technical reasoning rather than treating comments personally. If I agree, I make the changes. If I have a different approach, I explain the trade-offs and discuss the best solution with the reviewer."

## **6.2 How do you handle technical disagreements within a team?**

I focus on evidence, requirements and long-term maintainability.

For example, two developers disagree about whether to use Context API or Redux.

I would evaluate:

- Number of state consumers.
- Update frequency.
- State complexity.
- Debugging requirements.
- Existing application architecture.
- Testing and maintainability.
- Performance implications.

Then I would compare the options using a small proof of concept if necessary.

I avoid choosing a technology just because it is popular or personally preferred.

**Senior-level answer:**

"I encourage technical discussions based on measurable requirements and trade-offs. When a decision affects the wider architecture, I document the decision and its reasoning so the team has a shared understanding."

## **6.3 What do you evaluate when reviewing another developer's code?**

I review more than whether the code works.

| Area            | What I check                              |
| --------------- | ----------------------------------------- |
| Correctness     | Does it satisfy requirements?             |
| Readability     | Is it easy to understand?                 |
| Architecture    | Does it follow project boundaries?        |
| React           | Are state and effects used appropriately? |
| Performance     | Are there avoidable bottlenecks?          |
| Accessibility   | Keyboard and screen-reader support        |
| Security        | Is untrusted input handled safely?        |
| Error handling  | Are failures handled correctly?           |
| Testing         | Are important scenarios covered?          |
| Maintainability | Can another developer extend it?          |

### **Example review comment**

Instead of:

> This code is bad. Change it.

Write:

> This object is recreated on every render, so the memoized child receives a different reference each time. Could we move the object outside the component or memoize it if profiling confirms this is a performance issue?

Good reviews should be specific, respectful and actionable.

# **7. What Interviewers Expect from Senior React Developers**

| Competency         | What demonstrates senior-level ability                |
| ------------------ | ----------------------------------------------------- |
| React fundamentals | Understand rendering, reconciliation, hooks and state |
| Architecture       | Organize features and reusable components             |
| Performance        | Profile before optimizing                             |
| API integration    | Handle errors, cancellation and stale responses       |
| Testing            | Unit, integration and end-to-end testing              |
| Accessibility      | Keyboard and screen-reader support                    |
| Collaboration      | Work effectively across frontend/backend/QA           |
| Ownership          | Deliver and support features in production            |
| Decision-making    | Explain trade-offs and alternatives                   |

## **8. Senior React Interview: Quick Revision Questions**

Try these additional questions to test whether you can apply the concepts in real projects.

**Practice questions**

8/8 revealed

**1. A component renders 20 times when a user types in a search box. How do you investigate?**

Use React Profiler to identify the rendering path, inspect state ownership and prop changes, check context subscriptions, and determine whether the renders are actually expensive.

Hide answer

**2. React.memo is applied, but the child still re-renders. Why?**

A prop may have a new object, array or function reference; another prop may have changed; or the child may have its own state or context update.

Hide answer

**3. A page has a 2 MB initial JavaScript bundle. What do you do?**

Analyze the production bundle, identify large dependencies, introduce route-level splitting, lazy-load expensive features, remove duplicate dependencies and measure compressed transfer size.

Hide answer

**4. A user changes routes while an API request is running. How do you avoid stale UI updates?**

Cancel requests with AbortController or use a query library that manages cancellation and query identity. Ensure old responses cannot overwrite newer state.

Hide answer

**5. A reusable component has 35 props. What does this indicate?**

It may have too many responsibilities. Split it into smaller components, use composition and slots, and keep domain-specific behavior in feature components.

Hide answer

**6. Backend APIs are delayed, but frontend delivery must continue. What do you do?**

Agree on a contract, create realistic mocks, implement against that contract and validate against the actual backend when available.

Hide answer

**7. A dashboard looks correct on desktop but breaks on mobile. How do you debug it?**

Inspect overflowing elements, fixed widths, grid constraints, breakpoints, image sizing and text wrapping. Test at the width where the layout first fails.

Hide answer

**8. A code review blocks a release because of disagreement. What do you do?**

Clarify the risk, compare solutions against requirements, gather evidence, involve the appropriate technical owner and document the decision.

Hide answer

## **9. A strong answer structure for senior interviews**

For most scenario-based questions, follow this five-step structure:

1. **Understand:** Clarify the business requirement and constraints.
2. **Investigate:** Identify the root cause using evidence.
3. **Design:** Explain the solution and alternatives.
4. **Implement:** Describe the technical approach and edge cases.
5. **Measure:** Explain how you validate the result.

For example, when asked how you optimize a slow React dashboard, don't immediately say `useMemo`, `useCallback` and `React.memo`.

Say:

"I first reproduce the issue and profile the application. I identify whether the bottleneck is JavaScript execution, unnecessary rendering, large DOM trees, network latency or expensive calculations. Then I choose the appropriate optimization, measure before and after, and validate that the change doesn't introduce regressions."

That demonstrates engineering judgment—not just knowledge of React hooks.

# **Senior React Interview Preparation — Hooks, State, Performance & React 19**

This set focuses on the areas where senior React interviews go beyond definitions: rendering behavior, state ownership, asynchronous requests, architectural trade-offs and React 19 features.

# **1. React Hooks & Component Rendering**

## **1. What can cause an infinite loop when updating state inside&#x20;**`useEffect`**?**

An infinite loop happens when an effect updates state, that update causes a render, and the effect runs again because one of its dependencies changed.

### **Example: Missing dependency array**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  return <h2>{count}</h2>;
}
```

Why does it happen?

1. Component renders.
2. Effect executes.
3. State updates.
4. Component renders again.
5. Effect executes again.

### **Example: Incorrect dependency**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers([...users, "John"]);
  }, [users]);

  return <div>{users.length}</div>;
}
```

Every update creates a new array reference, so the dependency changes again.

### **Correct approaches**

**Approach 1: Avoid unnecessary effects**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

**Approach 2: Use an empty dependency array for one-time synchronization**

```javascript
useEffect(() => {
  setUsers(["John"]);
}, []);
```

This is appropriate only if the value really should be initialized once by that effect.

**Approach 3: Derive values instead of storing redundant state**

```javascript
const fullName = `${firstName} ${lastName}`;
```

You don't need an effect to keep `fullName` synchronized with `firstName` and `lastName`.

**Senior-level point:** Don't blindly remove dependencies to stop an infinite loop. Understand why the effect is running and restructure the state or effect logic.

## **2. How does&#x20;**`useLayoutEffect`**&#x20;differ from&#x20;**`useEffect`**?**

| `useEffect`                                            | `useLayoutEffect`                                             |
| ------------------------------------------------------ | ------------------------------------------------------------- |
| Runs after the browser has had an opportunity to paint | Runs after DOM mutations but before browser paint             |
| Doesn't block paint in the normal case                 | Blocks painting while its synchronous work runs               |
| Preferred for most effects                             | Used for layout measurement and synchronous visual correction |
| Suitable for subscriptions and data synchronization    | Suitable for measuring DOM dimensions                         |

### **Example using&#x20;**`useLayoutEffect`

Suppose a tooltip must be positioned based on an element's dimensions.

```javascript
function Tooltip() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    setHeight(rect.height);
  }, []);

  return <div ref={ref}>Tooltip height: {height}</div>;
}
```

`useLayoutEffect` allows the measurement and resulting update to happen before the browser paints the corrected layout.

**When to use it:** Only when you need to measure or synchronously adjust layout before paint. Otherwise prefer `useEffect`.

## **3. What strategies do you use to reduce unnecessary re-renders?**

I first identify which component is rendering and why.

Common strategies:

1. Keep state close to where it is used.
2. Split large components into smaller components.
3. Use `React.memo` for suitable expensive children.
4. Use `useMemo` for expensive calculations when worthwhile.
5. Use `useCallback` when stable function identity matters.
6. Split frequently changing Context values.
7. Use selector-based subscriptions for large shared state.
8. Virtualize large lists.
9. Avoid unnecessary state updates.
10. Avoid storing derived data in state.

### **Example: Context causing excessive re-renders**

```javascript
const AppContext = createContext(null);

function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}
```

A component that only reads `theme` still subscribes to the entire Context value. When `user` changes, the provider value changes and its consumers are notified.

Possible solution: split Contexts according to update patterns.

```javascript
const UserContext = createContext(null);
const ThemeContext = createContext(null);
```

Now theme consumers don't subscribe to user-context changes.

**Important:** A parent render does not automatically mean every child must do expensive work. Profile before introducing memoization.

## **4. When should you choose&#x20;**`useCallback`**&#x20;over&#x20;**`useMemo`**?**

Both hooks cache values between renders, but they serve different purposes.

| Hook          | Caches              | Returns   |
| ------------- | ------------------- | --------- |
| `useCallback` | Function definition | Function  |
| `useMemo`     | Calculation result  | Any value |

### **useCallback**

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

Useful when passing a callback to a memoized child or when a stable function reference is required by another hook.

### **useMemo**

```javascript
const filteredUsers = useMemo(() => {
  return users.filter((user) => user.name.includes(search));
}, [users, search]);
```

Useful when the calculation is expensive and its dependencies remain unchanged between renders.

### **Interview answer**

"I use `useCallback` to preserve function identity when that identity matters, particularly for memoized children or hook dependencies. I use `useMemo` to cache an expensive calculation or stabilize a value. I don't use either automatically because memoization also has costs."

# **2. State Management**

## **5. Redux Toolkit vs Context API: which would you choose and why?**

Neither is universally better. The choice depends on state complexity, update patterns, application size and debugging requirements.

| Context API                                                | Redux Toolkit                                  |
| ---------------------------------------------------------- | ---------------------------------------------- |
| Built into React                                           | External state management library              |
| Good for simple shared state                               | Good for complex shared state                  |
| No built-in reducer/devtools ecosystem comparable to Redux | Redux DevTools and middleware                  |
| Provider-based subscriptions                               | Selector-based subscriptions                   |
| Useful for theme/auth configuration                        | Useful for complex business workflows          |
| Can cause broad consumer updates                           | Selectors help limit updates to relevant state |

### **Context example**

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### **Redux Toolkit example**

```javascript
import { createSlice, configureStore } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload);
    },
    removeItem: (state, action) =>
      state.filter((item) => item.id !== action.payload),
  },
});

export const { addItem, removeItem } = cartSlice.actions;

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});
```

Redux Toolkit uses Immer internally, so the apparent mutations in reducer code produce immutable state updates.

### **My decision**

- Theme and simple application configuration: Context.
- Complex shopping cart or multi-step business workflows: Redux Toolkit may be appropriate.
- API caching and server-state synchronization: TanStack Query or RTK Query.
- Local form input: component state or a form library.

Don't put every API response into Redux just because Redux is installed.

## **6. How do you maintain shared state across different parts of an application?**

First identify the ownership and lifetime of the state.

For example:

| State                      | Suitable approach                      |
| -------------------------- | -------------------------------------- |
| Input field value          | Local `useState`                       |
| Open modal                 | Local state or lifted state            |
| Theme                      | Context                                |
| Authentication session     | Context or a suitable auth-state layer |
| Complex cart               | Redux Toolkit or another store         |
| Server-side user profile   | TanStack Query / RTK Query             |
| URL filters and pagination | URL search parameters                  |

### **Example: Lift state to common parent**

```javascript
function Dashboard() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <>
      <UserList onSelect={setSelectedUser} />
      <UserDetails user={selectedUser} />
    </>
  );
}
```

For distant components, use Context or a dedicated state store rather than passing props through many unrelated components.

**Senior-level point:** Shared state should have a clear source of truth. Avoid maintaining the same value independently in Context, Redux, local state and URL parameters without a synchronization strategy.

## **7. How do you update nested or complex state without mutation?**

React state should be treated as immutable.

### **Incorrect**

```javascript
const [user, setUser] = useState({
  name: "John",
  address: {
    city: "Pune",
  },
});

user.address.city = "Mumbai";
setUser(user);
```

This mutates the existing object and retains the same reference.

### **Correct**

```javascript
setUser((prev) => ({
  ...prev,
  address: {
    ...prev.address,
    city: "Mumbai",
  },
}));
```

For deeply nested state, consider:

- `useReducer`
- Normalized state structures
- Redux Toolkit / Immer
- Dedicated state-management libraries

### **Example with useReducer**

```javascript
function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_CITY":
      return {
        ...state,
        address: {
          ...state.address,
          city: action.city,
        },
      };

    default:
      return state;
  }
}

function Profile() {
  const [user, dispatch] = useReducer(reducer, {
    name: "John",
    address: {
      city: "Pune",
    },
  });

  return (
    <button
      onClick={() =>
        dispatch({
          type: "UPDATE_CITY",
          city: "Mumbai",
        })
      }
    >
      {user.address.city}
    </button>
  );
}
```

## **8. What is the difference between client state and server state?**

This is a very important senior-level distinction.

| Client state                                   | Server state                        |
| ---------------------------------------------- | ----------------------------------- |
| Owned by frontend                              | Authoritative data owned by backend |
| Often synchronous                              | Usually asynchronous                |
| UI-specific                                    | Shared or persisted business data   |
| No network synchronization inherently required | Needs fetching and synchronization  |
| Example: open modal                            | Example: customer profile           |
| Example: selected tab                          | Example: transaction history        |

### **Client state example**

```javascript
const [isModalOpen, setIsModalOpen] = useState(false);
```

### **Server state example**

```javascript
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
});
```

TanStack Query helps manage:

- Caching
- Background refetching
- Request deduplication
- Retries
- Loading and error states
- Cache invalidation

**Interview answer:** "I separate UI state from remote data. I use local state or Redux for client-owned state, and a server-state library for remote data lifecycle, caching and synchronization."

# **3. Performance Optimization**

## **9. How would you optimize a component rendering 10,000+ records?**

Rendering 10,000 DOM elements can create expensive layout, paint and reconciliation work.

I would use a combination of:

1. Virtualization.
2. Server-side pagination.
3. Efficient filtering and sorting.
4. Stable keys.
5. Memoized row components when profiling justifies it.
6. Avoiding unnecessary parent renders.
7. Moving expensive calculations outside the render path where appropriate.

### **Example: Virtualized list**

Install:

```bash
npm install @tanstack/react-virtual
```

Implementation:

```javascript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TransactionList({ transactions }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((item) => {
          const transaction = transactions[item.index];

          return (
            <div
              key={transaction.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: item.size,
                transform: `translateY(${item.start}px)`,
              }}
            >
              {transaction.description}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

Instead of mounting 10,000 rows, the browser renders only the visible rows and a small overscan buffer.

**Senior-level consideration:** Virtualization improves DOM rendering, but it doesn't eliminate the cost of fetching, sorting or filtering 10,000 records. For very large datasets, combine it with server-side pagination and filtering.

## **10. How does&#x20;**`React.memo`**&#x20;work, and when should you avoid it?**

`React.memo` is a higher-order component that memoizes a component's rendered output based on its props.

By default, React compares each prop using `Object.is`.

If the props are unchanged, React can skip rendering that component because of its parent's render.

### **Example**

```javascript
const UserCard = React.memo(function UserCard({ user }) {
  console.log("UserCard rendered");

  return <h3>{user.name}</h3>;
});
```

Parent:

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({ name: "John" }), []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <UserCard user={user} />
    </>
  );
}
```

Because the `user` reference remains stable, the child can skip rendering when only `count` changes.

### **When should you avoid React.memo?**

- Component is already inexpensive.
- Props change on nearly every render.
- Memoization comparison costs more than rendering.
- It makes the code harder to understand.
- Performance profiling shows no meaningful improvement.

Important: `React.memo` does not prevent renders caused by the component's own state or consumed Context changing.

## **11. What are code splitting and lazy loading?**

**Code splitting:** Dividing the JavaScript application into separate bundles.

**Lazy loading:** Loading a component or module only when required.

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

Benefits:

- Reduces initial JavaScript download.
- Avoids loading unused features.
- Improves initial loading for large applications.
- Supports route-level loading.

Potential downside: lazy-loaded chunks can introduce loading delays when users first open a feature. Use loading fallbacks and preload strategically for likely next actions.

## **12. Which tools and techniques help identify unnecessary re-renders?**

| Tool                      | Purpose                                  |
| ------------------------- | ---------------------------------------- |
| React DevTools Profiler   | Identify render frequency and duration   |
| React DevTools Components | Inspect props, state and Context         |
| Browser Performance panel | Analyze JavaScript, layout and paint     |
| React `<Profiler>`        | Collect programmatic render measurements |
| Why Did You Render        | Development-time render diagnostics      |
| Chrome Lighthouse         | Audit loading and performance            |
| Web Vitals                | Measure real-user experience             |

Example with React Profiler:

```javascript
import { Profiler } from "react";

function onRender(id, phase, actualDuration, baseDuration) {
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
  });
}

function App() {
  return (
    <Profiler id="Dashboard" onRender={onRender}>
      <Dashboard />
    </Profiler>
  );
}
```

- `actualDuration`: time spent rendering the committed update.
- `baseDuration`: estimated time to render the subtree without memoization optimizations.

Use profiling builds or appropriate development tools when measuring. Development StrictMode can intentionally invoke render-related logic more than once to help detect problems, so don't treat every development render count as production behavior.

# **4. API Integration & Error Handling**

## **13. How do you execute and manage multiple API requests simultaneously?**

It depends on whether requests are independent or dependent.

### **Case A: Independent requests**

Use `Promise.all` when every result is required.

```javascript
const [users, products, orders] = await Promise.all([
  getUsers(),
  getProducts(),
  getOrders(),
]);
```

All requests start without waiting for one another.

If one rejects, `Promise.all` rejects, although the other operations are not automatically cancelled.

### **Case B: Independent requests with partial success**

Use `Promise.allSettled` when you want every result, including failures.

```javascript
const results = await Promise.allSettled([
  getUsers(),
  getProducts(),
  getOrders(),
]);

results.forEach((result, index) => {
  if (result.status === "fulfilled") {
    console.log("Success:", result.value);
  } else {
    console.error("Failed request:", index, result.reason);
  }
});
```

### **Case C: Dependent requests**

Use sequential execution.

```javascript
const user = await getUser(userId);

const orders = await getOrders(user.id);

const details = await getOrderDetails(orders[0].id);
```

### **Senior-level considerations**

- Avoid launching thousands of requests simultaneously.
- Use concurrency limits for bulk operations.
- Cancel obsolete requests.
- Avoid duplicate requests.
- Handle partial failures.
- Track request identity to prevent stale responses.

## **14. How can you abort an ongoing API request when a component unmounts?**

Use `AbortController`.

```javascript
function UserDetails({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        const response = await fetch(`/api/users/${userId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch user");
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    }

    loadUser();

    return () => {
      controller.abort();
    };
  }, [userId]);

  if (error) return <p role="alert">{error}</p>;

  return <div>{user?.name ?? "Loading..."}</div>;
}
```

The effect cleanup runs when the component unmounts and before the effect reruns with changed dependencies.

Here, changing `userId` cancels the previous request before starting the next one.

**Important:** Aborting a frontend request doesn't guarantee that the backend stopped processing it. For operations such as payments or order creation, use server-side idempotency and transaction handling too.

## **15. How would you design retry logic for unsuccessful API calls?**

Not every error should be retried.

| Error           | Retry?                          |
| --------------- | ------------------------------- |
| Network failure | Usually                         |
| 408             | Often                           |
| 429             | Respect `Retry-After`           |
| 500             | Depends on operation and policy |
| 502 / 503 / 504 | Often                           |
| 400             | Usually not                     |
| 401             | Use authentication refresh flow |
| 403             | Usually not                     |

### **Exponential backoff**

A typical delay formula:

\\[ delay = \min(maxDelay,\ baseDelay \times 2^{attempt}) \\]

Add random jitter to prevent many clients from retrying simultaneously.

```javascript
async function retryRequest(request, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await request();
    } catch (error) {
      if (attempt >= maxRetries || !isRetryable(error)) {
        throw error;
      }

      const baseDelay = 500;
      const maxDelay = 10000;

      const exponential = Math.min(maxDelay, baseDelay * 2 ** attempt);

      const jitter = Math.random() * exponential * 0.2;

      await new Promise((resolve) => setTimeout(resolve, exponential + jitter));
    }
  }
}
```

`isRetryable` should be defined according to your API's error model.

**Critical senior-level consideration:**

A failed POST might already have succeeded on the server. Never blindly retry a non-idempotent operation. Use idempotency keys and a backend that safely handles repeated requests.

Also consider an overall request deadline, cancellation and a maximum retry budget.

## **16. How do you handle loading, error, and empty states across an application?**

I define a consistent state model and reusable UI components.

Typical states:

```plaintext
IDLE
  |
  v
LOADING
  |
  +------> SUCCESS
  |           |
  |           +----> DATA
  |           |
  |           +----> EMPTY
  |
  +------> ERROR
```

Example:

```javascript
function DataView({ loading, error, data }) {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message="Unable to load data" />;
  }

  if (!data || data.length === 0) {
    return <EmptyState />;
  }

  return <DataList data={data} />;
}
```

For more complex applications, distinguish:

- Initial loading.
- Background refetching.
- Empty results.
- Partial data.
- Recoverable errors.
- Authentication errors.
- Offline state.

Avoid replacing existing useful data with a full-page spinner every time a background refetch occurs.

# **5. React Architecture & Application Design**

## **17. How would you structure a large-scale React application?**

I prefer a feature-based architecture because it keeps related components, hooks, API services and business logic together.

### **Example folder structure**

```plaintext
src/
│
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   ├── providers/
│   └── store/
│
├── components/
│   ├── Button/
│   ├── Modal/
│   ├── DataTable/
│   └── Form/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   ├── dashboard/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── pages/
│   │
│   └── investments/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── pages/
│
├── hooks/
├── services/
├── utils/
├── types/
└── styles/
```

### **Architectural responsibilities**

| Layer      | Responsibility                    |
| ---------- | --------------------------------- |
| Components | Reusable presentation             |
| Features   | Business functionality            |
| Hooks      | Reusable React behavior           |
| Services   | API communication                 |
| Store      | Shared client state               |
| Utils      | Generic helper functions          |
| App        | Routing and application providers |

### **Architecture principles**

- Separate business logic from presentation.
- Avoid circular dependencies.
- Keep feature ownership clear.
- Reuse components where behavior is genuinely shared.
- Centralize API configuration.
- Use TypeScript for reliable contracts.
- Add tests at appropriate boundaries.
- Avoid creating abstractions without a real need.

**Senior-level point:** A folder structure alone doesn't create good architecture. Enforce clear dependency boundaries and keep business logic independent of UI implementation where practical.

## **18. What are Error Boundaries, and what limitations do they have?**

Error Boundaries are React components that catch rendering errors in their descendant component tree and display a fallback UI.

### **Example**

```javascript
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Component error:", error);
    console.error("Component stack:", errorInfo.componentStack);

    // Send diagnostic information to monitoring.
  }

  render() {
    if (this.state.hasError) {
      return <div role="alert">Something went wrong.</div>;
    }

    return this.props.children;
  }
}
```

Usage:

```javascript
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```

### **What can Error Boundaries catch?**

- Errors during descendant rendering.
- Errors in descendant lifecycle methods.
- Errors in descendant constructors.

### **What do they not catch?**

- Event handler errors.
- Errors in asynchronous callbacks or timers.
- Errors in server-side rendering.
- Errors thrown by the boundary itself.

Modern React also supports error handling with `try`/`catch` around ordinary JavaScript logic, but that does not replace Error Boundaries for render-tree failures.

### **Senior-level architecture**

Use boundaries at meaningful feature boundaries:

```plaintext
Application
  |
  +-- Global Error Boundary
  |
  +-- Dashboard Boundary
  |      |
  |      +-- Portfolio Widget
  |      +-- Transaction Widget
  |
  +-- Reports Boundary
         |
         +-- Reports Page
```

This allows one failing dashboard widget or feature to have an isolated fallback rather than taking down the entire application.

## **19. How would you implement authentication and protected routes?**

I separate authentication from authorization.

- Authentication: Who is the user?
- Authorization: What is the user allowed to access?

### **Typical flow**

```plaintext
User Login
    |
    v
Backend validates credentials
    |
    v
Backend issues session / tokens
    |
    v
Frontend obtains authenticated state
    |
    v
Protected route checks access
    |
    v
Authorized page
```

### **React Router example**

```javascript
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Router:

```javascript
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/transactions",
        element: <Transactions />,
      },
    ],
  },
]);
```

### **Production security considerations**

- The backend must authorize every protected API request.
- A hidden frontend route is not a security boundary.
- Prefer secure, HttpOnly, appropriately configured cookies for refresh/session credentials where suitable.
- Protect cookie-based state-changing requests against CSRF.
- Validate access tokens on the server.
- Handle expiration and refresh races.
- Avoid exposing sensitive tokens in logs or URLs.
- Enforce permissions at the resource level.

**Senior-level question: What happens if a user changes their role in the backend while their frontend session is active?**

The backend must enforce the latest authorization policy. The frontend should refresh or invalidate its displayed permissions as appropriate, but it must never be trusted as the authorization authority.

## **20. What is Microfrontend architecture, and how can React support it?**

Microfrontends apply the idea of microservices to frontend development.

Instead of one large frontend application, the UI is divided into independently developed and potentially independently deployed frontend applications.

### **Example**

**Shell / Host Application**

Navigation · Authentication · Shared layout

**Dashboard App**

React

**Portfolio App**

React

**Transactions App**

React

**Reports App**

React

### **How can React implement microfrontends?**

Common approaches:

1. Module Federation.
2. Independent applications integrated through routing.
3. Web Components.
4. Build-time package composition.
5. iframe-based isolation for specific use cases.

### **Module Federation example**

A simplified conceptual configuration:

```javascript
// Host application
new ModuleFederationPlugin({
  name: "host",
  remotes: {
    portfolio: "portfolio@http://localhost:3001/remoteEntry.js",
  },
  shared: ["react", "react-dom"],
});
```

The host can load a remote module:

```javascript
const Portfolio = React.lazy(() => import("portfolio/Portfolio"));
```

The exact configuration depends on the bundler and Module Federation implementation.

### **Advantages**

- Independent team ownership.
- Independent deployment.
- Separate feature development.
- Potentially independent scaling of development teams.

### **Challenges**

- Shared dependency/version management.
- Authentication consistency.
- Cross-application communication.
- Routing coordination.
- Styling conflicts.
- Performance and duplicated JavaScript.
- Testing and deployment complexity.

**When would you choose it?**

When multiple teams own clearly separated frontend domains and independent deployment provides meaningful value.

I wouldn't introduce microfrontends into a small application just to make its architecture appear more advanced.

# **6. React 19 & Advanced Features**

## **21. What are React Server Components, and how do they work?**

React Server Components (RSC) allow components to render on the server without sending their component implementation to the browser.

They are particularly useful for applications that need server-side data access and reduced client-side JavaScript.

### **Traditional Client Component**

```javascript
function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

The browser loads the component, then requests the data.

### **Server Component example**

In a React Server Components-compatible framework:

```javascript
// Server Component
export default async function Products() {
  const response = await fetch("https://example.com/api/products");

  const products = await response.json();

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

The server fetches the data and renders the component.

### **Server vs Client Components**

| Server Components                                   | Client Components                           |
| --------------------------------------------------- | ------------------------------------------- |
| Render on the server                                | Hydrate and run in the browser              |
| Can access server-side resources                    | Handle browser interactions                 |
| Cannot use state/effect hooks                       | Can use React hooks                         |
| Component implementation isn't shipped as client JS | Component JavaScript is sent to the browser |
| Suitable for data-heavy rendering                   | Suitable for interactive UI                 |

In frameworks such as Next.js, components are Server Components by default unless marked with `"use client"`.

```javascript
"use client";

import { useState } from "react";

export default function AddToCart() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((c) => c + 1)}>Add to cart: {count}</button>
  );
}
```

### **Important considerations**

- Server Components can render Client Components.
- Client Components can receive rendered Server Component content through composition.
- Server Components cannot use browser APIs, event handlers or interactive state hooks.
- Server-only credentials and database access must stay on the server.
- Props crossing the server/client boundary must be serializable according to React's supported serialization rules.
- RSC requires a compatible framework or bundler integration; ordinary client-side Vite React applications don't automatically gain RSC support.

**Senior-level answer:**

"I use Server Components to move data access and non-interactive rendering to the server, reducing client JavaScript. I use Client Components for interactions such as forms, menus, state and browser APIs. I choose the boundary based on where the functionality needs to execute."

## **22. What is the difference between&#x20;**`useActionState`**&#x20;and&#x20;**`useTransition`**?**

Both help manage asynchronous UI updates, but their responsibilities are different.

| `useActionState`                             | `useTransition`                                  |
| -------------------------------------------- | ------------------------------------------------ |
| Manages state associated with an Action      | Marks updates as non-urgent                      |
| Returns action state and pending status      | Returns pending status and a transition function |
| Useful for forms and submissions             | Useful for expensive UI transitions              |
| Supports previous state passed to the action | Can wrap state updates and Actions               |

### **Example: useActionState**

```javascript
import { useActionState } from "react";

async function submitForm(previousState, formData) {
  const name = formData.get("name");

  if (!name) {
    return {
      success: false,
      message: "Name is required",
    };
  }

  await saveUser({ name });

  return {
    success: true,
    message: "User saved successfully",
  };
}

function UserForm() {
  const [state, formAction, isPending] = useActionState(submitForm, {
    success: false,
    message: "",
  });

  return (
    <form action={formAction}>
      <input name="name" placeholder="Enter name" />

      <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>

      <p>{state.message}</p>
    </form>
  );
}
```

Here:

- `state` contains the latest action result.
- `formAction` is passed to the form.
- `isPending` indicates that the action is pending.

### **Example: useTransition**

```javascript
import { useState, useTransition } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);

    startTransition(() => {
      setResults(searchLargeDataset(value));
    });
  }

  return (
    <>
      <input value={query} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      <SearchResults results={results} />
    </>
  );
}
```

The input update remains urgent, while the results update is marked as a transition.

**Important:** `useTransition` doesn't make expensive JavaScript calculations execute on another thread. A sufficiently expensive synchronous calculation can still block the main thread. Use a Web Worker for CPU-intensive work.

**Interview answer:**

"I use `useActionState` when I need to manage the result and pending status of a form or Action. I use `useTransition` when I want to mark UI updates as non-urgent so React can prioritize more important interactions."

## **23. What is the purpose of React's&#x20;**`use()`**&#x20;API?**

React's `use()` API lets a component read a resource such as a Promise or Context during rendering.

It is particularly useful for reading asynchronous data with Suspense.

### **Example: Reading a Promise**

```javascript
import { use, Suspense } from "react";

function UserDetails({ userPromise }) {
  const user = use(userPromise);

  return <h2>{user.name}</h2>;
}

function App({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails userPromise={userPromise} />
    </Suspense>
  );
}
```

If the Promise is pending, React suspends rendering of that component and displays the Suspense fallback.

If it resolves, React renders the result.

If it rejects, the error can be handled by an Error Boundary.

### **Reading Context**

```javascript
import { use, createContext } from "react";

const ThemeContext = createContext("light");

function ThemeLabel() {
  const theme = use(ThemeContext);

  return <p>Current theme: {theme}</p>;
}
```

### **How is&#x20;**`use()`**&#x20;different from ordinary hooks?**

- `use()` can be called conditionally and inside loops.
- Ordinary hooks must follow the Rules of Hooks.
- `use()` must still be called while React is rendering a component or Hook.
- Promises should have stable identity and should generally be created or cached outside the component's repeated render path.

**Important:** `use()` does not replace `useEffect` for all API calls. It is designed for reading resources during rendering and works with React's Suspense model.

## **24. How does concurrent rendering help improve application responsiveness?**

Concurrent rendering allows React to work on rendering updates without requiring every render to block the UI until completion.

React can:

- Prioritize urgent updates.
- Pause and resume interruptible rendering work.
- Abandon outdated rendering work.
- Coordinate rendering with Suspense.
- Keep interactions responsive during expensive UI updates.

### **Example: Urgent vs non-urgent updates**

```javascript
import { useState, useTransition } from "react";

function ProductSearch({ products }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update: keep input responsive.
    setQuery(value);

    // Non-urgent update: filter the results.
    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <>
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search products"
      />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

React can prioritize the input update over the transition update.

### **What concurrent rendering does NOT mean**

- It doesn't automatically run JavaScript on multiple CPU threads.
- It doesn't make every component faster.
- It doesn't eliminate the need for performance optimization.
- It doesn't mean every render is interrupted.

It is a rendering capability that allows React to schedule work more flexibly.

**Senior-level answer:**

"Concurrent rendering improves responsiveness by allowing React to prioritize urgent updates and interrupt or abandon non-urgent rendering work. Features like transitions and Suspense use these capabilities. I still profile expensive calculations and use workers when CPU-heavy work needs to run off the main thread."

# **7. Senior-Level React Interview Summary**

These are the distinctions I would make sure to remember:

| Interview topic      | Key distinction                                              |
| -------------------- | ------------------------------------------------------------ |
| `useEffect`          | Synchronize with external systems after commit               |
| `useLayoutEffect`    | Read or adjust layout before paint                           |
| `useCallback`        | Cache function identity                                      |
| `useMemo`            | Cache calculation result                                     |
| `React.memo`         | Skip eligible parent-driven renders when props are unchanged |
| Context              | Share values through a component tree                        |
| Redux Toolkit        | Manage complex shared client state                           |
| TanStack Query       | Manage server state and caching                              |
| `Promise.all`        | Wait for all successes; reject on a rejection                |
| `Promise.allSettled` | Collect every outcome                                        |
| `AbortController`    | Cancel supported ongoing requests                            |
| Error Boundary       | Catch descendant rendering errors                            |
| Server Components    | Render component logic on the server                         |
| `useActionState`     | Manage Action result state                                   |
| `useTransition`      | Mark updates as non-urgent                                   |
| `use()`              | Read supported resources during render                       |
| Concurrent rendering | Schedule rendering work more flexibly                        |

## **8. Practical Senior React Scenarios**

Here are ten additional questions worth practicing:

1. A component renders repeatedly even though its visible data hasn't changed. How do you investigate?
2. Two API requests finish out of order. How do you prevent stale data?
3. A Context provider contains 20 different values. How would you improve its design?
4. A dashboard has 15 independent widgets. How do you isolate loading and rendering failures?
5. A React application has a large initial bundle. How do you identify the biggest contributors?
6. A user submits a form twice because the first response is slow. How do you prevent duplicate business operations?
7. A page renders 50,000 records. What belongs on the server and what belongs in the browser?
8. A component's effect works in production but behaves differently in StrictMode. How do you investigate?
9. A microfrontend uses a different React version from the host. What problems might occur?
10. A React 19 Server Component needs an interactive dropdown. How would you divide the component boundary?

**My recommendation for interview preparation:** Practice explaining not just the solution, but also why you chose it, what alternatives you considered, and what trade-offs it introduces. That is what separates a senior React developer from someone who only knows the APIs.

# **Senior React Interview — 10 Real-World Scenario-Based Questions**

These scenarios test React internals, debugging, performance, API management, architecture and production-level decision-making.

I'll explain the investigation process, practical implementation and what an interviewer expects from a senior developer.

## **1. A component renders repeatedly even though its visible data hasn't changed. How do you investigate?**

First, I don't assume every re-render is a performance issue. I identify what triggered the render and whether the render is expensive.

### **Step 1: Use React DevTools Profiler**

Check:

- Which component rendered?
- How many times did it render?
- What triggered the render?
- How long did rendering take?
- Did its props actually change?

### **Step 2: Check common causes**

| Cause                         | Example                         |
| ----------------------------- | ------------------------------- |
| Parent re-render              | Parent state changes            |
| New object reference          | `{ name: "John" }` recreated    |
| New function reference        | Inline callback                 |
| Context update                | Provider value changes          |
| Local state update            | `setState()`                    |
| External store update         | Redux subscription              |
| Incorrect effect dependencies | Effect updates state repeatedly |

### **Example: Unnecessary re-render**

```javascript
import React, { memo, useState } from "react";

const Child = memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = { name: "John" };

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={user} />
    </>
  );
}
```

Although `Child` is memoized, it renders again because `user` gets a new object reference.

### **Solution**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const user = React.useMemo(() => ({ name: "John" }), []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child user={user} />
    </>
  );
}
```

Now the reference remains stable.

**Senior-level considerations:**

- Move state closer to the components that use it.
- Split large components.
- Avoid unnecessary Context updates.
- Use memoization only when profiling justifies it.
- Avoid expensive calculations during rendering.

**Interview answer:** "I use React Profiler to identify the source and cost of renders. Then I inspect props, state, context and component boundaries. I optimize the actual cause rather than blindly adding memoization."

## **2. Two API requests finish out of order. How do you prevent stale data?**

This is a race condition.

Example:

```plaintext
User searches "React"
       |
       v
Request A starts
       |
User searches "Redux"
       |
       v
Request B starts
       |
Request B finishes first
       |
       v
Redux displayed
       |
Request A finishes later
       |
       v
React incorrectly overwrites Redux
```

### **Solution 1: AbortController**

Cancel the previous request when a new request starts.

```javascript
import { useEffect, useState } from "react";

function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  return <SearchResults results={results} />;
}
```

### **Solution 2: Request ID**

Useful when requests cannot be cancelled or when multiple asynchronous operations are involved.

```javascript
const requestId = useRef(0);

async function search(query) {
  const currentId = ++requestId.current;

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);

  const data = await response.json();

  if (currentId !== requestId.current) {
    return;
  }

  setResults(data);
}
```

Only the latest request can update the state.

**Senior-level point:** Cancellation and stale-result protection solve related but different problems. Cancellation attempts to stop unnecessary work; request identity prevents obsolete results from being committed to the UI.

## **3. A Context provider contains 20 different values. How would you improve its design?**

A large Context provider often causes unnecessary re-renders and makes dependencies difficult to understand.

### **Problem**

```javascript
<AppContext.Provider
  value={{
    user,
    theme,
    language,
    notifications,
    cart,
    products,
    settings,
  }}
>
  {children}
</AppContext.Provider>
```

When the provider value changes, consumers of that Context are notified.

Even if a component only needs `theme`, it may re-render when another field changes.

### **Solution 1: Split Context by responsibility**

```plaintext
contexts/
  AuthContext.jsx
  ThemeContext.jsx
  CartContext.jsx
  NotificationContext.jsx
  SettingsContext.jsx
```

Example:

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
```

### **Solution 2: Separate state and dispatch**

For reducer-based state:

```javascript
const StateContext = createContext(null);
const DispatchContext = createContext(null);

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}
```

Components that only consume dispatch don't need to subscribe to the changing state Context.

### **Solution 3: Use an appropriate state-management library**

Consider Redux Toolkit or a selector-based external store when you need:

- Fine-grained subscriptions.
- Complex shared state.
- Predictable update patterns.
- Middleware and debugging.
- Large numbers of consumers.

**Interview answer:** "I split Context based on responsibility and update frequency. For complex global state, I consider Redux Toolkit with selectors. I don't use Context as a replacement for every kind of state management."

## **4. A dashboard has 15 independent widgets. How do you isolate loading and rendering failures?**

The key is to prevent one widget's failure from taking down the entire dashboard.

I use:

1. Independent data fetching.
2. Separate loading states.
3. Error Boundaries.
4. Suspense boundaries where appropriate.
5. Retry mechanisms.
6. Lazy loading for expensive widgets.

### **Architecture**

**Dashboard**

**Portfolio**

Success

Independent widget boundary

**Transactions**

Loading

Independent widget boundary

**Investments**

Error

Independent widget boundary

**Notifications**

Success

Independent widget boundary

Illustrative dashboard with four of fifteen widgets.

### **Step 1: Create an Error Boundary**

Error Boundaries catch rendering errors in descendant components.

```javascript
import React from "react";

class WidgetErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          Unable to display this widget.
          <button onClick={() => this.setState({ hasError: false })}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

For a robust retry, reset the failed component's state or remount it using a retry key.

### **Step 2: Wrap widgets independently**

```javascript
function Dashboard() {
  return (
    <div className="dashboard">
      <WidgetErrorBoundary>
        <PortfolioWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <TransactionWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <InvestmentWidget />
      </WidgetErrorBoundary>

      <WidgetErrorBoundary>
        <NotificationWidget />
      </WidgetErrorBoundary>
    </div>
  );
}
```

### **Step 3: Handle loading independently**

```javascript
const PortfolioWidget = lazy(() => import("./PortfolioWidget"));

function Dashboard() {
  return (
    <WidgetErrorBoundary>
      <Suspense fallback={<WidgetSkeleton />}>
        <PortfolioWidget />
      </Suspense>
    </WidgetErrorBoundary>
  );
}
```

For API loading, each widget can use its own query state.

**Important:** Error Boundaries don't automatically catch errors inside event handlers, ordinary asynchronous callbacks or rejected promises. Handle those with explicit error handling.

**Senior-level answer:** "I isolate each widget's data and rendering lifecycle. A failed investment widget should not prevent the portfolio summary or transaction widget from rendering."

## **5. A React application has a large initial bundle. How do you identify the biggest contributors?**

I investigate the production build, not just the development bundle.

### **Step 1: Generate a bundle report**

For Vite:

```bash
npm install -D rollup-plugin-visualizer
```

```javascript
// vite.config.js
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    visualizer({
      filename: "bundle-report.html",
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
});
```

Build:

```bash
npm run build
```

### **Step 2: Inspect the report**

Look for:

- Large third-party libraries.
- Duplicate dependencies.
- Large charting libraries.
- Unused code.
- Large date or utility libraries.
- Features included in the initial chunk unnecessarily.

### **Step 3: Apply optimizations**

| Problem             | Solution                           |
| ------------------- | ---------------------------------- |
| Large initial chunk | Route-level code splitting         |
| Heavy chart library | Lazy-load chart feature            |
| Unused exports      | Tree shaking                       |
| Duplicate packages  | Dependency analysis                |
| Large images        | WebP/AVIF and responsive images    |
| Large dependencies  | Replace or import targeted modules |
| Unused features     | Remove dead code                   |

### **Example: Lazy-load reports**

```javascript
const Reports = lazy(() => import("./pages/Reports"));
```

**Senior-level point:** Measure both transferred size and execution cost. A small compressed bundle can still contain expensive JavaScript that takes significant time to parse and execute.

## **6. A user submits a form twice because the first response is slow. How do you prevent duplicate business operations?**

Disabling the button improves the user experience, but it is not sufficient for business-level protection.

A duplicate can still happen because:

- The user submits from multiple tabs.
- The browser retries.
- The network response is lost.
- The request reaches multiple server instances.
- The user refreshes and submits again.

### **Frontend: Prevent repeated clicks**

```javascript
function PaymentForm() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (submitting) return;

    setSubmitting(true);

    try {
      await submitPayment();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <button disabled={submitting} onClick={handleSubmit}>
      {submitting ? "Processing..." : "Pay"}
    </button>
  );
}
```

For immediate protection against two events before React commits the state update, use a ref as a synchronous lock:

```javascript
const inFlight = useRef(false);

async function handleSubmit() {
  if (inFlight.current) return;

  inFlight.current = true;
  setSubmitting(true);

  try {
    await submitPayment();
  } finally {
    inFlight.current = false;
    setSubmitting(false);
  }
}
```

### **Backend: Use idempotency keys**

```http
POST /api/payments
Idempotency-Key: 7f2d-request-123
```

The backend stores the key and associates it with the operation result.

A simplified database structure:

```sql
CREATE TABLE idempotency_records (
  idempotency_key VARCHAR(150) PRIMARY KEY,
  status VARCHAR(30) NOT NULL,
  response JSONB
);
```

The backend must atomically claim the key and coordinate it with the business operation. A unique constraint alone is not the entire implementation.

For payments, use the same idempotency key when retrying the same logical operation.

**Interview answer:** "I prevent accidental repeated submissions in the UI, but enforce idempotency on the backend because only the backend can reliably protect the business operation across users, tabs, retries and server instances."

## **7. A page renders 50,000 records. What belongs on the server and what belongs in the browser?**

The first question is whether all 50,000 records need to be transferred to the browser.

Usually, they don't.

### **Recommended architecture**

**Database — 50,000+ records**

**Backend API**

Filtering · Sorting · Pagination · Authorization

**React Browser**

Visible rows · UI state · Selection · Interaction

### **Server responsibilities**

- Database filtering.
- Sorting large datasets.
- Pagination.
- Authorization and tenant isolation.
- Aggregations.
- Search queries.
- Data validation.
- Sensitive business calculations.

### **Browser responsibilities**

- Display current page.
- Sort a small already-loaded dataset when appropriate.
- Manage row selection.
- Manage temporary UI state.
- Render visible rows using virtualization.
- Handle keyboard navigation and accessibility.

### **API example**

```http
GET /api/transactions?page=1&limit=50&sortBy=date&order=desc
```

Response:

```json
{
  "data": [
    {
      "id": "TX101",
      "amount": 5000,
      "date": "2026-12-30"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 50000,
    "totalPages": 1000
  }
}
```

For large or frequently changing datasets, cursor pagination is often more efficient and stable than large offset-based pagination.

### **React virtualization**

Use `@tanstack/react-virtual` or another virtualization library.

Only visible rows are mounted, instead of all 50,000.

**Senior-level decision:** Server-side pagination and filtering reduce data transfer and database work. Browser virtualization reduces DOM and rendering work. They solve different bottlenecks and can be used together.

## **8. A component's effect works in production but behaves differently in StrictMode. How do you investigate?**

React StrictMode intentionally performs additional development-only checks.

In React 18 and later, under StrictMode, React can run an extra setup-and-cleanup cycle for effects during development.

Conceptually:

```plaintext
Component mounts
      |
Effect setup
      |
Effect cleanup
      |
Effect setup again
```

This helps identify effects that don't correctly clean up.

### **Common issue**

```javascript
useEffect(() => {
  fetch("/api/users")
    .then((res) => res.json())
    .then(setUsers);
}, []);
```

This effect doesn't cancel its request. In development, StrictMode may expose duplicate requests.

### **Better implementation**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadUsers();

  return () => controller.abort();
}, []);
```

### **What should I investigate?**

- Is the effect missing cleanup?
- Are event listeners removed?
- Are subscriptions unsubscribed?
- Are timers cleared?
- Can requests be cancelled?
- Does the effect incorrectly perform a business operation?
- Is the setup/cleanup cycle safe to repeat?

### **Important distinction**

A GET request being initiated twice in development doesn't necessarily mean the production application will make two requests.

However, a POST operation such as creating an order should not be triggered by an effect that assumes it will execute exactly once.

**Interview answer:** "I don't disable StrictMode to hide the problem. I make effects resilient to setup and cleanup, ensure subscriptions and requests are cleaned up, and move user-triggered business operations into event handlers or appropriate server actions."

## **9. A microfrontend uses a different React version from the host. What problems might occur?**

This depends on how the microfrontend is integrated.

### **Problem 1: Multiple React copies**

If host and remote each bundle their own React copy, problems can include:

- Increased bundle size.
- Invalid Hook Call errors in certain configurations.
- Incompatible React and React DOM combinations.
- Difficult debugging.
- Unexpected behavior around shared dependencies.

### **Problem 2: Shared dependency incompatibility**

Suppose:

```plaintext
Host:
React 19

Remote:
React 18
```

If both use separate React runtimes, isolation may be possible, but shared components and libraries need careful compatibility testing.

If they share a runtime, React and React DOM versions must be compatible and configured consistently.

### **Problem 3: Shared state and Context**

A Context created using one React instance may not behave as expected when consumers are rendered under a different React runtime or incompatible integration setup.

### **Solutions**

**Option A: Shared React dependencies**

With Module Federation, configure React and React DOM as shared singleton dependencies, using compatible versions.

**Option B: Isolated microfrontend**

Each microfrontend owns its runtime and mounts in its own root. Communicate through explicit contracts such as custom events or a shared messaging API.

**Option C: Standardize versions**

For a large application, align React versions across teams wherever practical.

### **Example architecture**

```plaintext
Host Application
   |
   +---- Header Microfrontend
   |
   +---- Dashboard Microfrontend
   |
   +---- Reports Microfrontend
```

Each microfrontend should have clear ownership of routing, styling, dependencies and communication.

**Senior-level answer:** "I first decide whether React is shared or isolated. If shared, I standardize compatible React and React DOM versions and configure singleton dependencies. If isolated, I avoid relying on cross-runtime Context and use explicit communication contracts."

## **10. A React 19 Server Component needs an interactive dropdown. How would you divide the component boundary?**

This is a key React Server Components concept.

Server Components can render content on the server and cannot directly use client-only interactive hooks such as `useState`, `useEffect` or browser event handlers.

The interactive dropdown should be a Client Component.

### **Recommended structure**

```plaintext
ProductPage (Server Component)
       |
       +---- ProductDetails (Server Component)
       |
       +---- ProductDropdown (Client Component)
                    |
                    +---- useState
                    +---- onChange
                    +---- Browser interactions
```

### **Server Component**

```javascript
// ProductPage.jsx
// Server Component

import ProductDropdown from "./ProductDropdown";

export default async function ProductPage() {
  const products = await getProducts();

  return (
    <main>
      <h1>Products</h1>

      <ProductDropdown products={products} />
    </main>
  );
}
```

### **Client Component**

```javascript
// ProductDropdown.jsx

"use client";

import { useState } from "react";

export default function ProductDropdown({ products }) {
  const [selected, setSelected] = useState("");

  return (
    <select
      value={selected}
      onChange={(event) => setSelected(event.target.value)}
    >
      <option value="">Select product</option>

      {products.map((product) => (
        <option key={product.id} value={product.id}>
          {product.name}
        </option>
      ))}
    </select>
  );
}
```

### **What happens?**

1. Server Component fetches product data.
2. Server renders the page.
3. Client Component receives serializable product data.
4. React hydrates the interactive component.
5. User can interact with the dropdown.

### **Important boundary rules**

| Server Component             | Client Component       |
| ---------------------------- | ---------------------- |
| Fetch server data            | Handle interactions    |
| Access server-only resources | Use React state        |
| Keep secrets on server       | Use browser APIs       |
| Render static content        | Handle event handlers  |
| Reduce client JavaScript     | Support interactive UI |

A Client Component can receive server-rendered content through `children`, which is useful for composing server and client UI.

**Important:** A Server Component is not simply a component that renders once in the browser. It is a component whose rendering happens on the server and whose implementation isn't shipped as client-side component JavaScript.

# **Final Senior React Revision Table**

| Scenario                     | Main concept               | Recommended solution               |
| ---------------------------- | -------------------------- | ---------------------------------- |
| Repeated renders             | Rendering behavior         | React Profiler                     |
| Out-of-order requests        | Race conditions            | AbortController / request ID       |
| Large Context                | State architecture         | Split Context / selectors          |
| Independent widgets          | Fault isolation            | Error Boundaries / Suspense        |
| Large bundle                 | Bundle optimization        | Visualizer / lazy loading          |
| Duplicate submissions        | Idempotency                | UI lock + backend key              |
| 50K records                  | Large dataset handling     | Server pagination + virtualization |
| StrictMode differences       | Effect lifecycle           | Correct cleanup                    |
| Different React versions     | Microfrontend architecture | Shared singleton or isolation      |
| Interactive Server Component | RSC boundary               | Client Component                   |

# **Additional senior-level follow-up questions**

These are worth preparing because interviewers often go one level deeper after the initial answer.

1. Why can `React.memo` still cause a component to render?
2. Why doesn't `Promise.all` cancel the remaining requests when one fails?
3. When would you choose `useSyncExternalStore` instead of Context?
4. How do you prevent a failed Suspense component from remaining stuck?
5. How do you implement optimistic UI with rollback?
6. How do you prevent a React component from displaying data belonging to a previous user after logout?
7. How do you handle partial failures when five dashboard APIs execute in parallel?
8. How do you avoid duplicate API calls caused by multiple components requesting the same data?
9. What happens when a lazy-loaded component fails to download?
10. How do you test React Server Components and Client Component boundaries?

**My recommendation for senior interviews:** Be ready to explain not only the solution but also its trade-offs. For example, request cancellation saves unnecessary work, request IDs protect state from stale responses, and backend idempotency protects business operations. These solve three different problems, and recognizing that distinction demonstrates strong engineering judgment.

# **⚛️ React.js Interview Questions**

## **1. What is the&#x20;**`useRef`**&#x20;Hook, and how does it work?**

`useRef` is a React Hook that stores a mutable value between renders without triggering a re-render when the value changes.

**Syntax:**

```javascript
const ref = useRef(initialValue);
```

It returns an object:

```javascript
{
  current: initialValue;
}
```

### **Example: Accessing a DOM element**

```javascript
import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} placeholder="Search..." />
      <button onClick={handleFocus}>Focus</button>
    </>
  );
}
```

**Important points:**

- The ref object persists across renders.
- Updating `ref.current` does not trigger a re-render.
- React assigns the DOM element to `ref.current` after mounting.
- Changing `ref.current` does not cause React to update the UI.

## **2. Apart from DOM manipulation, where else can&#x20;**`useRef`**&#x20;be useful?**

Common use cases:

**A. Store previous state**

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  const previousCount = useRef();

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {previousCount.current}</p>

      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}
```

**B. Store timer IDs**

```javascript
const timerRef = useRef(null);

const startTimer = () => {
  timerRef.current = setInterval(() => {
    console.log("Timer running");
  }, 1000);
};

const stopTimer = () => {
  clearInterval(timerRef.current);
};
```

**C. Prevent duplicate actions**

```javascript
const isSubmitting = useRef(false);

async function handleSubmit() {
  if (isSubmitting.current) return;

  isSubmitting.current = true;

  try {
    await submitForm();
  } finally {
    isSubmitting.current = false;
  }
}
```

**D. Store mutable values without rendering**

Useful for:

- WebSocket connections.
- Previous values.
- Timeout and interval IDs.
- Request IDs.
- Third-party library instances.

**Interview tip:** Use state when a value affects the UI. Use refs when you need to preserve a value without triggering a render.

## **3. How does the&#x20;**`useEffect`**&#x20;Hook work?**

`useEffect` lets you synchronize a React component with external systems, such as APIs, timers, subscriptions, and browser events.

**Syntax:**

```javascript
useEffect(() => {
  // Side effect

  return () => {
    // Cleanup
  };
}, [dependencies]);
```

### **Three dependency scenarios**

**A. No dependency array**

Runs after every committed render.

```javascript
useEffect(() => {
  console.log("After every render");
});
```

**B. Empty dependency array**

Runs after the component mounts.

```javascript
useEffect(() => {
  console.log("Component mounted");
}, []);
```

**C. Dependency array with values**

Runs after mounting and when a dependency changes.

```javascript
useEffect(() => {
  console.log("Count changed:", count);
}, [count]);
```

### **Example: Fetch API data**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      const data = await response.json();
      setUsers(data);
    }

    fetchUsers();
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Important:** Effects run after React commits the UI. In development, StrictMode can run an additional setup-and-cleanup cycle to help identify unsafe effects.

## **4. Why do we use a cleanup function inside&#x20;**`useEffect`**?**

A cleanup function prevents resource leaks and unwanted behavior when an effect is no longer needed.

It is commonly used for:

- Clearing timers.
- Removing event listeners.
- Unsubscribing from WebSockets.
- Aborting API requests.
- Cleaning up subscriptions.

### **Example: Timer cleanup**

```javascript
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <h2>{count}</h2>;
}
```

### **Example: Event listener cleanup**

```javascript
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

### **When does cleanup execute?**

1. Before the effect runs again when its dependencies change.
2. When the component unmounts.
3. During the extra development StrictMode setup/cleanup cycle.

**Interview answer:** Cleanup ensures that resources created by an effect are released when they are no longer required.

## **5. Difference between&#x20;**`localStorage`**&#x20;and&#x20;**`sessionStorage`

Both are browser Web Storage APIs that store key-value pairs as strings.

| Feature         | localStorage           | sessionStorage                         |
| --------------- | ---------------------- | -------------------------------------- |
| Lifetime        | Persists until cleared | Current tab session                    |
| Browser restart | Data remains           | Normally cleared when tab session ends |
| Scope           | Same origin            | Same origin and tab                    |
| Capacity        | Browser-dependent      | Browser-dependent                      |
| API             | Same                   | Same                                   |

### **localStorage example**

```javascript
// Store
localStorage.setItem("username", "Sudhir");

// Read
const username = localStorage.getItem("username");

// Remove one item
localStorage.removeItem("username");

// Clear everything
localStorage.clear();
```

### **sessionStorage example**

```javascript
sessionStorage.setItem("formStep", "2");

const step = sessionStorage.getItem("formStep");

sessionStorage.removeItem("formStep");
```

### **When should we use each?**

**localStorage:**

- Theme preference.
- Language preference.
- Non-sensitive user settings.
- Persistent UI preferences.

**sessionStorage:**

- Temporary form progress.
- Current tab workflow.
- Temporary filters.
- Short-lived tab-specific data.

**Security note:** Neither storage mechanism should hold sensitive authentication secrets. JavaScript can access both, making them vulnerable to theft through XSS.

# **🟨 JavaScript Concepts**

## **1. What are Closures?**

A closure is created when a function remembers variables from its outer lexical scope, even after the outer function has finished executing.

### **Example**

```javascript
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

### **How does it work?**

1. `counter()` creates a local variable `count`.
2. It returns an inner function.
3. The outer function finishes executing.
4. The returned function still has access to `count`.

### **Real-world use cases**

- Data privacy.
- Function factories.
- Memoization.
- Debouncing and throttling.
- Event handlers.
- Maintaining private state.

**Interview answer:** A closure allows a function to retain access to its lexical environment even after its outer function has completed execution.

## **2. Explain Event Bubbling and Event Capturing.**

JavaScript event propagation has three phases:

## **Event propagation**

**1. Capturing phase**

Window → Document → Parent → Target

**2. Target phase**

Event reaches the target element

**3. Bubbling phase**

Target → Parent → Document → Window

### **Event Bubbling**

The event travels from the target element to its parent elements.

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

```javascript
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked");
});
```

Clicking the button outputs:

```plaintext
Child clicked
Parent clicked
```

### **Event Capturing**

The event travels from the outer elements toward the target.

```javascript
parent.addEventListener(
  "click",
  () => {
    console.log("Parent capturing");
  },
  true,
);

child.addEventListener("click", () => {
  console.log("Child clicked");
});
```

Output:

```plaintext
Parent capturing
Child clicked
```

The third argument `true` enables capturing. You can also use `{ capture: true }`.

## **3. How does event propagation work in JavaScript?**

Event propagation describes how an event travels through the DOM.

There are three phases:

1. Capturing.
2. Target.
3. Bubbling.

### **Example: Complete propagation**

```html
<div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div>
```

```javascript
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

grandparent.addEventListener(
  "click",
  () => console.log("Grandparent capturing"),
  true,
);

parent.addEventListener("click", () => console.log("Parent capturing"), true);

child.addEventListener("click", () => console.log("Child target"));

parent.addEventListener("click", () => console.log("Parent bubbling"));

grandparent.addEventListener("click", () =>
  console.log("Grandparent bubbling"),
);
```

Clicking the button produces:

```plaintext
Grandparent capturing
Parent capturing
Child target
Parent bubbling
Grandparent bubbling
```

### `stopPropagation()`**&#x20;vs&#x20;**`stopImmediatePropagation()`

**stopPropagation():**

Prevents the event from continuing to other elements in the propagation path.

```javascript
child.addEventListener("click", (event) => {
  event.stopPropagation();
});
```

**stopImmediatePropagation():**

Also prevents other listeners on the same element from executing.

```javascript
child.addEventListener("click", (event) => {
  event.stopImmediatePropagation();
});
```

### **What is Event Delegation?**

Event delegation means attaching one event listener to a parent instead of attaching listeners to multiple child elements.

```html
<ul id="menu">
  <li data-id="1">Home</li>
  <li data-id="2">About</li>
  <li data-id="3">Contact</li>
</ul>
```

```javascript
document.getElementById("menu").addEventListener("click", (event) => {
  const item = event.target.closest("li");

  if (!item || !event.currentTarget.contains(item)) {
    return;
  }

  console.log("Selected:", item.dataset.id);
});
```

**Benefits:**

- Fewer event listeners.
- Better memory efficiency for large lists.
- Works with dynamically added child elements.
- Simplifies event handling.

# **💻 JavaScript Coding Challenges**

## **1. Capitalize the First Letter of Every Word**

**Input:**

```javascript
const str = "india is my country.";
```

**Solution 1: Using&#x20;**`split()`**,&#x20;**`map()`**&#x20;and&#x20;**`join()`

```javascript
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => {
      if (!word) return word;

      return word[0].toUpperCase() + word.slice(1);
    })
    .join(" ");
}

console.log(capitalizeWords("india is my country."));
```

Output:

```plaintext
India Is My Country.
```

**Solution 2: Using Regular Expression**

```javascript
function capitalizeWords(str) {
  return str.replace(/\b[a-z]/gi, (char) => char.toUpperCase());
}

console.log(capitalizeWords("india is my country."));
```

Output:

```plaintext
India Is My Country.
```

**Interview follow-up:** How would you handle multiple spaces?

The first solution preserves repeated spaces because splitting and joining with a single space can change them. A whitespace-aware regex solution is:

```javascript
function capitalizeWords(str) {
  return str.replace(/\b[a-z]/gi, (char) => char.toUpperCase());
}
```

## **2. Print Numbers with a Delay**

Print numbers from 1 to 10 with a one-second delay.

### **Solution 1: Using&#x20;**`setInterval()`

```javascript
let count = 1;

const timer = setInterval(() => {
  console.log(count);

  count++;

  if (count > 10) {
    clearInterval(timer);
  }
}, 1000);
```

### **Solution 2: Using&#x20;**`setTimeout()`**&#x20;recursively**

```javascript
function printNumbers(num) {
  if (num > 10) return;

  setTimeout(() => {
    console.log(num);
    printNumbers(num + 1);
  }, 1000);
}

printNumbers(1);
```

### **Solution 3: Using async/await**

```javascript
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function printNumbers() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);

    if (i < 10) {
      await delay(1000);
    }
  }
}

printNumbers();
```

**Interview comparison:**

| Approach               | Explanation                                        |
| ---------------------- | -------------------------------------------------- |
| `setInterval`          | Repeats at a specified interval                    |
| Recursive `setTimeout` | Schedules the next execution after the current one |
| `async/await`          | Makes asynchronous sequential logic easier to read |

Note: These timers schedule callbacks; they do not guarantee execution at exactly one-second intervals.

# **⚛️ React Practical Coding Challenge**

## **Build a Timer Application**

Requirements:

- Start: Begin counting from zero.
- Pause: Stop counting without resetting the value.
- Resume: Continue from the paused value.
- Reset: Stop the timer and reset the counter to zero.

Complete React implementation

### **Timer component**

```javascript
import { useEffect, useRef, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCount(0);
  };

  return (
    <div>
      <h2>Timer Application</h2>

      <h1>{count} seconds</h1>

      <button onClick={handleStart} disabled={isRunning}>
        Start
      </button>

      <button onClick={handlePause} disabled={!isRunning}>
        Pause
      </button>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Timer;
```

### **How does it work?**

1. `count` stores the current timer value.
2. `isRunning` determines whether the timer should run.
3. `useEffect` creates the interval when `isRunning` becomes `true`.
4. `useRef` stores the interval ID.
5. Cleanup clears the previous interval when the timer pauses or the component unmounts.
6. Reset stops the timer and sets the count to zero.

### **Senior-level interview follow-up questions**

| Question                              | Expected concept                                         |
| ------------------------------------- | -------------------------------------------------------- |
| Why use `useRef` for the timer ID?    | Store mutable interval ID without rendering              |
| Why use functional state update?      | Avoid stale state inside interval callback               |
| What happens if cleanup is missing?   | Multiple intervals can keep running                      |
| Why disable Start while running?      | Prevent duplicate interval creation                      |
| What happens in StrictMode?           | Extra effect setup/cleanup cycle in development          |
| How would you implement milliseconds? | Higher-frequency interval or timestamp-based calculation |
| How would you persist timer state?    | Storage or backend, depending on requirements            |

**Important senior-level improvement:** For a stopwatch that must remain accurate even when browser tabs are inactive or timers are delayed, calculate elapsed time using `Date.now()` rather than assuming every interval callback runs exactly once per second.

# **Senior Full-Stack Developer Interview Preparation**

I'll cover the JavaScript coding problems, deployment/SIT, React state management, and Node.js concurrency with practical examples and interview-ready explanations.

# **1. JavaScript Coding Challenges**

## **1️⃣ Remove duplicate elements without&#x20;**`includes()`**&#x20;or&#x20;**`Set`

**Input:**

```javascript
const arr = [1, 2, 3, 2, 4, 1, 5];
```

**Expected output:**

```javascript
[1, 2, 3, 4, 5];
```

### **Solution 1: Using nested loops**

```javascript
function removeDuplicates(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      result[result.length] = arr[i];
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));
```

**Complexity:**

- Time: O(n²)
- Space: O(n)

### **Solution 2: Using an object as a lookup table**

```javascript
function removeDuplicates(arr) {
  const seen = Object.create(null);
  const result = [];

  for (const item of arr) {
    const key = typeof item + ":" + String(item);

    if (!seen[key]) {
      seen[key] = true;
      result[result.length] = item;
    }
  }

  return result;
}
```

This second solution is suitable for primitive values such as strings and numbers, but the key conversion can collide for certain values. For a general array, the nested-loop implementation is safer.

**Interview follow-up:** How would you handle objects?

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" },
];

function uniqueById(arr) {
  const result = [];

  for (const user of arr) {
    let found = false;

    for (const existing of result) {
      if (existing.id === user.id) {
        found = true;
        break;
      }
    }

    if (!found) result[result.length] = user;
  }

  return result;
}
```

## **2️⃣ Reverse a string without using&#x20;**`reverse()`

**Input:**

```javascript
const str = "javascript";
```

**Expected output:**

```plaintext
tpircsavaj
```

### **Solution 1: Using a for loop**

```javascript
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("javascript"));
```

### **Solution 2: Using two pointers**

```javascript
function reverseString(str) {
  const arr = str.split("");

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const temp = arr[left];

    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }

  return arr.join("");
}

console.log(reverseString("javascript"));
```

**Complexity:**

| Approach     | Time | Space |
| ------------ | ---- | ----- |
| For loop     | O(n) | O(n)  |
| Two pointers | O(n) | O(n)  |

Note: These basic solutions reverse UTF-16 code units, not necessarily complete Unicode characters such as emoji or combined accented characters.

# **2. Deployment and SIT**

## **1️⃣7️⃣ How can you reduce deployment pipeline issues?**

A reliable CI/CD pipeline should detect problems before production deployment.

### **Recommended pipeline**

**1**

**Developer pushes code**

Git commit and pull request

**2**

**Static checks**

ESLint, TypeScript, formatting

**3**

**Automated tests**

Unit and integration tests

**4**

**Build and package**

Create immutable Docker image

**5**

**SIT deployment**

Integration testing with dependent services

**6**

**QA / UAT**

Functional and acceptance testing

**7**

**Production deployment**

Promote the same tested image

**8**

**Post-deployment verification**

Smoke tests, logs, metrics, rollback if necessary

### **Practical ways to reduce issues**

1. Automate unit, integration and end-to-end tests.
2. Keep environment configurations separate.
3. Use the same Docker image across SIT, QA and production.
4. Store secrets in a secret manager, not source code.
5. Run database migrations in a controlled manner.
6. Prevent simultaneous conflicting deployments.
7. Add smoke tests after deployment.
8. Use health checks and monitoring.
9. Use blue-green or canary deployment where appropriate.
10. Define a tested rollback strategy.

### **Example GitHub Actions pipeline**

```yaml
name: React Node CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22

      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

**Interview answer:** I reduce deployment failures through automated quality gates, environment parity, immutable artifacts, database migration checks, deployment approvals, smoke testing, monitoring and automated rollback.

## **1️⃣8️⃣ What is a SIT environment, and why is it important?**

SIT stands for **System Integration Testing**.

It is an environment where multiple application components and external systems are integrated and tested together.

### **Example: Banking application**

Imagine a customer purchases a mobile phone using a bank offer.

The system involves:

- React frontend.
- Node.js order service.
- Product service.
- Cart service.
- Payment service.
- Bank offer service.
- Database.

In SIT, we test whether these services communicate correctly.

**React Application**

**Node.js API / Gateway**

Cart Service

Offer Service

Payment Service

Order Service

**Database and external integrations**

### **Different environments**

| Environment | Purpose                           |
| ----------- | --------------------------------- |
| Development | Developer testing                 |
| SIT         | Service integration testing       |
| QA          | Functional and regression testing |
| UAT         | Business/user acceptance          |
| Production  | Live customer application         |

### **What do we test in SIT?**

- API-to-API communication.
- Authentication and authorization.
- Database integration.
- Third-party service integration.
- Request/response contracts.
- Error handling and timeouts.
- End-to-end business workflows.

**Interview answer:** SIT verifies that independently developed components work together correctly before the application moves to user acceptance testing or production.

# **3. React Output-Based Interview Questions**

These questions test how well you understand React rendering, closures, state batching and Hooks.

## **Question 1: State updates inside an event handler**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

**What is the output after clicking once?**

Answer: 1

**Why?**

All three calls use the same `count` value from the current render.

Each call effectively does:

```javascript
setCount(0 + 1);
```

React batches these updates.

**Correct way to increment three times:**

```javascript
function handleClick() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```

Now the result is `3`.

## **Question 2: State update with setTimeout**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

**What happens if you click the button three times quickly?**

Answer: Usually 1

Each timeout captures the `count` value from the render in which the click handler was created. If all three callbacks capture `0`, they all set the value to `1`.

Use a functional update:

```javascript
setTimeout(() => {
  setCount((prev) => prev + 1);
}, 1000);
```

Now each callback increments the latest state.

## **Question 3:&#x20;**`useEffect`**&#x20;dependency**

```javascript
function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect:", count);
  }, []);

  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}
```

**What gets logged?**

Answer: Effect: 0

The empty dependency array means the effect runs on mount, not whenever `count` changes.

Change it to:

```javascript
useEffect(() => {
  console.log("Effect:", count);
}, [count]);
```

Now it runs after mounting and after each committed change to `count`.

## **Question 4: Object state mutation**

```javascript
function App() {
  const [user, setUser] = useState({
    name: "John",
    age: 25,
  });

  function updateAge() {
    user.age = 30;
    setUser(user);
  }

  return <h2>{user.age}</h2>;
}
```

**What is the problem?**

The object is mutated directly, and the same object reference is passed to `setUser`. React may skip the update because the new state is `Object.is`-equal to the previous state.

Correct implementation:

```javascript
setUser((prev) => ({
  ...prev,
  age: 30,
}));
```

## **Question 5: Parent and child rendering**

```javascript
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");
  return <h2>{name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent rendered");

  return (
    <>
      <Child name="React" />
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
    </>
  );
}
```

**What happens after clicking the button?**

- Parent renders again.
- Child does not render again because its `name` prop remains unchanged.
- `React.memo` performs a shallow comparison of props.

## **Question 6: Function identity**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <Child onClick={handleClick} />
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
    </>
  );
}
```

If `Child` is wrapped in `React.memo`, will it skip rendering when the parent updates?

**Answer: No.**

A new function is created on every parent render, so the prop reference changes.

Use:

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

This preserves the function reference between renders.

## **Practice: Predict the output**

**React output quiz**

0/4 answered

**1. What does this return after one click?**

setCount(count + 1);\
setCount(count + 1);

0

1

2

**2. What does this return after one click?**

setCount(c => c + 1);\
setCount(c => c + 1);

1

2

3

**3. When does useEffect(() => {}, []) run?**

useEffect(() => {\
&#x20; console.log('Effect');\
}, []);

After every render

After mount (plus StrictMode development check)

Only on unmount

**4. Does changing ref.current trigger a render?**

myRef.current = 100;

Yes

No

Only in StrictMode

Reset quiz

# **4. React Scenario: Cart, Bank Offer and Product Removal**

## **1️⃣1️⃣ A customer adds a phone to the cart, applies a bank offer, and then removes the product. How would you manage these actions across components?**

This is a state-management and business-logic question.

### **Requirement**

Imagine an e-commerce application:

1. Customer adds a phone to the cart.
2. Customer applies a bank offer.
3. Discount is calculated.
4. Customer removes the phone.
5. The applied offer must be recalculated or removed if no longer eligible.

### **Recommended architecture**

Use a shared cart state, such as Redux Toolkit, Context with `useReducer`, or another centralized store.

For a larger e-commerce application, Redux Toolkit is a reasonable choice because cart actions and business rules can be managed centrally.

**Cart State Store**

Products · Offer · Discount · Total

Product List

Offer Section

Cart Summary

Checkout

All components read from and dispatch actions to the shared store.

### **Step 1: Define the state**

```javascript
const initialState = {
  items: [],
  appliedOffer: null,
};
```

### **Step 2: Create a Redux Toolkit slice**

```javascript
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    appliedOffer: null,
  },

  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);

      // Clear the offer if the cart becomes empty.
      if (state.items.length === 0) {
        state.appliedOffer = null;
      }
    },

    applyOffer(state, action) {
      state.appliedOffer = action.payload;
    },

    removeOffer(state) {
      state.appliedOffer = null;
    },
  },
});

export const { addToCart, removeFromCart, applyOffer, removeOffer } =
  cartSlice.actions;

export default cartSlice.reducer;
```

Redux Toolkit uses Immer internally, so these apparent mutations are converted into immutable state updates.

### **Step 3: Calculate the total using selectors**

```javascript
export const selectSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export const selectDiscount = (state) => {
  const subtotal = selectSubtotal(state);
  const offer = state.cart.appliedOffer;

  if (!offer || subtotal < offer.minimumSpend) {
    return 0;
  }

  return Math.min(
    (subtotal * offer.discountPercentage) / 100,
    offer.maximumDiscount,
  );
};

export const selectFinalTotal = (state) =>
  selectSubtotal(state) - selectDiscount(state);
```

### **Step 4: Use actions in components**

```javascript
function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
  );
}
```

```javascript
function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return items.map((item) => (
    <div key={item.id}>
      {item.name}

      <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
    </div>
  ));
}
```

### **Senior-level considerations**

- Keep cart state in one shared store.
- Derive totals and discounts instead of duplicating them in state.
- Revalidate offers whenever relevant cart data changes.
- Handle quantity changes and offer eligibility.
- Avoid trusting frontend discount calculations during checkout.
- The backend must validate the offer, product price, eligibility and final order amount.
- Use an idempotency key for order submission to prevent duplicate orders.

**Interview answer:** I would keep cart and offer state in a centralized store, dispatch actions from individual components, and derive subtotal, discount and final amount through selectors. The backend would independently validate all pricing and offer rules before creating the order.

## **1️⃣6️⃣ Can Context be used to manage global application state?**

**Yes.** React Context can share values across components without manually passing props through every level.

### **Example**

```javascript
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

function Product() {
  const { addToCart } = useContext(CartContext);

  return (
    <button
      onClick={() =>
        addToCart({
          id: 1,
          name: "Phone",
        })
      }
    >
      Add to Cart
    </button>
  );
}
```

Wrap the application:

```javascript
function App() {
  return (
    <CartProvider>
      <Product />
    </CartProvider>
  );
}
```

### **When should you use Context?**

Good use cases:

- Theme.
- Language.
- Authentication session.
- User preferences.
- Small or moderately complex shared state.

### **When should you consider Redux Toolkit or another store?**

- Large shared state.
- Frequent updates.
- Complex business workflows.
- Advanced selectors.
- Middleware and action tracking.
- More structured debugging requirements.

| Context API                         | Redux Toolkit                          |
| ----------------------------------- | -------------------------------------- |
| Built into React                    | External library                       |
| Shares values                       | Provides state management architecture |
| Simple setup                        | More structured                        |
| No built-in selector subscriptions  | Supports selectors                     |
| Good for low-frequency shared state | Useful for complex application state   |

**Important:** Context is not inherently slow. But when a provider's value changes, consumers that read that Context are updated. Splitting Context by responsibility and update frequency can reduce unnecessary work.

## **1️⃣7️⃣ Does Context support two-way communication?**

Context is not just a one-way value mechanism. It can provide both shared state and functions that update that state.

However, Context itself does not implement a special two-way binding mechanism.

### **Example**

```javascript
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

Consumer:

```javascript
function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Current theme: {theme}
    </button>
  );
}
```

### **Communication flow**

**Provider**

Owns state and update functions

**Consumer reads Context value**

**Consumer calls update function**

Provider state changes and consumers receive the updated value.

**Interview answer:** Context provides shared values to consumers. If we include setter functions or dispatch functions in the Context value, consumers can request updates to the shared state. Therefore, it supports bidirectional data flow through state and actions, but it is not two-way data binding.

# **5. Node.js Concurrency and Worker Threads**

## **1️⃣8️⃣ Node.js is single-threaded. How does it handle multiple operations concurrently?**

Node.js uses an event-driven, non-blocking architecture.

JavaScript execution normally happens on the main thread, while Node.js delegates certain operations to the operating system or libuv's thread pool.

### **How it works**

Consider these operations:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 1000);

const fs = require("fs");

fs.readFile("data.txt", "utf8", (err, data) => {
  console.log("File reading completed");
});

console.log("End");
```

Possible output:

```plaintext
Start
End
File reading completed
Timer completed
```

The exact order of the asynchronous callbacks depends on when each operation completes.

### **Node.js architecture**

**JavaScript Main Thread**

Call Stack · Event Loop

**Operating System**

Network I/O, sockets

**libuv Thread Pool**

File system, selected DNS and crypto operations

**Completion callbacks**

Scheduled for execution by the event loop

### **Important concepts**

| Component   | Responsibility                                              |
| ----------- | ----------------------------------------------------------- |
| Call Stack  | Executes JavaScript                                         |
| Event Loop  | Coordinates callback execution                              |
| libuv       | Handles asynchronous I/O coordination                       |
| Thread Pool | Executes selected blocking or CPU-related native operations |
| OS          | Handles many network operations asynchronously              |

By default, libuv's thread pool has four threads.

You can configure it using:

```bash
UV_THREADPOOL_SIZE=8 node server.js
```

This setting must be applied before the thread pool is initialized.

**Interview answer:** Node.js handles concurrent requests using non-blocking I/O and the event loop. It delegates operations to the operating system or libuv thread pool, allowing the main JavaScript thread to process other work while those operations are pending.

## **1️⃣9️⃣ How can you execute CPU-intensive tasks without blocking the event loop?**

CPU-intensive tasks include:

- Large mathematical calculations.
- Image processing.
- PDF generation.
- Data compression.
- Large data transformations.
- Complex encryption or computation.

If these tasks execute synchronously on the main thread, other requests cannot be processed until the computation finishes.

### **Problem example**

```javascript
app.get("/calculate", (req, res) => {
  let result = 0;

  for (let i = 0; i < 1e9; i++) {
    result += i;
  }

  res.json({ result });
});
```

This blocks the event loop.

### **Solution: Worker Threads**

Move CPU-intensive work to another JavaScript thread.

Other options include:

- A background worker service.
- A job queue such as BullMQ.
- A separate processing service.
- Native libraries that perform work outside the main JS thread.

Use Worker Threads for CPU-intensive JavaScript computations within a Node.js process.

## **2️⃣0️⃣ What are Worker Threads, and when should you use them?**

Worker Threads allow Node.js to execute JavaScript in multiple threads.

Each worker has its own:

- JavaScript execution thread.
- V8 isolate.
- Event loop.
- JavaScript execution context.

### **Main thread example**

`main.js`

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", (error) => {
  console.error("Worker error:", error);
});

worker.on("exit", (code) => {
  console.log("Worker exited:", code);
});

worker.postMessage(10);
```

### **Worker file**

`worker.js`

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", (number) => {
  let result = 0;

  for (let i = 0; i < number * 1000000; i++) {
    result += i;
  }

  parentPort.postMessage(result);
});
```

The main thread continues processing other work while the worker calculates.

### **When should you use Worker Threads?**

| Scenario                   | Worker Threads?     |
| -------------------------- | ------------------- |
| CPU-heavy calculations     | Yes                 |
| Image processing           | Yes                 |
| Large data transformations | Yes                 |
| PDF generation             | Potentially         |
| Normal HTTP requests       | Usually unnecessary |
| Database queries           | Usually unnecessary |
| Network API calls          | Usually unnecessary |

**Senior-level point:** Creating a new worker for every request is expensive. For production workloads, use a worker pool that reuses a limited number of workers.

## **2️⃣1️⃣ If JavaScript runs on a main thread, where do additional worker threads come from?**

JavaScript normally executes on the main thread, but Node.js runs on top of native runtime components including:

- V8 JavaScript engine.
- libuv.
- Native operating-system threading facilities.

When you create a Worker Thread:

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");
```

Node.js creates a separate native operating-system thread and initializes a separate V8 isolate for that worker.

### **Main thread vs Worker Thread**

**Main Thread**

V8 isolate

JavaScript execution

HTTP requests

Event loop

**Worker Thread**

Separate V8 isolate

JavaScript execution

CPU calculations

Own event loop

Message passing / SharedArrayBuffer

**Important distinction:**

- The libuv thread pool is used for selected native asynchronous operations.
- Worker Threads execute JavaScript in separate threads.
- They are different mechanisms.

**Interview answer:** Node.js can create additional native threads through the Worker Threads API. Each worker runs JavaScript in its own V8 isolate, enabling parallel CPU execution.

## **2️⃣2️⃣ How can multiple worker threads communicate and coordinate within a Node.js process?**

Node.js provides several communication mechanisms.

### **Method 1: Message Passing**

Use `postMessage()` and `parentPort`.

This is the most common approach.

**main.js**

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (data) => {
  console.log("Received:", data);
});

worker.postMessage({
  task: "calculate",
  value: 100,
});
```

**worker.js**

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", (message) => {
  const result = message.value * 2;

  parentPort.postMessage(result);
});
```

### **Method 2: SharedArrayBuffer**

Multiple workers can access shared memory through `SharedArrayBuffer`.

```javascript
const sharedBuffer = new SharedArrayBuffer(4);

const sharedArray = new Int32Array(sharedBuffer);

Atomics.store(sharedArray, 0, 100);

console.log(Atomics.load(sharedArray, 0));
```

A shared buffer can be passed to workers:

```javascript
worker.postMessage({
  sharedBuffer,
});
```

Worker:

```javascript
const { parentPort } = require("worker_threads");

parentPort.on("message", ({ sharedBuffer }) => {
  const sharedArray = new Int32Array(sharedBuffer);

  Atomics.add(sharedArray, 0, 10);

  parentPort.postMessage(Atomics.load(sharedArray, 0));
});
```

**Why use Atomics?**

When multiple workers access shared memory, simultaneous reads and writes can create race conditions.

Atomics provides synchronization operations for shared memory.

### **Method 3: MessageChannel**

A `MessageChannel` provides two communication ports.

```javascript
const { MessageChannel } = require("worker_threads");

const { port1, port2 } = new MessageChannel();

port1.on("message", (message) => {
  console.log("Received:", message);
});

port2.postMessage("Hello from another port");
```

Ports can also be transferred to workers, enabling direct communication between them.

### **Comparison**

| Method              | Use case                                     |
| ------------------- | -------------------------------------------- |
| `postMessage()`     | Passing messages and data                    |
| `SharedArrayBuffer` | Shared memory                                |
| `Atomics`           | Synchronizing shared-memory access           |
| `MessageChannel`    | Direct communication between worker contexts |

# **6. Senior-Level Scenario: Build a Worker Pool**

Imagine a Node.js application receives 100 CPU-intensive jobs simultaneously.

Creating 100 workers for 100 jobs can create significant overhead.

Instead, create a fixed-size worker pool.

**Example: Four-worker pool**

**Incoming jobs**

100 requests

**Job Queue**

Waiting jobs

**Worker 1**

Processing

**Worker 2**

Processing

**Worker 3**

Processing

**Worker 4**

Processing

Four workers process jobs concurrently; remaining jobs wait in the queue.

### **Production worker pool considerations**

1. Limit the number of workers based on available CPU resources.
2. Queue incoming jobs when all workers are busy.
3. Handle worker crashes and restart workers when appropriate.
4. Implement job timeouts and cancellation.
5. Handle errors without crashing the entire application.
6. Track queue length and processing time.
7. Avoid transferring unnecessarily large amounts of data.
8. Shut down workers gracefully.

For production, you can use an existing worker-pool library such as Piscina rather than implementing all lifecycle and scheduling logic yourself.

### **Worker Threads vs Cluster vs Child Process**

| Feature       | Worker Threads                 | Cluster                          | Child Process              |
| ------------- | ------------------------------ | -------------------------------- | -------------------------- |
| Execution     | Separate threads               | Separate processes               | Separate processes         |
| Memory        | Can share memory explicitly    | Separate process memory          | Separate process memory    |
| Best for      | CPU-heavy JS                   | Scaling HTTP servers across CPUs | Isolated commands/services |
| Communication | Messages/shared memory         | IPC                              | IPC/stdin/stdout           |
| Overhead      | Generally lower than processes | Higher                           | Higher                     |

**Important senior interview distinction:**

- Use `Worker Threads` for CPU-intensive JavaScript.
- Use asynchronous I/O for database and network operations.
- Use `Cluster` or multiple application instances when you want to scale HTTP handling across CPU cores.
- Use job queues when tasks should run independently of the HTTP request lifecycle.

## **Final revision: Important interview questions**

| Topic                      | Key concept to remember                      |
| -------------------------- | -------------------------------------------- |
| JavaScript single-threaded | One main JS execution thread                 |
| Event loop                 | Coordinates asynchronous callbacks           |
| libuv                      | Native I/O and thread-pool coordination      |
| Thread pool                | Selected filesystem, DNS and crypto work     |
| Worker Threads             | Parallel JavaScript execution                |
| V8 isolate                 | Independent JavaScript execution environment |
| SharedArrayBuffer          | Shared memory between threads                |
| Atomics                    | Safe synchronization operations              |
| MessageChannel             | Communication through ports                  |
| Worker Pool                | Reuse workers and limit concurrency          |

**One important senior-level statement:** Node.js is single-threaded for normal JavaScript execution, not single-threaded in its entire runtime architecture. Its runtime uses native threads and operating-system asynchronous facilities, and Worker Threads allow application JavaScript itself to execute in parallel.
