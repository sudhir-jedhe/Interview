# **Frontend Developer Workflow (2026) — Senior React Developer Practical Guide**

Your workflow covers the complete frontend development lifecycle. It is a good foundation.

For a senior frontend developer, however, knowing the steps is not enough. You should understand:

- What activities happen at each stage?
- What decisions should a senior developer make?
- Which tools should be used and why?
- How do you prevent defects from reaching production?
- How do you measure whether the application is successful?
- How do you integrate AI into development without trusting generated code blindly?

Let's take a real-world example throughout this guide.

**Project:** Build a financial dashboard using React, TypeScript and Next.js.

Requirements:

- User authentication.
- Account overview.
- Transaction history.
- Search, filtering and pagination.
- Real-time balance updates.
- Responsive UI.
- Role-based access.
- Production monitoring.

## **1. Requirements and planning**

Phase 1

Before writing code, understand what needs to be built.

### **Step 1: Understand business requirements**

Suppose the product owner says:

"Build a dashboard where customers can view their financial transactions."

A junior developer might immediately start creating components.

A senior developer asks:

1. Who will use this dashboard?
2. What information can each user access?
3. How many transactions can an account have?
4. Does transaction data update in real time?
5. What happens when the API is unavailable?
6. What are the security requirements?
7. What are the performance expectations?

### **Step 2: Convert requirements into user stories**

Example:

| User story            | Acceptance criteria                 |
| --------------------- | ----------------------------------- |
| View balance          | Display current account balance     |
| View transactions     | Display transaction history         |
| Search transactions   | Search by description               |
| Filter transactions   | Filter by date and status           |
| Paginate transactions | Load additional records             |
| View account          | Only authorized users can access it |

### **Step 3: Define non-functional requirements**

These are especially important at senior level.

| Area            | Example requirement                           |
| --------------- | --------------------------------------------- |
| Performance     | Fast initial page load                        |
| Accessibility   | Keyboard navigation and screen reader support |
| Security        | Server-side authorization                     |
| Reliability     | Handle API failures                           |
| Scalability     | Support large transaction datasets            |
| Maintainability | Reusable components and modular architecture  |

### **Deliverables**

- Requirement document.
- User stories.
- Acceptance criteria.
- Technical risks.
- Development estimates.
- Product roadmap.

**Senior interview point:** Functional requirements explain what the application does. Non-functional requirements explain how well and under what constraints it must operate.

## **2. Design and prototyping**

Phase 2

The objective is to convert business requirements into a usable interface.

