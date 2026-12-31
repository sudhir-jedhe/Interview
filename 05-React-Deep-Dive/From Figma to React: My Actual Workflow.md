# **From Figma to React: A Senior Frontend Developer's Workflow**

This is a good seven-step workflow. However, there is one important distinction:

**Figma-to-React is not simply converting pixels into JSX. It is translating design intent into a maintainable, responsive, accessible and production-ready application.**

Let's walk through the workflow using your financial dashboard example.

## **1. Figma — Understand before coding**

Before writing React code, inspect the design.

Example dashboard:

- Greeting: Hello, Alex — Welcome back
- Total Balance: $24,560.00
- Recent Transactions:
  - Dribbble Pro: -$20.00
  - Salary: +$4,200.00
  - Netflix: -$15.99
- View all transactions button

Don't just inspect the screenshot. Understand:

| Area        | Questions                                   |
| ----------- | ------------------------------------------- |
| Layout      | Is it a grid, flex layout or fixed sidebar? |
| Typography  | Which font, weight and line height?         |
| Colors      | Primary, secondary, success, danger?        |
| Spacing     | Are margins and paddings consistent?        |
| Interaction | What happens when a button is clicked?      |
| States      | Loading, error, empty, success?             |
| Responsive  | What changes on tablet and mobile?          |

**Senior-level consideration:** Ask the designer for missing interaction states instead of inventing behavior.

Output: Design specification and component/state inventory.

## **2. Design tokens — Establish consistency**

Extract reusable values from Figma.

Example:

```css
:root {
  /* Colors */
  --color-primary: #635bff;
  --color-success: #16a34a;
  --color-danger: #dc2626;
  --color-text: #171717;
  --color-muted: #737373;
  --color-surface: #ffffff;
  --color-background: #f8fafc;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;

  /* Shadow */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.08);
}
```

Recommended token categories:

- Colors
- Typography
- Spacing
- Border radius
- Shadows
- Breakpoints
- Z-index
- Transitions

**Senior-level consideration:** Use semantic tokens such as `--color-text-danger` rather than spreading raw color values throughout components. This makes themes and design changes easier.

Output: A consistent design system.

## **3. Components — Build reusable UI**

