# Approach 4: Zustand

### **Approach 4: Zustand**

A lightweight external store with selector-based subscriptions.

Good for shared client state with relatively little setup.

**Important:** Context, Redux, and Zustand solve different aspects of shared client-state management. None automatically replaces a purpose-built server-state cache.

## **12. How to design scalable enterprise React state management**

Consider an enterprise banking platform with these features:

- Authentication.
- Accounts.
- Payments.
- Transactions.
- Investments.
- Insurance.
- Reports.
- Notifications.
- Administration.

A possible architecture:

```text
src/
│
├── app/
│   ├── App.jsx
│   ├── routes.jsx
│   ├── providers/
│   │   ├── AppProviders.jsx
│   │   ├── QueryProvider.jsx
│   │   └── ThemeProvider.jsx
│   │
│   └── store/
│       ├── index.js
│       └── rootReducer.js
│
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── authSlice.js
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── accountsApi.js
│   │
│   ├── payments/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── paymentSlice.js
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── transactionsApi.js
│   │
│   └── investments/
│       ├── components/
│       ├── hooks/
│       └── investmentsApi.js
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
│
└── infrastructure/
    ├── http/
    ├── logging/
    └── monitoring/
```

This is an example, not a mandatory folder structure.

### **Recommended state ownership**

**Enterprise state architecture**

**Server state**

TanStack Query or RTK Query

Accounts, transactions, portfolio, policies, API caching

**Global client state**

Redux Toolkit or Zustand

Complex workflows, cross-feature client state, shared preferences

**Shared application configuration**

Context API

Theme, locale, stable configuration

**Local component state**

useState / useReducer

Modal, tabs, form interaction, local UI workflows

**Shareable navigation state**

React Router URL / search params

Filters, pagination, selected report, search query

### **Provider composition example**

```js
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { store } from "./store";
import { queryClient } from "./queryClient";

function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );
}

export default AppProviders;
```

You can add theme, router, and other providers according to application needs.

## **13. State normalization in Redux**

In a large enterprise application, the same entity may appear in multiple places.

For example, an account can appear in:

- Account summary.
- Payment form.
- Transaction filters.
- Dashboard widgets.

Duplicating the full account object in multiple state locations can lead to inconsistent data.

### **Non-normalized state**

```js
const state = {
  accountSummary: [
    {
      id: "A1",
      name: "Savings",
      balance: 50000,
    },
  ],

  paymentAccounts: [
    {
      id: "A1",
      name: "Savings",
      balance: 50000,
    },
  ],
};
```

Now imagine the account balance changes.

Both copies must be updated.

### **Normalized state**

```js
const state = {
  accounts: {
    ids: ["A1"],

    entities: {
      A1: {
        id: "A1",
        name: "Savings",
        balance: 50000,
      },
    },
  },
};
```

Now the account exists in one canonical location.

Redux Toolkit provides `createEntityAdapter` to help manage normalized entity collections.

```js
import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

const accountsAdapter = createEntityAdapter();

const accountsSlice = createSlice({
  name: "accounts",

  initialState: accountsAdapter.getInitialState(),

  reducers: {
    setAccounts: accountsAdapter.setAll,
    updateAccount: accountsAdapter.updateOne,
    removeAccount: accountsAdapter.removeOne,
  },
});
```

### **Advantages of normalization**

- Avoid duplicate data.
- Easier updates.
- Consistent entity references.
- Simpler relationships.
- More predictable state structure.

**Senior interview point:** Normalize relational client state when entities are shared across features. For server state, a query cache may already provide a shared source of cached responses; avoid maintaining an unnecessary second copy in Redux.

## **14. How to prevent unnecessary re-renders?**

State management decisions directly affect rendering performance.

### **Problem 1: Selecting the entire Redux store**

Less efficient:

```js
const state = useSelector((state) => state);
```

The component subscribes to the entire state object and can re-render for many unrelated changes.

Better:

```js
const balance = useSelector((state) => state.account.balance);
```

Select only the required data.

### **Problem 2: Zustand selector**

```js
const balance = useAccountStore((state) => state.balance);
```

This subscribes to the selected value. Zustand uses equality checks to determine whether the selection has changed.

### **Problem 3: Context value changes**

Split unrelated contexts where appropriate, and memoize provider values when useful.

### **Problem 4: Large lists**

Use list virtualization when rendering thousands of rows.

Examples:

- TanStack Virtual.
- react-window.

### **Problem 5: Unnecessary global state**

Keep state close to where it is used.

For example, a modal's visibility generally should not live in Redux unless multiple unrelated parts of the application genuinely need to coordinate it.