[Dashboard Wireframe design by Soju UX on Dribbble](https://images.openai.com/static-rsc-4/EsMWFZtim87GLJSCsb7Ea6T7lOAnFrT06qkIepLIbeApCKykqoKGklmW9BYL3_-0EpRO2os4fM_MG9eWywLQortItuD_niqOtTuIO4SkdZ7Ux_Q0MoUPQ6jSxRN2tJ-mUCrHgbSSZ--6oioidlKh2A1-UyMXF61KjrCW7AAJQSo?purpose=inline)

**Wireframe**

Structure and layout

[Fiscaly – AI-Powered Financial Dashboard by Akhmad Maariz for dpopstudio on Dribbble](https://images.openai.com/static-rsc-4/omHv0SFzyVjgsxQtEv7IjJk_fyhX0lEViKgQvAEWhmdvD9v_c1HLojzAGZZSKN-X_uL4z1_1h1_kTjo0rXCEFjoEWTit3IBl32Rc5mkKDZwDz3SPuqpxsgivPJtLpHkPH3FOIg6PIiCKeN5N7Yc8ZJnkB3in4Crol4iJGLH_9_I?purpose=inline)

**High-fidelity UI**

Colors, typography and components

[Invoice Dashboard for Business Finance Manager InvoPilot Ui Kit by GenDesign Studio on Dribbble](https://images.openai.com/static-rsc-4/BlV5Cn0rBdJUeGC3FeGzuy3HvVIt1JD7Vd5m0cvFULeisGOP7K_l2EAozdPvUXZW46yskK9RyWVHd0WFKnM0zmU7Vi_ueS4r2ZrSaVDvADgjhA94qJSh48x3Gb54y3T6SuNVtALy-wIBsI3uj_Au9mNibUAFZy5zEywfhEDtfoU?purpose=inline)

**Prototype**

User interactions and navigation

[デザインシステム導入までのプロセス - NCDC株式会社](https://images.openai.com/static-rsc-4/NQ3_R2rrrmTpxT9F3-0y_9eleH8cS_Y0_ku5zsFNDu-Ju7qPeG0KArSV-J1emgG7mqoAf-AO2cdUp4ZJJH4tH4U4w9ji5-cLOV8mUiwCxkw2_qGAGw0830zizCidqAqgo_9OTy_mTFhHPTudy079lGOpVHnyRR4K-tKbZKdKRYw?purpose=inline)

**Design system**

Reusable UI standards

### **What should a senior developer review?**

- Desktop, tablet and mobile breakpoints.
- Component variants and reusable patterns.
- Loading, empty, error and success states.
- Keyboard navigation.
- Color contrast.
- Focus states.
- Responsive tables.
- Form validation behavior.

### **Example component inventory**

```plaintext
FinancialDashboard
├── AppHeader
├── Sidebar
├── AccountSummary
│   ├── BalanceCard
│   └── AccountSelector
├── TransactionSection
│   ├── TransactionSearch
│   ├── TransactionFilters
│   ├── TransactionTable
│   └── Pagination
└── NotificationPanel
```

**Important:** A design system should define more than colors and buttons. It should include tokens, spacing, typography, component behavior, accessibility rules and usage guidelines.

## **3. Project setup and architecture**

Phase 3

This is where senior developers make decisions that affect the maintainability of the entire application.

### **Recommended technology stack**

| Concern           | Technology               |
| ----------------- | ------------------------ |
| Framework         | Next.js                  |
| Language          | TypeScript               |
| UI                | React + Tailwind CSS     |
| Server state      | TanStack Query           |
| Client state      | Zustand or Redux Toolkit |
| Forms             | React Hook Form          |
| Validation        | Zod                      |
| Unit testing      | Vitest                   |
| Component testing | React Testing Library    |
| E2E               | Playwright               |
| Documentation     | Storybook                |
| Monitoring        | Sentry                   |

These are examples, not mandatory choices. For example, Next.js is useful when server rendering and server-side capabilities matter; a Vite SPA may be simpler for a purely client-rendered application.

### **Recommended folder structure**

```plaintext
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   └── loading.tsx
│   └── api/
│
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   └── dashboard/
│
├── components/
│   ├── ui/
│   └── layout/
│
├── lib/
│   ├── api-client.ts
│   └── query-client.ts
│
├── stores/
├── hooks/
├── utils/
└── types/
```

### **Why feature-based architecture?**

Suppose transaction functionality changes.

With feature-based architecture, developers can find most related files under:

```plaintext
features/transactions/
```

It reduces unrelated dependencies and makes ownership clearer.

### **Configure quality tools**

ESLint: detect code-quality issues.

Prettier: standardize formatting.

Husky: execute Git hooks.

Commitlint: validate commit messages.

TypeScript: catch type errors.

Example scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

### **CI pipeline**

```plaintext
Developer creates Pull Request
           |
           v
       Install dependencies
           |
           v
       ESLint
           |
           v
       TypeScript check
           |
           v
       Unit tests
           |
           v
       Production build
           |
           v
       E2E / integration tests
           |
           v
       Review and approval
           |
           v
       Merge
```

For production, add dependency auditing, secret scanning and security checks appropriate to the project.

## **4. Development**

Phase 4

Now implement the application using component-driven development.

### **Step 1: Build reusable components**

Example:

```typescript
type BalanceCardProps = {
  title: string;
  amount: number;
  currency: string;
};

export function BalanceCard({
  title,
  amount,
  currency
}: BalanceCardProps) {
  return (
    <section className="rounded-lg border p-4">
      <h2>{title}</h2>

      <p className="text-2xl font-bold">
        {new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency
        }).format(amount)}
      </p>
    </section>
  );
}
```

Usage:

```typescript
<BalanceCard
  title="Available Balance"
  amount={125000}
  currency="INR"
/>
```

A reusable component should have:

- Clear responsibility.
- Well-defined props.
- Sensible defaults.
- Accessible markup.
- Predictable behavior.
- Minimal coupling with business logic.

### **Step 2: Implement state management**

Choose state management based on the type of state.

| State                       | Recommended approach     |
| --------------------------- | ------------------------ |
| Modal open/close            | useState                 |
| Search input                | useState                 |
| Theme                       | Context or Zustand       |
| Transactions from API       | TanStack Query           |
| Complex shared client state | Redux Toolkit or Zustand |
| URL filters                 | URL search parameters    |
| Form values                 | React Hook Form          |

Avoid putting every state variable into Redux or Context.

### **Step 3: Separate API and UI logic**

A good separation:

```plaintext
Component
   |
   v
Custom Hook
   |
   v
API Service
   |
   v
Backend
```

Example:

```typescript
// services/transactionService.ts

export async function getTransactions(signal?: AbortSignal) {
  const response = await fetch("/api/transactions", { signal });

  if (!response.ok) {
    throw new Error("Unable to fetch transactions");
  }

  return response.json();
}
```

```typescript
// hooks/useTransactions.ts

import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../services/transactionService";

export function useTransactions() {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: ({ signal }) => getTransactions(signal),
    staleTime: 30_000,
  });
}
```

```typescript
// components/TransactionList.tsx

function TransactionList() {
  const {
    data,
    isPending,
    isError
  } = useTransactions();

  if (isPending) return <p>Loading...</p>;

  if (isError) {
    return <p>Something went wrong.</p>;
  }

  return (
    <ul>
      {data.map(transaction => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Step 4: Handle edge cases**

Senior developers should consider:

- API returns an empty array.
- API returns null unexpectedly.
- Request times out.
- User navigates before a request finishes.
- Two requests complete out of order.
- Session expires.
- Duplicate submissions occur.
- Server returns 429 or 500.
- WebSocket disconnects.
- User doesn't have permission.

Don't treat API integration as simply calling `fetch()` and displaying the result.

## **5. Testing**

Phase 5

Testing should verify business behavior, not just whether components render.

**Unit testing**

Smallest scope

Test an isolated function or utility.

```typescript
function add(a: number, b: number) {
  return a + b;
}
```

Test normal inputs, boundaries and invalid inputs.

**Component testing**

UI behavior

Test user interactions, accessibility and displayed states using React Testing Library.

**Integration testing**

Combined behavior

Test interactions between components, API services, state and routing.

**End-to-end testing**

Full user journey

Test complete workflows in a real browser using Playwright or Cypress.

### **Example: Component test**

```typescript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </>
  );
}

describe("Counter", () => {
  it("increments the count", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(
      screen.getByRole("button", {
        name: "Increment"
      })
    );

    expect(
      screen.getByText("Count: 1")
    ).toBeInTheDocument();
  });
});
```

### **Example: Playwright E2E test**

```typescript
import { test, expect } from "@playwright/test";

test("user can search transactions", async ({ page }) => {
  await page.goto("/dashboard");

  await page
    .getByRole("textbox", {
      name: "Search transactions",
    })
    .fill("Electricity");

  await expect(page.getByText("Electricity Bill")).toBeVisible();
});
```

### **What should you test in a financial dashboard?**

| Test case            | Expected result                 |
| -------------------- | ------------------------------- |
| API success          | Transactions displayed          |
| API failure          | Error state displayed           |
| Empty response       | Empty state displayed           |
| Search               | Matching results                |
| Pagination           | Correct next page               |
| Expired session      | Appropriate authentication flow |
| Unauthorized account | Access denied                   |
| Duplicate submission | Duplicate action prevented      |
| Slow network         | Loading feedback                |
| Keyboard navigation  | Controls accessible             |

**Senior-level testing strategy:** Prioritize critical business journeys and high-risk edge cases. A large number of shallow tests is not necessarily better than a smaller suite of meaningful tests.

## **6. Code quality and code review**

Phase 6

A feature working locally does not automatically mean it is production-ready.

### **Pull request checklist**

Before approving a PR, check:

**Code review checklist**

0 of 10 completed

0%

Requirements and acceptance criteria are satisfied

Components have clear responsibilities

TypeScript types are correct

No unnecessary useEffect or duplicated state

API errors and loading states are handled

Accessibility requirements are met

No sensitive information is exposed

Tests cover important scenarios

No obvious performance regression

No unrelated changes or dead code

### **What should a reviewer ask?**

1. Does this implementation solve the actual requirement?
2. Could this introduce a regression?
3. Are there race conditions?
4. Are API calls duplicated unnecessarily?
5. Is state stored in the right place?
6. Are permissions enforced on the server?
7. Can another developer maintain this code?
8. Are the tests meaningful?

### **Example: Bad vs good code**

Bad:

```typescript
function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/transactions")
      .then((res) => res.json())
      .then(setData);
  }, []);

  // Additional fetching, error handling,
  // caching and synchronization added manually.
}
```

For server data that needs caching, retries, invalidation and synchronization, a query library is often a better abstraction.

Good:

```typescript
function Dashboard() {
  const {
    data,
    isPending,
    isError
  } = useTransactions();

  if (isPending) return <Loading />;

  if (isError) return <ErrorMessage />;

  return <TransactionTable data={data} />;
}
```

The objective is not to minimize lines of code. It is to make responsibilities clear and behavior predictable.

## **7. Build and performance optimization**

Phase 7

Now prepare the application for production.

### **Step 1: Generate a production build**

```bash
npm run build
```

Check:

- Build errors.
- Type errors.
- Missing dependencies.
- Environment variables.
- Bundle size.
- Server and client boundaries.
- Route generation.
- Static asset paths.

### **Step 2: Code splitting**

Avoid loading every feature when the user opens the initial page.

```typescript
import dynamic from "next/dynamic";