[Zendesk Themes | Easily configurable and customizable | Diziana](https://images.openai.com/static-rsc-4/EvqW4WoUqS2h4_qUVASgzblrzwvOBgQQrmoGXNmKLTocD-BSu3h_VXO1G166M7UWswH5rm5NFWnTJ999NJnqzeShMoTEPW5DtgS1YyceM7Cd39Uv7TWwKG4QhxsjtLe3n6Fb9khEslzRqo3NtAQhKq4yJ4egk4ptFoTnutyxfDE?purpose=inline)

[diziana.com](https://www.diziana.com/blogs/blog/ui-components-in-zendesk?utm_source=chatgpt.com)

Break the dashboard into small components.

```plaintext
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Avatar.tsx
│   │
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── DashboardHeader.tsx
│       │   ├── BalanceCard.tsx
│       │   ├── TransactionList.tsx
│       │   └── TransactionItem.tsx
│       ├── hooks/
│       │   └── useDashboard.ts
│       └── types.ts
│
└── app/
    └── Dashboard.tsx
```

Example reusable component:

```typescript
type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
};

function TransactionItem({
  transaction,
}: {
  transaction: Transaction;
}) {
  const isIncome = transaction.type === "income";

  return (
    <div className="transaction-item">
      <span>{transaction.title}</span>

      <strong
        className={isIncome ? "income" : "expense"}
      >
        {isIncome ? "+" : "-"}
        ${Math.abs(transaction.amount).toFixed(2)}
      </strong>
    </div>
  );
}
```

Avoid creating components just to reduce line count. Extract components when they have a clear responsibility, reusable behavior or independent testing value.

Output: Reusable, composable UI.

## **4. Responsive layout — Design for every viewport**

[Banking dashboard Web & Mobile by Kemdirim Akujuobi on Dribbble](https://images.openai.com/static-rsc-4/wXecLfOxOUVcg1SMZXyF8m1txlrya4DmanDBMkTVrQB1A7KSsyywRHPtR9T2TbMftVwygVR6dNbnSLbfCxqVa3uehMuhJUMrLzJ-K8Yxq2Szuqv7hotjwR7oyw-4EoSqCbgui3eqh4duNsuPmTyEr4ZNuNIXiS6nHj4ZY9sK1p0?purpose=inline)

[Buxfer | Revealize](https://images.openai.com/static-rsc-4/IRXzMbItIdnK087RlyU7rOaFK44rdpFfUsdKhK1cXCD1ypvMCYY0ehnJXyZE3BvSZvgPyaI26taoSm54YeSdddO38C6MsLzviU96hual_Y5PJEGBzzMyPeFrIdap4IMuV4pGEHWnprmHz9NkrDzsnVRPJmxCPKTqAKtu6f_eg28?purpose=inline)

[Analytics Chart | Responsive Dashboard (Daily UI 018) by Karan Padhmanaban on Dribbble](https://images.openai.com/static-rsc-4/HjUqUbYXGvtTy6np9ArGu3TaLJQRWBsJnJxp_eFCAtG-jEiqTJIE7xnt8cluIz6IbY-vFOuYvL90pFAnUBHUfzMIRfa0C1OcVbB9vE-4AP6FiM8GU1QSWEy1rKD9Nird9FbnnUoVaoCllV6J2nKjRMhamjnjARsXWSsakafAt1w?purpose=inline)

16

Use mobile-first CSS.

```css
.dashboard {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 24px;
}

.dashboard-content {
  min-width: 0;
}

@media (max-width: 1024px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .dashboard {
    gap: 16px;
  }

  .dashboard-sidebar {
    display: none;
  }
}
```

Check:

- No horizontal overflow.
- Cards resize correctly.
- Text doesn't overlap.
- Buttons remain reachable.
- Navigation works on mobile.
- Tables have an intentional mobile strategy.
- Keyboard navigation still works.

Important: Hiding a sidebar on mobile is not a complete responsive solution. Provide an accessible alternative navigation.

Output: Responsive experience.

## **5. API integration — Separate UI and data logic**

**Recommended data flow**

**Dashboard component**

Displays data and states

**useDashboard hook**

Query lifecycle and cache

**dashboardService**

Dashboard-specific API operations

**API client**

HTTP, headers, authentication, errors

**Backend API**

Example with TanStack Query:

```typescript
// services/api.ts
export async function apiGet<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

```typescript
// features/dashboard/useDashboard.ts
import { useQuery } from "@tanstack/react-query";

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: ({ signal }) => apiGet<DashboardData>("/api/dashboard"),
    staleTime: 30_000,
  });
}
```

For the cancellation signal to work, the API client must forward it:

```typescript
export async function apiGet<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

Then pass the signal from the query:

```typescript
queryFn: ({ signal }) => apiGet<DashboardData>("/api/dashboard", signal);
```

Dashboard UI:

```typescript
function DashboardPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useDashboard();

  if (isLoading) return <DashboardSkeleton />;

  if (isError) {
    return (
      <ErrorState
        message={error.message}
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) return <EmptyState />;

  return <Dashboard data={data} />;
}
```

Remember to distinguish initial loading from background refetching. Don't replace an already populated dashboard with a full-page skeleton every time the query refreshes.

Output: Live data connected with predictable states.

## **6. Testing — Verify the user journey**

[Graceful Test Cancellation: Why Your Playwright Tests Need AbortSignal | by vitalic gorodkov | Medium](https://images.openai.com/static-rsc-4/5fZYSbNBU8jXWtCWQoeDlTmOF4CS43iw7G9LaL2beUDhj4BRlnOVMp6GToAfF9GCAeLfkwegJ7idQNaHSq6-Gy1eXMCnXmfA3_r3ZczTxKS23WgDB3Up0ckVaSe2yM0UfXkLXVl41Et7p2TmspiIETAw9mgQlgxO6s5-nUUwj00?purpose=inline)

[medium.com](https://medium.com/%40vitalicset/graceful-test-cancellation-why-your-playwright-tests-need-abortsignal-479ef30a1e78?utm_source=chatgpt.com)

Testing should cover more than whether a component renders.

| Test type         | What to verify                          |
| ----------------- | --------------------------------------- |
| Unit              | Utility functions and calculations      |
| Component         | Buttons, cards, transaction items       |
| Integration       | API responses and UI states             |
| Accessibility     | Keyboard, labels, focus, screen readers |
| Responsive        | Mobile, tablet, desktop                 |
| E2E               | Complete dashboard user journey         |
| Visual regression | Unexpected design changes               |

Example React Testing Library test:

```typescript
it("renders transaction amounts", () => {
  render(
    <TransactionItem
      transaction={{
        id: "1",
        title: "Salary",
        amount: 4200,
        type: "income",
      }}
    />
  );

  expect(
    screen.getByText("+$4200.00")
  ).toBeInTheDocument();
});
```

Important edge cases:

- API returns an empty array.
- API returns 500.
- API takes too long.
- User navigates away during a request.
- A transaction has a negative or unexpected amount.
- User has a long transaction description.
- Mobile viewport causes content overflow.
- A retry happens without accidentally duplicating a financial operation.

Output: Verified user experience, not merely passing tests.

## **7. Production — Ship and observe**

[Enable Lighthouse Reports with web vitals for each deploy | Netlify Blog](https://images.openai.com/static-rsc-4/_jxYIJ_HokG1uzuqLn-2WsUO9dShcgoJ9K1ASz8TJuZaoRw_PWI4_cf4WWaAWvOWdkOUtoBRQMYgQTMqAWBhfOjFGYozLxdm9Wq9UY6vMSzl1_EHxwQ61H8x_IptrT5FzqEwkr3gqu2cQUzN-YoNpts8IOriNgYYUFw_MlTxJHk?purpose=inline)

[netlify.com](https://www.netlify.com/blog/lighthouse-plugin-full-reports-for-each-deploy/?utm_source=chatgpt.com)

Before production:

- Run TypeScript checks.
- Run ESLint.
- Run unit and integration tests.
- Run E2E tests.
- Build optimized production bundle.
- Check bundle size and code splitting.
- Verify accessibility and responsive behavior.
- Configure error and performance monitoring.
- Deploy progressively where appropriate.
- Monitor real-user behavior after release.

Example:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

A Lighthouse score of 98 is useful, but it does not guarantee that real users have a good experience. Monitor Core Web Vitals, route performance, JavaScript errors and task completion in production.

## **8. The complete workflow**

## **Figma → Production**

1. **Figma**

   Understand layout, design intent and interactions.

2. **Design tokens**

   Define reusable design decisions.

3. **Components**

   Build composable React components.

4. **Responsive layout**

   Adapt to devices and input methods.

5. **API integration**

   Connect services, hooks and query cache.

6. **Testing**

   Validate states, accessibility and workflows.

7. **Production**

   Deploy, monitor and iterate.

## **9. Senior React developer interview questions**

These questions help distinguish someone who can implement a Figma screen from someone who can engineer a production frontend.

1. How do you convert a Figma design into a reusable component architecture?
2. How do you decide whether something should be a component or just a JSX element?
3. How do you extract design tokens and support dark mode?
4. How do you handle differences between Figma dimensions and browser rendering?
5. How do you handle responsive layouts when Figma provides only desktop designs?
6. How do you prevent design-token duplication across multiple teams?
7. How do you structure API services, custom hooks and components?
8. How do you handle loading, empty, error and partial-data states?
9. How do you prevent unnecessary API calls when multiple widgets need the same data?
10. How do you test visual regressions without creating flaky tests?
11. How do you verify accessibility in a Figma-to-React implementation?
12. How do you handle performance when a dashboard contains many widgets?
13. How do you ensure a design change doesn't break existing features?
14. How do you handle a mismatch between the designer's expectation and technical constraints?
15. How do you measure whether the production implementation matches the intended user experience?

## **10. Improvements to make this workflow production-grade**

| Original workflow | Additional senior-level practice                |
| ----------------- | ----------------------------------------------- |
| Figma             | Clarify requirements and interaction states     |
| Design tokens     | Semantic tokens and themes                      |
| Components        | Component contracts and Storybook               |
| Responsive        | Accessibility and device/input testing          |
| API integration   | Cache ownership, cancellation and race handling |
| Testing           | User journeys and visual regression             |
| Production        | Observability, release monitoring and rollback  |

**My recommended principle:**

Start with design clarity. Build with reusable contracts. Separate UI from data ownership. Verify the entire user journey. Monitor the real experience after deployment.

This is the difference between converting a Figma screen into React and delivering a production-quality frontend.

# **15 Senior React Interview Answers: From Figma to Production**

These questions test more than React knowledge. They evaluate your ability to translate designs into scalable architecture, make technical decisions, handle edge cases and maintain production quality.

I'll use a financial dashboard as a running example.

## **1. How do you convert a Figma design into a reusable component architecture?**

**Interview answer:**

I follow a design-to-component decomposition process rather than converting every Figma layer directly into a React component.

My approach:

1. Understand the page layout and user interactions.
2. Identify repeated UI patterns.
3. Extract design tokens.
4. Identify component boundaries.
5. Define component props and responsibilities.
6. Build reusable components.
7. Compose feature-specific components into the page.

Example Figma structure:

```plaintext
Dashboard
├── Sidebar
├── Header
│   ├── Search
│   └── UserProfile
├── BalanceCard
│   ├── BalanceAmount
│   └── TrendBadge
└── TransactionSection
    ├── TransactionFilters
    └── TransactionList
        └── TransactionItem
```

React architecture:

```plaintext
src/
├── components/
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Avatar.tsx
│
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── BalanceCard.tsx
│       │   ├── TransactionList.tsx
│       │   └── DashboardHeader.tsx
│       ├── hooks/
│       ├── services/
│       └── types.ts
│
└── pages/
    └── DashboardPage.tsx
```

Example composition:

```typescript
function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardHeader />

      <BalanceCard />

      <TransactionList />
    </DashboardLayout>
  );
}
```

**Senior-level consideration:**

Don't create a component for every Figma layer. Component boundaries should reflect responsibility, reuse, independent behavior and maintainability.

## **2. How do you decide whether something should be a component or just a JSX element?**

**Interview answer:**

I consider five factors:

| Factor         | Create a component when                  |
| -------------- | ---------------------------------------- |
| Reusability    | The same UI appears in multiple places   |
| Responsibility | It has an independent responsibility     |
| State          | It manages independent interaction state |
| Complexity     | JSX becomes difficult to understand      |
| Testing        | It benefits from independent testing     |

Example: A simple heading doesn't necessarily need a separate component.

```typescript
<h2>Recent Transactions</h2>
```

But a transaction item has independent structure and behavior.

```typescript
function TransactionItem({
  title,
  amount,
  type,
}: TransactionItemProps) {
  return (
    <div>
      <span>{title}</span>
      <strong>{amount}</strong>
      <Badge variant={type} />
    </div>
  );
}
```

A useful rule:

- Extract when it creates a meaningful boundary.
- Avoid extracting only to reduce line count.
- Avoid creating components that simply forward props without adding value.

**Follow-up: What if a component is used only once?**

It can still be a component if it has complex behavior, independent state, clear responsibility or improves readability.

## **3. How do you extract design tokens and support dark mode?**

**Interview answer:**

I extract repeated design values from Figma and define them as semantic design tokens.

I usually separate:

- Primitive tokens: raw colors, spacing and dimensions.
- Semantic tokens: purpose-based values such as background, text and border.
- Component tokens: values specific to buttons, cards and inputs.

Example:

```css
:root {
  /* Primitive */
  --blue-600: #635bff;
  --gray-900: #171717;
  --gray-100: #f3f4f6;

  /* Semantic */
  --color-primary: var(--blue-600);
  --color-text: var(--gray-900);
  --color-background: #ffffff;
  --color-surface: #ffffff;
  --color-border: #e5e7eb;
}

[data-theme="dark"] {
  --color-primary: #a5a0ff;
  --color-text: #f9fafb;
  --color-background: #111827;
  --color-surface: #1f2937;
  --color-border: #374151;
}
```

React theme switching:

```typescript
function setTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
}
```

Usage:

```css
.card {
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}
```

**Senior-level considerations:**

- Avoid hardcoding colors inside components.
- Support system preferences using `prefers-color-scheme`.
- Persist the user's preference if required.
- Prevent a flash of the wrong theme during initial rendering.
- Check contrast in both themes.
- Define semantic tokens instead of simply inverting colors.

## **4. How do you handle differences between Figma dimensions and browser rendering?**

**Interview answer:**

I treat Figma dimensions as design references, not absolute browser guarantees.

Differences can happen because of:

- Font rendering and font loading.
- Browser default styles.
- Box sizing.
- Line height and font metrics.
- Flexbox and grid behavior.
- Image aspect ratios.
- Device pixel ratio.
- Browser-specific rendering.

For example, an element may have a width of 300px in Figma but render differently because its padding and border are added to its content width.

I use:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

I also ensure fonts are loaded correctly:

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: swap;
}
```

Then I compare the browser implementation against Figma.

**My debugging process:**

1. Verify viewport dimensions.
2. Verify fonts and weights.
3. Inspect computed CSS.
4. Check spacing, line height and box sizing.
5. Check image dimensions.
6. Compare screenshots.
7. Fix the underlying layout issue instead of applying arbitrary pixel offsets.

**Senior-level point:** Pixel-perfect implementation should not come at the cost of responsive behavior or accessibility.

## **5. How do you handle responsive layouts when Figma provides only desktop designs?**

**Interview answer:**

I use the desktop design to understand the visual hierarchy, then derive responsive behavior from content priority and usability requirements.

I don't simply scale the desktop layout down.

Example:

Desktop:

```plaintext
Sidebar | Main Dashboard | Activity Panel
```

Mobile:

```plaintext
Header
Balance Card
Recent Transactions
Bottom Navigation
```

Implementation:

```css
.dashboard {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) 280px;
  gap: 24px;
}

@media (max-width: 1100px) {
  .dashboard {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .activity-panel {
    display: none;
  }
}

@media (max-width: 640px) {
  .dashboard {
    display: flex;
    flex-direction: column;
  }

  .sidebar {
    display: none;
  }
}
```

The mobile version also needs an accessible alternative to the desktop sidebar.

**My approach:**

- Use mobile-first CSS where appropriate.
- Identify content priority.
- Use CSS Grid and Flexbox.
- Prefer fluid sizing with `minmax()`, `clamp()` and percentages.
- Define breakpoints based on content, not device names alone.
- Test actual viewport sizes.
- Test touch, keyboard and orientation behavior.

**Follow-up: What if the designer hasn't provided mobile specifications?**

I clarify expected behavior with the designer and product owner. I can propose a responsive layout, but I document assumptions and get approval for significant interaction changes.

## **6. How do you prevent design-token duplication across multiple teams?**

**Interview answer:**

I establish a centralized design-token source and distribute it through a shared design-system package.

Example monorepo:

```plaintext
packages/
├── design-tokens/
│   ├── tokens.json
│   └── generated/
│       └── variables.css
│
├── ui/
│   ├── Button/
│   ├── Card/
│   └── Input/
│
apps/
├── banking/
├── insurance/
└── wealth-management/
```

Example token:

```json
{
  "color": {
    "primary": {
      "value": "#635bff"
    },
    "surface": {
      "value": "#ffffff"
    }
  },
  "spacing": {
    "medium": {
      "value": "16px"
    }
  }
}
```

Teams consume the shared package rather than defining their own versions.

I would also introduce:

- Versioning.
- Design-system documentation.
- Component ownership.
- Pull-request review.
- Automated token validation.
- Changelog and migration guides.

**Important:** Centralization should not prevent legitimate product-specific variations. Use semantic tokens and approved theme overrides rather than copying the entire token set.

## **7. How do you structure API services, custom hooks and components?**

**Interview answer:**

I separate responsibilities into three layers.

| Layer       | Responsibility                                 |
| ----------- | ---------------------------------------------- |
| Service     | API communication and data mapping             |
| Custom hook | React lifecycle and server-state orchestration |
| Component   | UI rendering and user interactions             |

Example:

```plaintext
features/dashboard/
├── services/
│   └── dashboardService.ts
├── hooks/
│   └── useDashboard.ts
├── components/
│   └── Dashboard.tsx
└── types.ts
```

Service:

```typescript
export const dashboardService = {
  getDashboard: (signal?: AbortSignal) =>
    apiGet<DashboardData>("/api/dashboard", signal),
};
```

Hook:

```typescript
export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: ({ signal }) => dashboardService.getDashboard(signal),
    staleTime: 30_000,
  });
}
```

Component:

```typescript
function DashboardPage() {
  const query = useDashboard();

  if (query.isPending) {
    return <DashboardSkeleton />;
  }

  if (query.isError) {
    return <ErrorState />;
  }

  return <Dashboard data={query.data} />;
}
```

**Senior-level considerations:**

- Don't put HTTP logic inside UI components.
- Don't call React hooks inside service functions.
- Keep query keys consistent.
- Use a shared API client for authentication, headers and error handling.
- Avoid duplicating server-state ownership between Redux and TanStack Query.
- Handle cancellation, retries and stale responses appropriately.

## **8. How do you handle loading, empty, error and partial-data states?**

**Interview answer:**

I treat these as part of the component's design contract, not as afterthoughts.

Consider a dashboard with four widgets:

- Balance.
- Transactions.
- Spending chart.
- Recent activity.

One API failure shouldn't necessarily make the entire dashboard unusable.

Example:

```typescript
function DashboardPage() {
  const balance = useBalance();
  const transactions = useTransactions();
  const spending = useSpending();

  return (
    <main>
      <BalanceWidget
        query={balance}
      />

      <TransactionWidget
        query={transactions}
      />

      <SpendingWidget
        query={spending}
      />
    </main>
  );
}
```

A reusable widget can handle its own state:

```typescript
function TransactionWidget({ query }) {
  if (query.isPending) {
    return <TransactionSkeleton />;
  }

  if (query.isError && !query.data) {
    return <WidgetError onRetry={query.refetch} />;
  }

  if (!query.data?.length) {
    return <EmptyTransactions />;
  }

  return (
    <TransactionList
      transactions={query.data}
      refreshing={query.isFetching}
    />
  );
}
```

A critical distinction:

| State              | Expected behavior                               |
| ------------------ | ----------------------------------------------- |
| Initial loading    | Show skeleton                                   |
| Empty              | Show useful empty message                       |
| Error without data | Show error and recovery                         |
| Partial failure    | Keep successful widgets available               |
| Background refetch | Preserve existing data                          |
| Stale data         | Show data with appropriate freshness indication |

For dependent widgets, make sure a failed prerequisite doesn't leave other widgets stuck in loading forever.

**Senior-level point:** Error boundaries are for rendering errors and supported thrown errors. They don't replace normal API loading and error handling.

## **9. How do you prevent unnecessary API calls when multiple widgets need the same data?**

**Interview answer:**

I use TanStack Query with consistent query keys and a shared QueryClient.

Suppose both the balance widget and account summary need account information.

Avoid:

```typescript
useEffect(() => {
  fetch("/api/account");
}, []);
```

inside multiple independent components.

Instead:

```typescript
function useAccount() {
  return useQuery({
    queryKey: ["account"],
    queryFn: () => apiGet("/api/account"),
    staleTime: 60_000,
  });
}
```

Both components can use the same hook:

```typescript
function BalanceWidget() {
  const { data } = useAccount();

  return <div>{data?.balance}</div>;
}

function AccountSummary() {
  const { data } = useAccount();

  return <div>{data?.accountName}</div>;
}
```

TanStack Query can reuse cached data and deduplicate concurrent requests for the same query key.

Important details:

- Same resource and parameters should use the same query key.
- Different filters or account IDs need different keys.
- `staleTime` determines when data becomes stale.
- `gcTime` controls how long inactive cached data remains.
- Invalidate queries after relevant mutations.
- Clear user-specific cached data when logging out or switching accounts.

**Follow-up: Does TanStack Query guarantee only one API call?**

No. Refetching, invalidation, remounting after data becomes stale, retries and different query keys can all trigger requests. It manages server-state caching and request coordination; it does not guarantee one request forever.

## **10. How do you test visual regressions without creating flaky tests?**

**Interview answer:**

I use visual regression testing alongside component and E2E testing.

Tools include Playwright screenshot assertions, Chromatic and Percy.

Example:

```typescript
import { test, expect } from "@playwright/test";

test("dashboard visual regression", async ({ page }) => {
  await page.goto("/dashboard");

  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  await expect(page).toHaveScreenshot("dashboard.png", {
    animations: "disabled",
  });
});
```

To reduce flaky comparisons:

1. Use a fixed viewport.
2. Use deterministic test data.
3. Mock unstable external APIs.
4. Wait for fonts and critical content.
5. Disable or stabilize animations.
6. Avoid dynamic timestamps and random values.
7. Use consistent browser and operating-system environments.
8. Review visual diffs instead of automatically accepting them.

**Senior-level consideration:**

Not every pixel difference is a regression. Antialiasing, font rendering and browser versions can create noise.

Use screenshot testing for visual structure, but also test interaction and accessibility separately.

## **11. How do you verify accessibility in a Figma-to-React implementation?**

**Interview answer:**

I treat accessibility as an implementation requirement, not something added at the end.

My checks include:

- Semantic HTML.
- Keyboard navigation.
- Focus visibility.
- Accessible names.
- Color contrast.
- Form labels and error messages.
- Screen-reader announcements.
- Modal and dropdown keyboard behavior.

Example:

Avoid:

```typescript
<div onClick={handleSubmit}>
  Submit
</div>
```

Prefer:

```typescript
<button
  type="button"
  onClick={handleSubmit}
>
  Submit
</button>
```

For form errors:

```typescript
<label htmlFor="email">
  Email address
</label>

<input
  id="email"
  type="email"
  aria-invalid={Boolean(error)}
  aria-describedby="email-error"
/>

{error && (
  <p id="email-error" role="alert">
    {error}
  </p>
)}
```

Testing tools:

- axe-core.
- Playwright.
- Lighthouse.
- Keyboard-only testing.
- Screen-reader testing.

**Senior-level point:** A Figma design may look accessible but still produce inaccessible HTML. The browser's accessibility tree and actual keyboard/screen-reader behavior must be verified.

## **12. How do you handle performance when a dashboard contains many widgets?**

**Interview answer:**

I first identify the actual bottleneck rather than adding memoization everywhere.

For a large dashboard, I consider:

1. Route-level code splitting.
2. Lazy loading below-the-fold widgets.
3. Independent Suspense boundaries.
4. Independent error boundaries.
5. Shared API caching.
6. Virtualization for large lists.
7. Avoiding unnecessary expensive calculations.
8. Batching high-frequency updates.
9. Web Workers for expensive CPU work where appropriate.

Example lazy loading:

```typescript
import { lazy, Suspense } from "react";

const SpendingChart = lazy(
  () => import("./SpendingChart")
);

function Dashboard() {
  return (
    <Suspense fallback={<ChartSkeleton />}>
      <SpendingChart />
    </Suspense>
  );
}
```

For a transaction list containing 50,000 records, don't render every row simultaneously. Use virtualization with a library such as TanStack Virtual.

For frequent WebSocket updates:

- Batch updates.
- Deduplicate events.
- Avoid rebuilding the entire dataset.
- Update only affected records.
- Consider server-side filtering and pagination.

**Senior-level point:** `React.memo`, `useMemo` and `useCallback` are optimization tools, not default requirements. Measure first with React DevTools Profiler and browser performance tools.

## **13. How do you ensure a design change doesn't break existing features?**

**Interview answer:**

I use a combination of component contracts, automated tests, visual regression and incremental delivery.

For example, changing a shared Button component can affect:

- Login.
- Checkout.
- Dashboard.
- Settings.
- Forms.

My process:

1. Identify all consumers of the component.
2. Review whether the change is backward compatible.
3. Update component tests.
4. Run dependent feature tests.
5. Run visual regression tests.
6. Verify responsive layouts.
7. Release incrementally.
8. Monitor production errors.

Example:

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
};
```

Avoid changing the meaning of an existing prop unexpectedly.

For major changes, introduce a new variant or deprecation period rather than breaking all consumers immediately.

**Senior-level consideration:** Use semantic versioning for shared packages and enforce compatibility through automated tests and CI.

## **14. How do you handle a mismatch between the designer's expectation and technical constraints?**

**Interview answer:**

I first understand the design intention rather than immediately saying the implementation is impossible.

For example, the designer requests a complex animation that affects performance on lower-end devices.

My approach:

1. Understand the intended user experience.
2. Identify the technical constraint.
3. Evaluate alternatives.
4. Explain the trade-offs.
5. Create a prototype if necessary.
6. Agree on the final behavior with the designer and product owner.
7. Document the decision.

Example:

| Design expectation     | Technical challenge | Alternative                           |
| ---------------------- | ------------------- | ------------------------------------- |
| Heavy animation        | Performance         | CSS transform animation               |
| Fixed desktop layout   | Small screens       | Responsive grid                       |
| Large background image | Slow loading        | Responsive optimized images           |
| Complex chart          | Large dataset       | Aggregation and progressive rendering |
| Custom dropdown        | Accessibility       | Native select or accessible combobox  |

**Senior-level point:** My responsibility is to preserve the design's intent while delivering a maintainable and accessible implementation.

## **15. How do you measure whether the production implementation matches the intended user experience?**

**Interview answer:**

I compare the original design, implementation quality and real-user outcomes.

I use three categories of measurement.

**A. Visual and functional correctness**

- Screenshot comparisons.
- Component tests.
- E2E user journeys.
- Responsive checks.
- Accessibility checks.

**B. Performance**

- LCP.
- INP.
- CLS.
- Route transition performance.
- JavaScript errors.
- Failed API requests.

**C. User outcomes**

- Task completion rate.
- Checkout completion.
- Form submission success.
- Abandonment rate.
- Recovery after failure.

Example:

| Metric             | Before release | After release |
| ------------------ | -------------- | ------------- |
| Checkout started   | 1,000          | 1,000         |
| Payment attempted  | 800            | 850           |
| Checkout completed | 720            | 790           |
| Completion rate    | 72%            | 79%           |

These figures are illustrative. In production, compare equivalent cohorts and account for traffic mix, release exposure and external factors before attributing a change to the release.

The goal is not just to match Figma visually. The goal is to deliver the intended user experience.

# **16. One end-to-end architecture to remember**

This diagram connects all 15 questions into one engineering workflow.

**Figma / Design Requirements**

Layout · Interactions · Responsive states

**Design System**

Tokens · Typography · Colors · Themes

**React Component Architecture**

UI library · Feature components · Hooks

**Data Architecture**

Services · API client · TanStack Query

**Quality Engineering**

Unit · Accessibility · Visual · E2E

**Production**

Deployment · Monitoring · User outcomes

# **17. Additional scenario-based interview questions**

These are useful for senior and lead React developer interviews.

1. A designer changes the shared Card component, and five applications use it. How do you safely roll out the change?
2. Two teams independently create Button components. How would you consolidate them?
3. Figma specifies fixed dimensions, but the content is dynamic. How do you prevent overflow?
4. A dashboard has eight widgets, and three APIs fail. How should the page behave?
5. A shared query is used by ten components. One component updates the data. How do the others stay synchronized?
6. A visual regression test fails because of a font-rendering difference. How do you determine whether it is a real regression?
7. The mobile design is missing, but the feature must be released. How do you manage assumptions and approval?
8. A React dashboard works locally but has poor INP in production. How do you investigate?
9. A shared design-system package introduces a breaking change. How do you manage migration across teams?
10. A feature passes unit tests but users cannot complete the workflow. What testing gaps would you investigate?

## **18. What interviewers expect from a senior developer**

| Mid-level answer              | Senior-level answer                                        |
| ----------------------------- | ---------------------------------------------------------- |
| I create reusable components. | I define component boundaries and contracts.               |
| I use CSS variables.          | I establish semantic tokens and theme governance.          |
| I use media queries.          | I design responsive behavior around content and usability. |
| I use React Query.            | I define server-state ownership, caching and invalidation. |
| I write unit tests.           | I test component behavior and complete user journeys.      |
| I optimize React.             | I profile, identify bottlenecks and validate improvements. |
| I deploy the application.     | I deploy progressively and monitor user outcomes.          |

**The most important interview principle:** Explain not only _what_ you implement, but also _why you chose it, what alternatives you considered, what can fail, and how you verify the result._

# **10 Senior React Scenario-Based Interview Answers**

These scenarios test your ability to make architectural decisions, manage cross-team dependencies, prevent regressions and troubleshoot production issues.

I'll use practical React, TypeScript, design-system and TanStack Query examples.

## **1. A designer changes the shared Card component, and five applications use it. How do you safely roll out the change?**

**Interview answer:**

I would avoid directly modifying the shared component without understanding its impact across all five applications.

My approach is backward-compatible, incremental rollout.

**Step 1: Identify dependencies**

Find all applications and components consuming the Card component.

```plaintext
Design System
    |
    └── Card
         |
         ├── Banking App
         ├── Insurance App
         ├── Wealth App
         ├── Admin App
         └── Customer Portal
```

**Step 2: Understand the change**

Determine whether it is:

- Visual-only change.
- New optional prop.
- Changed default behavior.
- Breaking API change.
- Accessibility or interaction change.

**Step 3: Preserve backward compatibility**

Suppose the existing Card supports:

```typescript
type CardProps = {
  children: React.ReactNode;
  padding?: "small" | "medium";
};
```

The new design requires a `variant`.

Add it as an optional prop:

```typescript
type CardProps = {
  children: React.ReactNode;
  padding?: "small" | "medium";
  variant?: "default" | "elevated" | "outlined";
};

function Card({
  children,
  padding = "medium",
  variant = "default",
}: CardProps) {
  return (
    <div className={`card card--${variant} card--${padding}`}>
      {children}
    </div>
  );
}
```

Existing applications continue working.

**Step 4: Test and release incrementally**

1. Update component tests.
2. Run visual regression tests.
3. Test all five consuming applications.
4. Publish a new package version.
5. Upgrade one application first.
6. Monitor issues.
7. Upgrade remaining applications.

**Step 5: Monitor production**

Check:

- Rendering errors.
- Visual regressions.
- Layout issues.
- Accessibility regressions.
- Application-specific CSS conflicts.

**Senior-level consideration:**

Use semantic versioning:

| Change                      | Version |
| --------------------------- | ------- |
| Bug fix                     | Patch   |
| Backward-compatible feature | Minor   |
| Breaking API change         | Major   |

A feature flag can help control application-level rollout, but it doesn't replace package compatibility and testing.

## **2. Two teams independently create Button components. How would you consolidate them?**

**Interview answer:**

I would first understand why both teams created separate implementations.

They may have different:

- Visual requirements.
- Interaction behavior.
- Accessibility support.
- Loading states.
- Disabled behavior.
- Product-specific variants.

I wouldn't immediately delete one implementation.

**Step 1: Compare existing components**

| Capability          | Team A | Team B |
| ------------------- | ------ | ------ |
| Primary button      | Yes    | Yes    |
| Secondary button    | Yes    | Yes    |
| Loading state       | Yes    | No     |
| Icon support        | No     | Yes    |
| Keyboard support    | Yes    | Yes    |
| Accessibility tests | Yes    | No     |

**Step 2: Identify common behavior**

Build a shared Button API.

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

function Button({
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`button button--${variant} button--${size}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
```

For a production component, I'd also preserve native button attributes, support refs where needed, and define an accessible loading announcement.

**Step 3: Migrate gradually**

```plaintext
Team A Button ──┐
                ├── Shared Design System Button
Team B Button ──┘
```

- Publish shared component.
- Migrate one feature at a time.
- Maintain compatibility wrappers temporarily.
- Add lint rules or import restrictions.
- Remove duplicate components after migration.

**Senior-level consideration:**

Don't create a shared component that has 30 unrelated Boolean props just to satisfy every team.

Use composition and well-defined variants.

## **3. Figma specifies fixed dimensions, but the content is dynamic. How do you prevent overflow?**

**Interview answer:**

I treat fixed Figma dimensions as visual references, not necessarily fixed implementation constraints.

Dynamic content may include:

- Long transaction names.
- Different languages.
- Large monetary values.
- User-generated text.
- Variable numbers of items.

I use flexible layouts and define explicit overflow behavior.

Example:

```css
.transaction-card {
  width: 100%;
  max-width: 420px;
  min-width: 0;
  padding: 16px;
  overflow: hidden;
}

.transaction-title {
  min-width: 0;
  overflow-wrap: anywhere;
}

.transaction-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.transaction-amount {
  flex-shrink: 0;
  white-space: nowrap;
}
```

For long titles:

```css
.transaction-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

For multi-line content:

```css
.transaction-title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
```

**Important decisions:**

| Content           | Strategy                                        |
| ----------------- | ----------------------------------------------- |
| Long title        | Wrap or truncate                                |
| Large amount      | Preserve readability, allow responsive resizing |
| Large description | Expand or clamp                                 |
| Large list        | Scroll or paginate                              |
| Missing content   | Show placeholder                                |
| Translated text   | Allow flexible sizing                           |

**Senior-level consideration:**

Don't hide important financial information just to preserve pixel-perfect dimensions. Provide a way to access truncated content where necessary.

## **4. A dashboard has eight widgets, and three APIs fail. How should the page behave?**

**Interview answer:**

I would use independent data fetching and independent error handling for each widget.

One widget failure should not unnecessarily bring down the entire dashboard.

Example:

**Dashboard health — illustrative**

Balance

Success

Transactions

Success

Spending

Failed

Investments

Success

Activity

Failed

Budget

Success

Savings

Failed

Accounts

Success

Five widgets remain usable while three show recoverable errors.

I would structure the page like this:

```typescript
function Dashboard() {
  return (
    <main>
      <BalanceWidget />
      <TransactionWidget />
      <SpendingWidget />
      <InvestmentWidget />
      <ActivityWidget />
      <BudgetWidget />
      <SavingsWidget />
      <AccountsWidget />
    </main>
  );
}
```

Each widget owns its query state:

```typescript
function SpendingWidget() {
  const query = useSpending();

  if (query.isPending) {
    return <WidgetSkeleton />;
  }

  if (query.isError && !query.data) {
    return (
      <WidgetError onRetry={() => query.refetch()} />
    );
  }

  return (
    <SpendingChart
      data={query.data}
      refreshing={query.isFetching}
    />
  );
}
```

**What if multiple widgets depend on the same API?**

Use a shared query key through TanStack Query to reuse the cached server state.

**What if the entire dashboard depends on one critical API?**

Then define an explicit dependency. For example, if account identity cannot be established, account-specific widgets should not display misleading data.

**Senior-level consideration:**

Distinguish:

- Critical failures: prevent the workflow.
- Noncritical failures: isolate the widget.
- Partial data: show available information with clear limitations.
- Stale data: preserve it when safe and communicate its freshness.

## **5. A shared query is used by ten components. One component updates the data. How do the others stay synchronized?**

**Interview answer:**

I use a shared TanStack Query cache as the source of truth for server state.

All ten components must use the same query key for the same resource and parameters.

Example:

```typescript
const accountKey = ["account"];

function useAccount() {
  return useQuery({
    queryKey: accountKey,
    queryFn: () => accountService.getAccount(),
  });
}
```

When one component updates the account, it can update the shared cache:

```typescript
function useUpdateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: accountService.updateAccount,

    onSuccess: (updatedAccount) => {
      queryClient.setQueryData(accountKey, updatedAccount);
    },
  });
}
```

All ten components subscribed to that query receive the updated cached data and rerender when their observed data changes.

**Shared query cache**

**TanStack Query Cache**

["account"]

Component 1

Component 2

Component 3

Component 4

Component 5

Component 6

Component 7

Component 8

Component 9

Component 10

Components subscribing to the same query observe cache updates.

**What if the update is optimistic?**

Use `onMutate` to update immediately, and `onError` to handle rollback.

However, snapshot rollback can overwrite another concurrent update. For concurrent mutations, use operation-aware reconciliation or refetch authoritative server state.

**Senior-level consideration:**

- Query keys must include relevant parameters.
- Don't maintain duplicate copies of server state in component state.
- Use `invalidateQueries` when the server response is insufficient to update related queries.
- Cache updates are normally shared within a QueryClient, not automatically across browser tabs.

## **6. A visual regression test fails because of a font-rendering difference. How do you determine whether it is a real regression?**

**Interview answer:**

I first determine whether the difference is environmental or caused by an actual UI change.

Potential causes:

- Different operating systems.
- Different browser versions.
- Font not loaded.
- Incorrect font weight.
- Device pixel ratio.
- Antialiasing differences.
- Actual CSS regression.

**Investigation process:**

1. Reproduce the screenshot in the same environment.
2. Check whether `document.fonts.ready` has resolved.
3. Verify the computed font family and weight.
4. Compare viewport and device scale factor.
5. Inspect the screenshot diff.
6. Check element dimensions and computed styles.
7. Determine whether the visual change affects usability.

Example Playwright setup:

```typescript
test("dashboard screenshot", async ({ page }) => {
  await page.setViewportSize({
    width: 1440,
    height: 900,
  });

  await page.goto("/dashboard");

  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  await expect(page).toHaveScreenshot("dashboard.png");
});
```

**How do I decide?**

| Difference                  | Action                       |
| --------------------------- | ---------------------------- |
| Minor antialiasing noise    | Investigate environment      |
| Font not loaded             | Fix test setup               |
| Text wrapping changed       | Investigate                  |
| Card dimensions changed     | Investigate                  |
| Button moved or disappeared | Treat as likely regression   |
| Approved design change      | Update baseline after review |

**Senior-level consideration:**

Never automatically update every failed screenshot baseline. That can hide real regressions.

## **7. The mobile design is missing, but the feature must be released. How do you manage assumptions and approval?**

**Interview answer:**

I don't silently invent mobile behavior.

I identify the responsive requirements, document assumptions and get agreement from the designer or product owner.

Example:

| Desktop element         | Proposed mobile behavior             |
| ----------------------- | ------------------------------------ |
| Sidebar                 | Collapsible navigation               |
| Three-column dashboard  | Single-column layout                 |
| Large transaction table | Responsive list or horizontal scroll |
| Header actions          | Compact menu                         |
| Large chart             | Full-width chart                     |

**My process:**

1. Review desktop design and content hierarchy.
2. Identify elements that cannot fit on smaller screens.
3. Create a responsive proposal.
4. Build a prototype.
5. Review it with design and product.
6. Record approved decisions.
7. Test on actual mobile viewports.
8. Release with responsive acceptance criteria.

Example CSS:

```css
.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 24px;
}