## **15. Security considerations in enterprise state management**

This is particularly important in banking and insurance applications.

**Never treat frontend state as a security boundary.**

Important rules:

1. Do not store passwords or sensitive authentication secrets in Redux or Zustand.
2. Do not assume hiding a button provides authorization.
3. Enforce permissions on the backend for every protected operation.
4. Be careful when persisting state to localStorage.
5. Avoid logging sensitive payloads in Redux DevTools or application logs.
6. Clear user-specific caches and client state on logout.
7. Avoid putting sensitive information in URLs.
8. Treat API data as untrusted and validate it appropriately.
9. Use secure authentication mechanisms, such as appropriately configured HttpOnly cookies where suitable.
10. Ensure server-side authorization prevents users from accessing another customer's account.

Example: A user changing a Redux value from `role: "customer"` to `role: "admin"` must never grant administrator access.

The backend must independently validate identity and permissions.

## **16. Comparison: All major React state management solutions**

| Solution        | Primary responsibility    | Best use case                   |
| --------------- | ------------------------- | ------------------------------- |
| useState        | Local state               | Modal, input, tabs              |
| useReducer      | Complex local state       | Payment form workflow           |
| Context API     | Shared values             | Theme, locale                   |
| Redux Toolkit   | Global client state       | Complex enterprise workflows    |
| Zustand         | Lightweight global state  | Shared UI/client state          |
| TanStack Query  | Server state              | API caching and synchronization |
| RTK Query       | Server state within Redux | API data in Redux architecture  |
| React Router    | URL state                 | Filters, search, pagination     |
| React Hook Form | Form state                | Large forms and validation      |

## **17. Senior React interview questions and answers**

**Q1. What is the difference between client state and server state?**

Client state belongs to the frontend, whereas server state is owned by the backend and needs fetching, caching, synchronization, and invalidation.

**Q2. When would you use useReducer instead of useState?**

When state transitions are complex, related values change together, or a centralized reducer makes the transition logic easier to test and maintain.

**Q3. Does Context API replace Redux?**

Not completely. Context distributes values through the component tree. Redux provides a more structured global state management architecture, including reducers, middleware, selectors, and DevTools.

**Q4. What is the difference between Redux Toolkit and Zustand?**

Redux Toolkit offers a more standardized action/reducer architecture and a mature ecosystem. Zustand offers a simpler store API with less boilerplate.

**Q5. Why use TanStack Query?**

It manages server state, including API caching, loading, errors, background refetching, mutations, and query invalidation.

**Q6. Can Redux Toolkit and TanStack Query be used together?**

Yes. Redux Toolkit can manage global client state while TanStack Query manages server state.

**Q7. What is cache invalidation?**

It marks cached data as stale so the application can obtain updated data, often after a successful mutation.

**Q8. What is the difference between staleTime and gcTime?**

`staleTime` controls how long data remains fresh. `gcTime` controls how long inactive cached queries remain before being garbage-collected.

**Q9. Why should we normalize Redux state?**

To avoid duplicate entities, simplify updates, and maintain consistent data across features.

**Q10. How would you manage authentication state?**

Use an appropriate authentication architecture, maintain only necessary frontend user/session information, protect routes for UX, and always enforce authentication and authorization on the backend.

**Q11. Should API responses be stored in Redux?**

They can be, but it is often better to use RTK Query or TanStack Query for server state instead of manually duplicating caching and synchronization logic.

**Q12. How do you prevent unnecessary re-renders in a large application?**

Use local state ownership, selective subscriptions, memoization where justified, normalized data, component composition, and profiling.

## **18. Practical architecture decision guide**

Use this as a quick decision-making reference during an interview.

**Choose the best state management solution**

Five real-world architecture decisions

**1. A component needs to open and close a modal.**

useState

Redux Toolkit

TanStack Query

**Correct**

Modal visibility is local UI state.

**2. A multi-step payment form has complex transitions and validation status.**

Context only

useReducer or React Hook Form

TanStack Query

**Correct**

Complex form transitions belong in a form/state management solution.

**3. Multiple features need to access and update shared client-side workflow state.**

Redux Toolkit or Zustand

useEffect only

useMemo

**Correct answer: Redux Toolkit or Zustand**

A shared client-state store is appropriate.

**4. The dashboard needs cached account data, background refetching, and invalidation.**

useState only

Context API

TanStack Query or RTK Query

**Correct answer: TanStack Query or RTK Query**

This is server-state management.

**5. Users need to bookmark a filtered transaction page with a shareable URL.**

URL search parameters

Redux only

useRef

**Correct answer: URL search parameters**

Shareable navigation state belongs in the URL.