const TransactionChart = dynamic(
  () => import("./TransactionChart"),
  {
    loading: () => <p>Loading chart...</p>
  }
);
```

The chart can be loaded separately from the initial application code.

### **Step 3: Optimize large lists**

For 50,000 transactions, rendering all rows simultaneously is inefficient.

Use list virtualization.

```typescript
// Conceptual example using a virtualization library.
const virtualizer = useVirtualizer({
  count: transactions.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
});
```

Only the visible rows and a small overscan region need to be rendered.

### **Step 4: Optimize images**

- Use responsive image sizes.
- Prefer modern formats when supported.
- Avoid unnecessarily large images.
- Lazy-load offscreen images.
- Provide image dimensions to reduce layout shifts.

### **Step 5: Measure Core Web Vitals**

**LCP**

# **2.5s**

Good: or less

Largest Contentful Paint

**INP**

# **200ms**

Good: or less

Interaction to Next Paint

**CLS**

# **0.1**

Good: or less

Cumulative Layout Shift

These are Google's recommended good thresholds, assessed at the 75th percentile of page visits.

Useful tools:

- Lighthouse — performance and accessibility audits.
- Chrome DevTools — performance profiling.
- Web Vitals — real-user performance measurement.
- Bundle Analyzer — identify large dependencies.

**Senior-level point:** Don't add memoization, lazy loading or caching everywhere. First measure the bottleneck, identify its cause, optimize, and measure again.

## **8. Deployment**

Phase 8

Deployment means delivering a reliable, secure production application.

### **Deployment pipeline**

```plaintext
GitHub
  |
  v
Pull Request
  |
  v
CI validation
  |
  v
Merge to main
  |
  v
Build application
  |
  v
Deploy to staging
  |
  v
Smoke tests
  |
  v
Production approval
  |
  v
Production deployment
```

### **Environment management**

Typical environments:

| Environment | Purpose                           |
| ----------- | --------------------------------- |
| Development | Local developer testing           |
| QA          | Functional and regression testing |
| Staging     | Production-like validation        |
| Production  | Actual users                      |

Example environment variables:

```env
NEXT_PUBLIC_APP_NAME=FinanceDashboard
NEXT_PUBLIC_API_BASE_URL=https://api.example.com

# Server-only secret
DATABASE_URL=...
```

Never expose server secrets using `NEXT_PUBLIC_` variables.

### **Deployment checklist**

- Environment variables configured.
- HTTPS enabled.
- Correct domain configured.
- Security headers configured.
- API access controlled.
- Database migrations validated.
- CDN caching configured appropriately.
- Rollback strategy available.
- Monitoring enabled.

For financial applications, avoid publicly caching personalized responses. Ensure private API data is not accidentally shared across users through CDN or application caches.

## **9. Monitoring and analytics**

Phase 9

Deployment is not the end of development.

You need to understand what happens when real users interact with the application.

### **Four important monitoring areas**

**Error monitoring**

JavaScript exceptions, failed requests, stack traces.

**Performance monitoring**

LCP, INP, CLS, API latency and slow routes.

**User analytics**

Feature adoption, navigation and user journeys.

**Business KPIs**

Task completion, conversion and service reliability.

### **Example: Error monitoring with Sentry**

```typescript
import * as Sentry from "@sentry/nextjs";

try {
  await saveTransaction(transaction);
} catch (error) {
  Sentry.captureException(error);

  setError("Unable to save transaction");
}
```

Avoid sending passwords, access tokens, financial secrets or unnecessary personal information in monitoring events.

### **Example: Real User Monitoring**

You can collect Web Vitals:

```typescript
import { onCLS, onINP, onLCP } from "web-vitals";

function sendMetric(metric) {
  // Send permitted metric data to your
  // monitoring endpoint.
  console.log(metric.name, metric.value);
}

onCLS(sendMetric);
onINP(sendMetric);
onLCP(sendMetric);
```

### **Senior-level monitoring questions**

- How do you detect a sudden increase in API failures?
- How do you correlate frontend errors with backend requests?
- How do you detect performance degradation after deployment?
- How do you measure whether a feature is actually used?
- How do you protect user information in telemetry?

## **10. Iterate and improve**

Phase 10

Now use production feedback to improve the application.

Example:

You discover through monitoring that users frequently struggle with transaction search.

Your improvement cycle:

```plaintext
Collect feedback
      |
      v
Identify problem
      |
      v
Analyze user behavior
      |
      v
Prioritize improvement
      |
      v
Implement solution
      |
      v
Test and validate
      |
      v
Deploy
      |
      v
Measure results
      |
      └──── Repeat
```

### **Example improvements**

| Feedback                         | Possible improvement                                          |
| -------------------------------- | ------------------------------------------------------------- |
| Search feels slow                | Improve indexing or move filtering server-side                |
| Dashboard loads slowly           | Optimize data fetching and code splitting                     |
| Users cannot find filters        | Improve UI hierarchy                                          |
| Mobile table is difficult to use | Responsive card/table layout                                  |
| API errors are frequent          | Investigate backend reliability                               |
| Users submit forms twice         | Prevent duplicate submissions and use server-side idempotency |

Use feature flags for controlled releases when appropriate.

For example:

```typescript
if (featureFlags.newTransactionSearch) {
  return <NewTransactionSearch />;
}

return <LegacyTransactionSearch />;
```

A feature flag should be evaluated consistently and must not replace authorization or security checks.

## **11. AI-assisted frontend development in 2026**

AI tools can improve development speed, but senior developers remain responsible for architecture, correctness, security and validation.

Tools you mentioned:

- GitHub Copilot.
- ChatGPT.
- Cursor.
- Claude.

### **Practical AI development workflow**

1. **Understand requirements**

   Ask AI to identify functional requirements, edge cases and missing acceptance criteria.

2. **Plan architecture**

   Ask it to propose component boundaries, state ownership, API contracts and folder structure.

3. **Generate implementation**

   Generate one feature at a time, following your project's conventions.

4. **Review generated code**

   Check React behavior, TypeScript types, security, performance and maintainability.

5. **Generate tests**

   Ask for unit, integration and E2E tests, including failure scenarios.

6. **Validate**

   Run lint, typecheck, tests and production build independently.

7. **Document**

   Update technical documentation and explain important architectural decisions.

### **Example prompt for AI code review**

```plaintext
Act as a Senior React and TypeScript Engineer.

Review the supplied implementation.

Check:

1. React rendering and state management.
2. Unnecessary re-renders.
3. Memory leaks and stale closures.
4. API error handling and race conditions.
5. TypeScript correctness.
6. Accessibility.
7. Security vulnerabilities.
8. Performance bottlenecks.
9. Test coverage.
10. Maintainability.

For each issue:
- Explain the problem.
- Explain its impact.
- Show the corrected implementation.
- Identify possible regressions.
- Suggest appropriate tests.