@media (max-width: 640px) {
  .dashboard {
    display: flex;
    flex-direction: column;
  }

  .dashboard-sidebar {
    display: none;
  }

  .dashboard-content {
    width: 100%;
  }
}
```

The hidden sidebar must have an alternative accessible navigation mechanism.

**Senior-level consideration:**

If a deadline is fixed, negotiate scope rather than compromising essential usability, accessibility or security.

## **8. A React dashboard works locally but has poor INP in production. How do you investigate?**

Production performance issue

**Interview answer:**

INP measures responsiveness to user interactions. Poor INP means interactions are taking too long to produce a visible response.

I wouldn't immediately add `useMemo` or `React.memo`. First, I would identify which interaction is slow and what work blocks its response.

**Step 1: Confirm the problem**

Use real-user monitoring to identify:

- Affected routes.
- Browser and device.
- Release version.
- Interaction type.
- INP distribution, especially p75.

INP is a field metric; Lighthouse or a local development test alone cannot establish real-user INP.

**Step 2: Identify the slow interaction**

Examples:

- Filtering 50,000 transactions.
- Rendering a large chart.
- Opening a modal.
- Updating multiple dashboard widgets.
- Processing WebSocket messages.

**Step 3: Inspect the main thread**

Use:

- Chrome Performance panel.
- React DevTools Profiler.
- Long-task observations.
- Browser performance traces.

Possible causes:

| Cause                         | Solution                              |
| ----------------------------- | ------------------------------------- |
| Large list rendering          | Virtualization                        |
| Expensive filtering           | Web Worker or optimized algorithm     |
| Excessive rerenders           | Profile and optimize state boundaries |
| Heavy synchronous computation | Move computation off main thread      |
| Large event handler           | Split or defer noncritical work       |
| Too many updates              | Batch and coalesce updates            |
| Heavy third-party scripts     | Audit, defer or remove                |

Example: defer non-urgent search filtering using a transition.

```typescript
function TransactionSearch({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSearch(value: string) {
    setSearch(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const filtered = transactions.filter((item) =>
    item.title.toLowerCase().includes(
      filter.toLowerCase()
    )
  );

  return (
    <>
      <input
        value={search}
        onChange={(event) =>
          handleSearch(event.target.value)
        }
      />

      {isPending && <span>Updating...</span>}

      <TransactionList transactions={filtered} />
    </>
  );
}
```

For genuinely expensive filtering, a Worker or server-side filtering may be more appropriate. `useTransition` changes scheduling priority; it does not make the computation itself faster.

**Step 4: Verify the fix**

Compare real-user INP before and after the deployment, using comparable traffic and device cohorts.

## **9. A shared design-system package introduces a breaking change. How do you manage migration across teams?**

**Interview answer:**

I treat this as a coordinated dependency migration rather than simply publishing a new package.

Suppose the existing component is:

```typescript
<Button type="primary" />
```

The new API becomes:

```typescript
<Button variant="primary" />
```

This is a breaking change.

**My migration strategy:**

1. Identify all package consumers.
2. Document the breaking changes.
3. Publish a major version.
4. Provide a migration guide.
5. Provide automated codemods where possible.
6. Upgrade applications incrementally.
7. Run tests for every application.
8. Remove compatibility APIs after the migration period.

Example temporary compatibility:

```typescript
type ButtonProps = {
  variant?: "primary" | "secondary";
  type?: "primary" | "secondary";
};

function Button({
  variant,
  type,
}: ButtonProps) {
  const resolvedVariant = variant ?? type ?? "primary";

  return (
    <button className={`button--${resolvedVariant}`}>
      Continue
    </button>
  );
}
```

In a real migration, I'd mark the old prop as deprecated in TypeScript documentation and provide a removal timeline.

**Versioning example:**

```plaintext
v1.4.0  Existing API
   |
v2.0.0  New API + migration guide
   |
   ├── Banking App migrated
   ├── Insurance App migrated
   ├── Wealth App migrated
   └── Admin App migrated
   |
v3.0.0  Deprecated API removed (if justified)
```

**Senior-level consideration:**

Use CI compatibility checks, ownership rules and package changelogs. Don't force every team to upgrade on the same day unless there is a critical security or correctness reason.

## **10. A feature passes unit tests but users cannot complete the workflow. What testing gaps would you investigate?**

**Interview answer:**

Unit tests verify isolated logic. They don't guarantee that the complete user journey works.

I would investigate gaps across component integration, API integration, navigation, persistence and real user interaction.

Example workflow:

```plaintext
Login
  |
  v
Open Dashboard
  |
  v
Select Account
  |
  v
View Transactions
  |
  v
Filter Transactions
  |
  v
Export Report
  |
  v
Download Successful
```

Potential testing gaps:

| Layer          | Possible issue                              |
| -------------- | ------------------------------------------- |
| Unit           | Business logic tested only with ideal input |
| Component      | Interaction between components missing      |
| Integration    | API contract mismatch                       |
| Routing        | Incorrect navigation or redirect            |
| Authentication | Session expires during workflow             |
| State          | Stale or inconsistent data                  |
| Accessibility  | Keyboard user cannot activate a control     |
| Responsive     | CTA inaccessible on mobile                  |
| E2E            | Complete journey not tested                 |
| Production     | Browser-specific issue not reproduced       |

Example Playwright test:

```typescript
test("user can export transaction report", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Password").fill("test-password");

  await page
    .getByRole("button", {
      name: "Sign in",
    })
    .click();

  await page
    .getByRole("link", {
      name: "Transactions",
    })
    .click();

  await page
    .getByRole("button", {
      name: "Export report",
    })
    .click();

  await expect(page.getByText("Report ready")).toBeVisible();
});
```

This example assumes a controlled test environment with a test account and deterministic backend data.

**Senior-level consideration:**

Test both successful and failure paths:

- API unavailable.
- Session expired.
- Empty data.
- Duplicate submission.
- Network interruption.
- Retry.
- Navigation during a pending request.
- User recovery after an error.

A successful button click isn't the same as successful task completion.

# **11. Senior-level summary: What each scenario tests**

| #   | Core engineering skill      | What interviewer evaluates |
| --- | --------------------------- | -------------------------- |
| 1   | Shared component rollout    | Backward compatibility     |
| 2   | Design-system consolidation | Abstraction and governance |
| 3   | Dynamic layouts             | CSS and content resilience |
| 4   | Partial API failure         | Fault isolation            |
| 5   | Shared query cache          | Server-state architecture  |
| 6   | Visual regression           | Test reliability           |
| 7   | Missing mobile design       | Communication and judgment |
| 8   | Poor INP                    | Performance debugging      |
| 9   | Breaking package changes    | Versioning and migration   |
| 10  | Failed user workflow        | End-to-end quality         |

## **12. A practical decision-making framework**

For almost any senior frontend scenario, structure your interview answer around these five questions:

1. **Understand the problem**

   What is failing? Who is affected? What is the business impact?

2. **Identify the root cause**

   Is it architecture, UI, API, state, browser, performance or integration?

3. **Choose the solution**

   Explain why this approach is better than alternatives.

4. **Handle failure cases**

   What happens with concurrency, stale data, network failure or partial success?

5. **Verify the outcome**

   Which automated tests, production metrics and user outcomes prove the fix?

**Interview tip:** Avoid answers that only say "I will use Redux", "I will use React.memo" or "I will write tests." Explain the problem those tools solve, their limitations and how you know the solution worked.

The next useful preparation step is to implement one complete financial dashboard project incorporating these ten scenarios: shared design system, eight independently loading widgets, TanStack Query synchronization, responsive behavior, visual regression tests and production performance monitoring.