Do not rewrite unrelated code.
Do not assume the implementation is correct.
```

**My recommendation:** Give AI a clear project context, coding standards and acceptance criteria. Ask it to review its own changes, but independently run the tests and inspect the actual implementation. Never treat generated code or generated tests as proof of correctness.

## **12. How a senior developer organizes the complete workflow**

Here is an example of how responsibilities can be distributed across a typical development sprint.

| Activity     | Senior developer responsibility          |
| ------------ | ---------------------------------------- |
| Planning     | Technical estimation and risk analysis   |
| Design       | Review UX and technical feasibility      |
| Architecture | Define component and state boundaries    |
| Development  | Implement complex features               |
| Testing      | Define test strategy and edge cases      |
| Code review  | Review correctness and maintainability   |
| Performance  | Profile and optimize bottlenecks         |
| Deployment   | Validate release readiness               |
| Monitoring   | Investigate production issues            |
| Improvement  | Drive technical and product improvements |

### **Final workflow cheat sheet**

## **Frontend development lifecycle**

1. **Plan** — Requirements, scope, user stories.
2. **Design** — Wireframes, prototypes, design system.
3. **Architect** — Stack, folder structure, CI/CD.
4. **Develop** — Components, state, APIs, accessibility.
5. **Test** — Unit, integration, component, E2E.
6. **Review** — Code quality, security, maintainability.
7. **Optimize** — Performance, bundles, Web Vitals.
8. **Deploy** — Environments, security, release.
9. **Monitor** — Errors, performance, analytics.
10. **Improve** — Feedback, prioritization, iteration.

## **13. Senior React Developer interview questions**

Use these to evaluate whether you understand the workflow beyond individual tools.

1. How do you decide between Next.js and Vite for a new project?
2. How do you structure a large React application with multiple business domains?
3. How do you decide between Context, Redux Toolkit and Zustand?
4. How do you prevent duplicated API requests?
5. How do you manage authentication and authorization?
6. How do you design a reusable component library?
7. How do you handle a 50,000-row transaction table?
8. How do you design a reliable CI/CD pipeline?
9. How do you prevent a faulty deployment from affecting all users?
10. How do you investigate a production-only React issue?
11. How do you measure real-world frontend performance?
12. How do you review AI-generated code?
13. How do you handle breaking changes in a shared component library?
14. How do you introduce feature flags safely?
15. How do you balance delivery speed with technical debt?

## **14. Test yourself: Build a project workflow**

Let's apply the workflow to a realistic project.

Practical exercise

**Project: Financial Dashboard**

# **1 / 7**

**Requirements and acceptance criteria**

Define user stories, permissions and non-functional requirements.

Your task

What functional and non-functional requirements would you define before development?

PreviousNext stage

Project: Financial Dashboard
2 / 7
Architecture and project setup

Define folder structure, technology choices and CI pipeline.

Your task

Which technologies and architecture would you select, and why?

3 / 7
Authentication

Implement secure session handling and protected routes.

Your task

How would you manage authentication, sessions and protected APIs?
PreviousNext stage

Project: Financial Dashboard
4 / 7
Dashboard and transactions

Build reusable components, API integration and pagination.

Your task

How would you divide the UI into components, hooks and services?

Project: Financial Dashboard
5 / 7
Testing

Cover API failures, permissions and critical user journeys.

Your task

What test cases would you prioritize?

Project: Financial Dashboard
6 / 7
Performance

Optimize large lists, bundle size and Web Vitals.

Your task

How would you optimize 50,000 transactions?
PreviousNext stage

Project: Financial Dashboard
7 / 7
Deployment and monitoring

Configure environments, release and production alerts.

Your task

How would you release safely and detect production regressions?
PreviousRestart

**The biggest difference between a mid-level and senior frontend developer:** A mid-level developer primarily focuses on implementing the feature correctly. A senior developer also considers architecture, scalability, security, failure handling, team productivity, deployment risks and how the feature behaves in production.

That is the mindset behind a complete frontend development workflow.

![alt text](../../Assets/images/Frontend%20Developer%20Workflow.jpeg)

# **15 Senior React Developer Interview Questions — Answers with Real-World Scenarios**

These questions test more than React knowledge. They evaluate your ability to make architectural decisions, handle production failures, improve performance, and lead frontend development.

I'll use one common example throughout: a **financial dashboard with authentication, accounts, 50,000 transactions, real-time updates and multiple business modules.**

# **1. How do you decide between Next.js and Vite for a new project?**

**Interview answer:**

I choose based on application requirements rather than personal preference.

Next.js is my choice when I need server-side rendering, static generation, server components, file-based routing, server-side data access or integrated backend capabilities.

Vite is my choice when I need a lightweight React SPA, client-side rendering and more control over the backend architecture.

### **Comparison**

| Criteria            | Next.js                        | Vite + React                             |
| ------------------- | ------------------------------ | ---------------------------------------- |
| Rendering           | SSR, SSG, streaming, CSR       | Primarily CSR by default                 |
| Routing             | Built-in App Router            | Choose React Router or another router    |
| Server Components   | Supported                      | Not built into a standard Vite React SPA |
| Backend integration | Route handlers, Server Actions | Separate backend typically               |
| SEO                 | Strong rendering options       | Requires additional rendering strategy   |
| Build tooling       | Next.js integrated toolchain   | Vite development/build toolchain         |
| Best fit            | Full-stack web applications    | SPAs and client-heavy applications       |

### **Scenario**

Suppose I'm building:

- Public product pages.
- SEO-friendly landing pages.
- Authenticated customer dashboard.
- Transaction management.

I would consider Next.js because public pages benefit from server rendering, while the authenticated dashboard can use Client Components where interactive behavior is required.

For an internal banking dashboard with no SEO requirement and an existing backend, Vite may be simpler.

### **Senior-level decision criteria**

1. SEO requirements.
2. Initial loading and rendering requirements.
3. Backend architecture.
4. Deployment environment.
5. Team experience.
6. Caching requirements.
7. Operational complexity.

**Important:** Next.js is not automatically faster than Vite. Performance depends on architecture, rendering strategy, network requests and implementation quality.

# **2. How do you structure a large React application with multiple business domains?**

**Interview answer:**

I prefer a feature-based or domain-based architecture.

Instead of organizing everything by technical type, I organize code around business capabilities.

### **Example folder structure**

```plaintext
src/
│
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
│
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   │
│   └── payments/
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
│
├── infrastructure/
│   ├── api/
│   ├── monitoring/
│   └── configuration/
│
└── tests/
```

### **Architecture diagram**

**Application Shell**

Routing · Layout · Providers · Authentication boundaries

**Accounts**

Components · Hooks · Services · Types

**Transactions**

Components · Hooks · Services · Types

**Payments**

Components · Hooks · Services · Types

**Reports**

Components · Hooks · Services · Types

**Shared infrastructure**

API client · Design system · Logging · Utilities

### **Important architectural rules**

- Features should own their business logic.
- Shared components should not contain feature-specific business rules.
- Avoid circular imports between domains.
- Define clear public exports for each feature.
- Keep API communication separate from presentation.
- Use dependency direction consistently.

Example:

```plaintext
transactions
    |
    v
shared API client

accounts
    |
    v
shared API client
```

Avoid:

```plaintext
transactions <----> accounts
```

If two domains need to communicate, consider a well-defined shared contract or application-level orchestration instead of importing each other's internal files.

### **Senior-level consideration**

I would not introduce micro-frontends just because the application has many modules.

I would consider them when teams need independent ownership, deployments, release cycles or technology boundaries that justify the added operational complexity.

# **3. How do you decide between Context, Redux Toolkit and Zustand?**

**Interview answer:**

I decide based on state ownership, complexity, update frequency and subscription requirements.

| Requirement                     | Preferred solution |
| ------------------------------- | ------------------ |
| Theme and locale                | Context            |
| Simple local state              | useState           |
| Complex shared client state     | Redux Toolkit      |
| Lightweight shared state        | Zustand            |
| API caching and synchronization | TanStack Query     |
| Form state                      | React Hook Form    |
| Shareable filters               | URL parameters     |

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

Good for relatively stable shared values.

### **Redux Toolkit example**

```typescript
import { createSlice, configureStore } from "@reduxjs/toolkit";

const accountSlice = createSlice({
  name: "account",
  initialState: {
    selectedAccountId: null,
  },
  reducers: {
    selectAccount(state, action) {
      state.selectedAccountId = action.payload;
    },
  },
});

export const store = configureStore({
  reducer: {
    account: accountSlice.reducer,
  },
});
```

Useful when the application needs structured actions, middleware, predictable updates and debugging.

### **Zustand example**

```typescript
import { create } from "zustand";

const useAccountStore = create((set) => ({
  selectedAccountId: null,

  selectAccount: (id) => set({ selectedAccountId: id }),
}));
```

Useful for lightweight shared state with selector-based subscriptions.

### **Senior-level decision**

For the financial dashboard, I might use:

```plaintext
TanStack Query
   |
   └── API data and caching

Redux Toolkit
   |
   └── Complex shared client workflows

Context
   |
   └── Theme and locale

React Hook Form
   |
   └── Form state

URL
   |
   └── Search and filter parameters
```

**Important:** I would not store the same server data in both Redux and TanStack Query unless there is a clear reason and synchronization strategy.

# **4. How do you prevent duplicated API requests?**

**Interview answer:**

I prevent duplicate requests at multiple levels: component architecture, request deduplication, caching, cancellation and backend idempotency.

### **Level 1: TanStack Query**

```typescript
function useUser(userId: string) {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: ({ signal }) => fetchUser(userId, signal),
    staleTime: 30_000,
  });
}
```

If multiple components subscribe to the same query using the same QueryClient and equivalent query key, they can share the cached data and an in-flight request.

### **Level 2: Correct query keys**

Bad:

```typescript
queryKey: ["user"];
```

Better:

```typescript
queryKey: ["user", userId];
```

Include every variable that changes the response.

### **Level 3: AbortController**

For manual fetching:

```typescript
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const result = await response.json();

      setUsers(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error);
      }
    }
  }

  loadData();

  return () => controller.abort();
}, []);
```

### **Level 4: Backend protection**

For operations such as payment submission:

- Use idempotency keys.
- Validate duplicate requests on the server.
- Enforce unique constraints where appropriate.
- Do not assume frontend request deduplication guarantees exactly-once execution.

### **Important edge case**

Two requests can be legitimate if their parameters differ.

For example:

```plaintext
GET /transactions?page=1
GET /transactions?page=2
```

Do not deduplicate requests just because they share the same endpoint.

# **5. How do you manage authentication and authorization?**

**Interview answer:**

I separate authentication from authorization.

- Authentication answers: Who are you?
- Authorization answers: What are you allowed to access?

### **Recommended architecture**

**User logs in**

**Authentication backend**

Validates credentials and creates session

**Secure session cookie**

HttpOnly · Secure · Appropriate SameSite policy

**Protected API request**

**Server authorization**

Role · Resource ownership · Permissions

**Authorized response**

### **Frontend protected route**

```typescript
function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

This controls navigation and user experience, but is not a security boundary.

### **Backend authorization**

```javascript
async function getAccount(req, res) {
  const account = await db.account.findFirst({
    where: {
      id: req.params.accountId,
      ownerId: req.user.id,
    },
  });

  if (!account) {
    return res.sendStatus(404);
  }

  return res.json(account);
}
```

The backend checks resource ownership rather than trusting the frontend.

### **Senior-level security considerations**

- HttpOnly cookies help reduce token theft through JavaScript access.
- Secure cookies require HTTPS.
- SameSite settings help with CSRF defense but must fit the application's architecture.
- Use CSRF protection where needed.
- Rotate sessions appropriately.
- Enforce authorization on every protected server operation.
- Clear user-specific query caches on logout or identity changes.
- Never trust role information supplied by the browser.

# **6. How do you design a reusable component library?**

**Interview answer:**

I design a component library around consistency, reusability, accessibility and backward compatibility.

I separate components into three levels:

1. Design primitives: colors, spacing, typography and tokens.
2. UI components: buttons, inputs, modals, tables and dropdowns.
3. Composed patterns: search forms, filter panels and data-table toolbars.

### **Example architecture**

```plaintext
design-system/
├── tokens/
│   ├── colors.ts
│   ├── spacing.ts
│   └── typography.ts
│
├── components/
│   ├── Button/
│   ├── Input/
│   ├── Modal/
│   ├── Select/
│   ├── DataTable/
│   └── Tooltip/
│
├── hooks/
├── utils/
├── themes/
└── index.ts
```

### **Example reusable Button**

```typescript
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

Usage:

```typescript
<Button variant="primary" size="md">
  Save transaction
</Button>
```

### **What makes a component production-ready?**

| Area          | Consideration                      |
| ------------- | ---------------------------------- |
| API design    | Simple, predictable props          |
| Accessibility | Keyboard and screen-reader support |
| Styling       | Tokens and consistent variants     |
| Composition   | Supports custom content            |
| Testing       | Behavior and edge cases            |
| Documentation | Examples and usage guidelines      |
| Versioning    | Controlled releases                |
| Compatibility | Avoid unnecessary breaking changes |

### **How do I document it?**

I use Storybook to document:

- Default appearance.
- Variants.
- Disabled state.
- Loading state.
- Error state.
- Keyboard behavior.
- Responsive behavior.

[Browse Stories | Storybook docs](https://images.openai.com/static-rsc-4/VtRyi32Xs4Zdzo1ZsyCP0AkFm0Vyos58DpbZ3X48vHQpNUAT3ys-nikyizVxWmcxzgmnEwO7qdVjBQtos3TDbsg-wgMEo-AOyxy3CAw1tKN-gZqMJFu6gmCWYAMeEtmQ0pv2oWXDRJWpc_kxGh8b7UHp2gQOYTYBtsXGrp1Ab1I?purpose=inline)

[storybook.js.org](https://storybook.js.org/docs/get-started/browse-stories?utm_source=chatgpt.com)

### **Senior-level considerations**

I avoid building an overly generic component that supports dozens of unrelated props.

For example, a Button should not become responsible for API requests, business permissions or navigation decisions.

The design system owns presentation and interaction patterns. Business features own business behavior.

# **7. How do you handle a 50,000-row transaction table?**

**Interview answer:**

I would not render 50,000 DOM rows at once.

I would combine server-side pagination, virtualization, efficient data structures, debounced search and real-time update batching.

### **Architecture**

**Backend database**

Indexed transaction queries

**Paginated API**

Cursor · Filters · Sorting

**TanStack Query**

Caching · Pagination · Background synchronization

**Virtualized table**

Only visible rows rendered

### **Step 1: Server-side pagination**

Prefer cursor-based pagination for large, frequently changing datasets.

```typescript
const query = useInfiniteQuery({
  queryKey: ["transactions", filters],

  initialPageParam: null as string | null,

  queryFn: ({ pageParam, signal }) =>
    fetchTransactions({
      cursor: pageParam,
      filters,
      signal,
    }),

  getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
});
```

Example API response:

```json
{
  "items": [
    {
      "id": "txn-101",
      "description": "Electricity bill",
      "amount": 2500
    }
  ],
  "nextCursor": "cursor-abc"
}
```

Why cursor pagination?

- Better behavior with frequently changing datasets.
- Avoids some problems caused by shifting offset positions.
- Supports scalable database query patterns.

### **Step 2: Virtualization**

Use a library such as TanStack Virtual.

```typescript
const virtualizer = useVirtualizer({
  count: transactions.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
  overscan: 5,
});
```

Instead of rendering all rows, it renders the visible range and a small overscan buffer.

### **Step 3: Search and filtering**

Debounce user input to avoid sending an API request for every keystroke.

```typescript
const [search, setSearch] = useState("");

const debouncedSearch = useDebouncedValue(search, 300);
```

Include the search value in the query key:

```typescript
queryKey: [
  "transactions",
  {
    search: debouncedSearch,
    status,
    dateRange,
  },
];
```

The backend should apply filtering and sorting for large datasets.

### **Step 4: Real-time WebSocket updates**

Suppose 100 updates arrive per second.

Do not independently trigger a full table update for every message.

Instead:

1. Buffer incoming events.
2. Batch updates.
3. Deduplicate using transaction IDs and event IDs.
4. Apply sequence/version checks.
5. Update the relevant cached records.
6. Reconcile with the server after reconnecting.

Example conceptual batching:

```typescript
const pendingUpdates = new Map();

function handleTransactionUpdate(event) {
  pendingUpdates.set(event.id, event);
}

function flushUpdates() {
  const updates = [...pendingUpdates.values()];

  pendingUpdates.clear();

  queryClient.setQueryData(["transactions"], (oldData) =>
    applyUpdates(oldData, updates),
  );
}
```

In production, schedule flushing with a controlled batching mechanism and handle paginated cache shapes explicitly.

### **Step 5: Additional optimizations**

- Database composite indexes.
- Server-side sorting.
- Stable row keys.
- Avoid unnecessary object creation.
- Normalize records when many views share them.
- Web Workers for expensive client-side calculations.
- Avoid loading unnecessary columns.
- Export large datasets on the backend.

**Senior-level trade-off:** Virtualization reduces DOM work, but it does not solve expensive filtering, sorting, network transfer or database queries. Optimize the entire data pipeline.

# **8. How do you design a reliable CI/CD pipeline?**

**Interview answer:**

I design CI/CD to detect defects before merging and automate repeatable deployments.

### **CI pipeline**

```plaintext
Pull Request
     |
     v
Install dependencies
     |
     v
Lint
     |
     v
TypeScript check
     |
     v
Unit tests
     |
     v
Integration tests
     |
     v
Production build
     |
     v
Security / dependency checks
     |
     v
E2E tests
     |
     v
Review and approval
```

### **Example GitHub Actions workflow**

```yaml
name: Frontend CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  validate:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - run: npm ci

      - run: npm run lint

      - run: npm run typecheck

      - run: npm run test -- --run

      - run: npm run build
```

This is a simplified starting point. Production workflows should pin action versions appropriately, protect secrets, and add the required integration and browser tests.

### **CD pipeline**

```plaintext
Merge to main
     |
     v
Build immutable artifact
     |
     v
Deploy staging
     |
     v
Smoke tests
     |
     v
Production approval
     |
     v
Production deployment
     |
     v
Health checks
```

### **Senior-level considerations**

**1. Reproducible builds**

Use lockfiles and `npm ci` so builds use consistent dependency versions.

**2. Environment separation**

Use separate configuration and secrets for development, staging and production.

**3. Build once, promote the artifact**

Avoid building different application artifacts for staging and production if you can promote the same validated artifact.

**4. Deployment approvals**

Protect production deployments with appropriate review and access controls.

**5. Security**

Include dependency scanning, secret scanning and artifact integrity checks.

**6. Observability**

Record deployment version, commit SHA and release metadata so production issues can be traced to a specific release.

# **9. How do you prevent a faulty deployment from affecting all users?**

**Interview answer:**

I use progressive delivery, automated health checks, feature flags and rollback strategies.

A deployment should not immediately expose every user to an unverified change.

### **Strategy 1: Canary deployment**

**New application version**

**5%**

Canary users

**95%**

Stable version

**Evaluate error rates, latency and business metrics**

**Increase traffic gradually if healthy**

Example rollout:

```plaintext
5% → 25% → 50% → 100%
```

The percentages are illustrative, not universal.

### **Strategy 2: Feature flags**

Deploy code without immediately enabling the feature.

```typescript
function TransactionPage() {
  const enabled = useFeatureFlag(
    "new-transaction-table"
  );

  return enabled
    ? <NewTransactionTable />
    : <LegacyTransactionTable />;
}
```

If problems appear, disable the feature without requiring another deployment.

### **Strategy 3: Automatic rollback**

Monitor:

- JavaScript error rate.
- API failure rate.
- Response latency.
- Core Web Vitals.
- Critical business operations.

If defined release thresholds are breached, stop rollout and trigger rollback or disable the feature.

### **Strategy 4: Database compatibility**

Frontend rollback is not enough if a deployment also changes API contracts or database schemas.

Use expand-and-contract migrations:

1. Add backward-compatible schema changes.
2. Deploy code that supports old and new formats.
3. Migrate data.
4. Remove old support only after dependent versions are retired.

**Senior-level answer:** I combine deployment rollback with feature rollback. They solve different problems. A feature flag cannot repair a broken deployment, and rolling back code cannot always reverse an incompatible database migration.

# **10. How do you investigate a production-only React issue?**

**Interview answer:**

I follow a structured debugging process rather than immediately changing code.

### **Step 1: Reproduce the issue**

Collect:

- Affected URL.
- Browser and browser version.
- User action sequence.
- User role and permissions.
- Release version.
- Network conditions.
- Frequency of occurrence.

### **Step 2: Inspect production telemetry**

Use tools such as:

- Sentry.
- Chrome DevTools.
- OpenTelemetry.
- Datadog.

### **Step 3: Inspect browser errors**

Look for:

- Unhandled promise rejections.
- Hydration errors.
- Failed API calls.
- Chunk loading failures.
- CORS issues.
- Browser-specific errors.
- Stale cached assets.

### **Step 4: Check release differences**

Compare:

```plaintext
Last successful release
         |
         v
Current production release
         |
         v
Changed components
         |
         v
Changed dependencies
         |
         v
Changed API contracts
```

### **Step 5: Reproduce using production-like conditions**

Test with:

- Production build.
- Similar browser.
- Slow network.
- Realistic API responses.
- Correct environment configuration.

Do not expose production secrets or real customer records in local debugging.

### **Step 6: Fix and validate**

1. Create a reproducible test.
2. Identify root cause.
3. Implement minimal fix.
4. Add regression test.
5. Validate staging.
6. Release safely.
7. Monitor after deployment.

### **Common production-only React issues**

| Issue                      | Possible cause                                |
| -------------------------- | --------------------------------------------- |
| Blank page                 | JavaScript exception or failed chunk          |
| Hydration mismatch         | Different server/client initial output        |
| Stale UI                   | Incorrect cache invalidation                  |
| Duplicate API calls        | Effect behavior or multiple subscriptions     |
| Slow rendering             | Large component tree or expensive computation |
| Login loop                 | Session/cookie configuration                  |
| Only Safari fails          | Browser API compatibility                     |
| Intermittent wrong results | Race condition or stale response              |

**Senior-level point:** Preserve source maps and release identifiers for production debugging, but control access to source maps if they expose proprietary source code.

# **11. How do you measure real-world frontend performance?**

**Interview answer:**

I measure performance using both laboratory testing and real-user monitoring.

- Lab testing helps reproduce and diagnose performance problems.
- Real User Monitoring (RUM) tells us how actual users experience the application.

### **Core Web Vitals**

| Metric | What it measures           | Good threshold |
| ------ | -------------------------- | -------------- |
| LCP    | Loading performance        | ≤ 2.5 seconds  |
| INP    | Interaction responsiveness | ≤ 200 ms       |
| CLS    | Visual stability           | ≤ 0.1          |

These are Google's recommended thresholds, measured at the 75th percentile of page visits.

### **Performance measurement architecture**

**Real users**

Browser interactions and page visits

**Frontend instrumentation**

Web Vitals · Errors · Navigation timing

**Monitoring platform**

Sentry · Datadog · Analytics

**Performance dashboard**

75th percentile · Trends · Regressions

### **Example: Measure Web Vitals**

```typescript
import { onCLS, onINP, onLCP } from "web-vitals";

function reportMetric(metric) {
  navigator.sendBeacon(
    "/api/analytics/web-vitals",
    JSON.stringify({
      name: metric.name,
      value: metric.value,
      id: metric.id,
      rating: metric.rating,
    }),
  );
}

onCLS(reportMetric);
onINP(reportMetric);
onLCP(reportMetric);
```

In production, also consider endpoint failure handling, sampling, consent and privacy requirements.

### **Other metrics I monitor**

| Metric                 | Why it matters           |
| ---------------------- | ------------------------ |
| JavaScript bundle size | Initial download cost    |
| API response time      | Backend responsiveness   |
| Long tasks             | Main-thread blocking     |
| Time to first byte     | Server/network response  |
| Memory usage           | Possible memory problems |
| Route transition time  | Navigation experience    |
| Error rate             | Application reliability  |

### **Scenario: Dashboard becomes slow**

Suppose users report that the transaction dashboard takes several seconds to become interactive.

My investigation:

1. Check LCP and INP.
2. Inspect JavaScript bundle size.
3. Check API latency.
4. Profile React rendering.
5. Inspect long tasks.
6. Check the number of DOM nodes.
7. Inspect expensive filtering and sorting.
8. Apply targeted optimizations.
9. Compare before-and-after RUM metrics.

**Senior-level point:** A Lighthouse score is useful, but it is not a substitute for production performance data. Measure performance by route, device, geography and relevant user segments.

# **12. How do you review AI-generated code?**

**Interview answer:**

I treat AI-generated code like a contribution from another developer. I never assume that generated code is correct simply because it compiles or passes basic tests.

My review process has six stages.

### **Stage 1: Understand the requirement**

Before reviewing the implementation, verify:

- Does it solve the requested problem?
- Does it follow existing project architecture?
- Does it introduce unnecessary dependencies?
- Does it change unrelated functionality?

### **Stage 2: Review React correctness**

Check:

- Hook rules.
- Dependency arrays.
- Stale closures.
- State immutability.
- Component lifecycle.
- Unnecessary rendering.
- Effect cleanup.
- Context usage.
- Suspense and error boundaries.

### **Stage 3: Review asynchronous behavior**

This is particularly important in React applications.

Check:

- Duplicate requests.
- Race conditions.
- AbortController handling.
- Retry behavior.
- Request cancellation.
- Stale API responses.
- Optimistic update rollback.
- WebSocket reconnection.

### **Stage 4: Review security**

Check:

- Unsafe HTML rendering.
- XSS risks.
- Sensitive data in browser storage.
- Authorization assumptions.
- Exposed environment variables.
- Insecure API requests.
- Dependency vulnerabilities.

### **Stage 5: Review testing**

Ask AI to generate tests, but independently verify that they actually test the required behavior.

### **Stage 6: Run independent validation**

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

### **Example: AI-generated code problem**

Suppose AI generates:

```typescript
useEffect(() => {
  fetch(`/api/users/${userId}`)
    .then((res) => res.json())
    .then(setUser);
}, []);
```

Potential issues:

1. Missing `userId` dependency.
2. No HTTP error handling.
3. No cancellation.
4. Possible stale response.
5. No loading state.
6. No error state.

A better implementation:

```typescript
useEffect(() => {
  const controller = new AbortController();

  async function loadUser() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/users/${userId}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to load user");
      }

      const result = await response.json();

      setUser(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  loadUser();

  return () => controller.abort();
}, [userId]);
```

For applications already using TanStack Query, I would generally use a query instead of manually implementing this entire server-state lifecycle.

### **My AI code review prompt**

```plaintext
Act as a Senior React Developer.

Review this implementation without changing unrelated files.

Check:

1. React hooks correctness.
2. State management.
3. Re-render performance.
4. Race conditions.
5. API error handling.
6. Memory leaks.
7. Security vulnerabilities.
8. Accessibility.
9. TypeScript correctness.
10. Test coverage.

For each issue provide:

- Severity: Critical / High / Medium / Low
- File and affected code
- Root cause
- Possible production impact
- Recommended fix
- Regression test

Do not invent issues.
If the implementation is correct, explain why.
```

**Senior-level point:** AI can accelerate implementation and review, but accountability remains with the developer. A passing test suite is not proof that an implementation is secure or architecturally correct.

# **13. How do you handle breaking changes in a shared component library?**

**Interview answer:**

I use semantic versioning, backward-compatible changes where possible, migration documentation and controlled adoption.

### **Example**

Suppose a shared Button component currently supports:

```typescript
<Button type="primary">
  Save
</Button>
```

The design system team wants to replace `type` with `variant`.

New API:

```typescript
<Button variant="primary">
  Save
</Button>
```

Changing this directly may break hundreds of components across multiple applications.

### **Recommended migration process**

1. **Identify the impact**

   Search consumers, identify affected applications and estimate migration effort.

2. **Introduce backward compatibility**

   Temporarily support both `type` and `variant`, with a documented deprecation path.

3. **Release a minor version**

   Add the new API without removing the old API.

4. **Provide migration tooling**

   Supply a codemod or automated migration where possible.

5. **Release a major version**

   Remove the old API and publish migration documentation.

6. **Validate consumers**

   Run integration tests and check application compatibility.

### **Semantic versioning**

| Version change | Meaning                     |
| -------------- | --------------------------- |
| PATCH          | Backward-compatible bug fix |
| MINOR          | Backward-compatible feature |
| MAJOR          | Breaking API change         |

Example:

```plaintext
1.2.0 → 1.2.1  Bug fix
1.2.1 → 1.3.0  New backward-compatible feature
1.3.0 → 2.0.0  Breaking change
```

### **Additional senior-level considerations**

- Maintain a changelog.
- Publish migration guides.
- Use automated visual regression testing.
- Track component usage.
- Communicate deprecation timelines.
- Maintain compatibility tests across consuming applications.
- Coordinate release schedules across teams.

**Important:** A shared component library is a product consumed by other development teams. Its API stability and migration experience are as important as its implementation.

# **14. How do you introduce feature flags safely?**

**Interview answer:**

I use feature flags to separate deployment from feature activation.

This allows teams to deploy code safely while controlling when and for whom a feature becomes available.

### **Feature flag architecture**

**Feature flag service**

Remote configuration and targeting rules

**Frontend SDK**

Fetch · Evaluate · Cache configuration

**Enabled**

New feature

**Disabled**

Existing feature

### **Example**

```typescript
function TransactionPage() {
  const enabled = useFeatureFlag(
    "new-transaction-experience"
  );

  if (enabled) {
    return <NewTransactionExperience />;
  }

  return <LegacyTransactionExperience />;
}
```

### **Feature flag targeting**

Possible targeting rules:

```plaintext
Feature: new-transaction-experience

Environment:
  Production

Rollout:
  10%

Target:
  Internal test users

Fallback:
  Legacy experience
```

A robust system can support:

- Environment-specific flags.
- Percentage rollouts.
- User or organization targeting.
- AND/OR conditions.
- Scheduled activation.
- Audit logs.
- Rollback.
- Local development overrides.

### **Percentage rollout considerations**

Do not randomly choose a new result every time the component renders.

Use deterministic bucketing, typically based on a stable user or organization identifier and the flag key.

This ensures that the same user consistently receives the same variant.

### **Example evaluation concept**

```typescript
function isEnabled(flag: string, userId: string, percentage: number) {
  const bucket = stableHash(`${flag}:${userId}`) % 100;

  return bucket < percentage;
}
```

`stableHash` represents a deterministic hashing function; it must be implemented using a suitable, consistent algorithm.

### **Safe rollout process**

```plaintext
Development
    |
    v
QA testing
    |
    v
Internal users
    |
    v
5% rollout
    |
    v
Monitor errors and performance
    |
    v
25% → 50% → 100%
```

### **Important security consideration**

Feature flags are not authorization.

Hiding a button or disabling a component does not prevent someone from calling the backend API directly.

The backend must independently enforce permissions.

### **Flag lifecycle**

Every temporary flag should have:

- An owner.
- A purpose.
- A creation date.
- An expiry or review date.
- A fallback value.
- A removal plan.

Otherwise, old flags accumulate and make application behavior increasingly difficult to understand.

# **15. How do you balance delivery speed with technical debt?**

**Interview answer:**

I don't try to eliminate all technical debt. I prioritize debt based on its business impact, engineering cost, production risk and future development impact.

Some technical debt is a reasonable trade-off. Uncontrolled debt is a long-term problem.

### **Types of technical debt**

| Type               | Example                         |
| ------------------ | ------------------------------- |
| Code debt          | Duplicated business logic       |
| Architecture debt  | Tightly coupled modules         |
| Testing debt       | Missing regression tests        |
| Performance debt   | Large bundle and slow rendering |
| Security debt      | Outdated dependencies           |
| Documentation debt | Missing API contracts           |

### **Example scenario**

The product team needs a transaction search feature delivered quickly.

I have two options:

**Option A:**

- Build quickly.
- Duplicate filtering logic.
- Skip important edge cases.
- No tests.

**Option B:**

- Reuse existing search infrastructure.
- Add only the required functionality.
- Cover important scenarios.
- Document known limitations.

I would choose Option B because it delivers the feature while keeping future maintenance manageable.

### **Prioritization matrix**

| Debt                       | Business impact | Priority  |
| -------------------------- | --------------- | --------- |
| Security vulnerability     | Critical        | Immediate |
| Frequent production crash  | High            | Immediate |
| Slow transaction search    | High            | High      |
| Duplicated component       | Medium          | Planned   |
| Minor naming inconsistency | Low             | Low       |
| Unused abstraction         | Low             | Cleanup   |

### **Technical debt register**

Maintain a lightweight record:

```plaintext
Technical debt:
Transaction filtering is duplicated.

Impact:
Two implementations can produce different results.

Risk:
Future filtering changes may introduce inconsistent behavior.

Proposed solution:
Create a shared filtering service.

Estimated effort:
2 developer days.

Priority:
Medium.

Owner:
Transactions team.
```

### **The 70/20/10 approach**

One possible planning model:

- 70%: Feature development.
- 20%: Refactoring and technical improvements.
- 10%: Experimentation and learning.

These are illustrative allocations, not a universal formula. The actual split should reflect production risks and business priorities.

### **Senior-level strategy**

1. Prioritize security and reliability debt immediately.
2. Refactor code when touching related features.
3. Avoid large rewrites without measurable justification.
4. Write regression tests before risky changes.
5. Measure maintenance costs.
6. Make technical debt visible to product stakeholders.
7. Agree on trade-offs explicitly.

**Strong interview statement:**

> I balance delivery speed and technical quality by making trade-offs visible. I don't block every feature because the code isn't perfect, but I also don't allow shortcuts to become permanent architecture. I prioritize debt based on risk, business impact and the cost of delaying it.

# **16. How to structure your answers in a real interview**

For senior-level questions, use this five-part structure:

1. **Decision**

   State what you would choose.

2. **Reasoning**

   Explain why you chose it and what requirements influenced the decision.

3. **Implementation**

   Explain the architecture, tools and code approach.

4. **Trade-offs**

   Explain limitations and alternative approaches.

5. **Production considerations**

   Discuss security, performance, monitoring and failure handling.

## **17. What interviewers are evaluating**

| Skill                         | Questions |
| ----------------------------- | --------- |
| Architecture                  | 1, 2, 3   |
| API and asynchronous handling | 4         |
| Security                      | 5, 14     |
| Component engineering         | 6, 13     |
| Performance                   | 7, 11     |
| DevOps and reliability        | 8, 9, 10  |
| Engineering judgment          | 12, 15    |

**My recommendation:** Don't memorize these answers word for word. Be prepared to explain the reasoning behind each decision, implement a small example, identify failure scenarios and discuss trade-offs.

A senior developer is expected not only to build a working React application, but also to make it secure, scalable, maintainable and reliable in production. 
