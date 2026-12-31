# **React Enterprise State Management Architecture**

**Topics:** Redux Toolkit, Context API, Zustand, TanStack Query, Server State vs Client State, Caching, Data Normalization, and Cross-Feature State Management.

State management is one of the most important architectural decisions in a large React application.

In a small React application, `useState` and `useContext` may be sufficient. But in an enterprise application with multiple business features, API integrations, authentication, shared data, caching, and complex workflows, managing state becomes more challenging.

Consider an enterprise banking application:

- Accounts: account details, balances, selected account.
- Payments: payment forms, beneficiaries, transaction status.
- Investments: portfolio, holdings, investment history.
- Insurance: policy details and claims.
- Authentication: user session and permissions.
- Dashboard: consolidated information from multiple features.

The main architectural question is:

**Where should each piece of state live, who owns it, how should it be updated, and how should other components access it?**

## **1. What is state management?**

State is data that determines what a React application displays or how it behaves.

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

Here, `count` is component state.

In enterprise applications, state can include:

| State                | Example                               |
| -------------------- | ------------------------------------- |
| UI state             | Modal open, selected tab              |
| Form state           | Payment amount, beneficiary           |
| Client state         | Selected account, preferences         |
| Server state         | Account balances, transaction history |
| Authentication state | Logged-in user, permissions           |
| URL state            | Search, filters, pagination           |
| Persistent state     | Theme, language preference            |

Not all state should be managed by the same tool.

## **2. Types of state in React applications**

Understanding state categories is the foundation of enterprise state management.

### **A. Local component state**

State used by one component.

Examples:

- Dropdown visibility.
- Modal visibility.
- Input value.
- Expanded accordion.

```jsx
function PaymentModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Make Payment
      </button>

      {isOpen && <div>Payment Modal</div>}
    </>
  );
}
```

Recommended tool: `useState` or `useReducer`.

### **B. Global client state**

State shared across multiple components or features.

Examples:

- Selected account.
- Theme.
- User preferences.
- Global notification state.
- Application-level UI settings.

Recommended tools:

- Context API.
- Redux Toolkit.
- Zustand.

### **C. Server state**

Data owned by a backend and retrieved through APIs.

Examples:

- Account balances.
- Transaction history.
- Customer profiles.
- Investment portfolios.
- Insurance policies.

Recommended tool: TanStack Query or a similar server-state library.

### **D. URL state**

State that should be represented in the browser URL.

Examples:

- Search keywords.
- Current page.
- Selected filter.
- Sort order.
- Active report period.

Recommended tool: React Router's `useSearchParams`.

### **E. Form state**

State associated with complex forms.

Examples:

- Payment form values.
- Validation errors.
- Dirty fields.
- Submission status.
- Multi-step form progress.

Recommended tools: React Hook Form or Formik.

### **State category comparison**

| State category | Example                 | Recommended solution |
| -------------- | ----------------------- | -------------------- |
| Local UI       | Modal open              | useState             |
| Complex local  | Multi-step workflow     | useReducer           |
| Global client  | Theme, preferences      | Context / Zustand    |
| Complex global | Cross-feature workflows | Redux Toolkit        |
| Server         | Account details         | TanStack Query       |
| URL            | Filters and pagination  | React Router         |
| Form           | Payment validation      | React Hook Form      |

**Important:** Redux Toolkit can manage server data, but a dedicated server-state tool such as TanStack Query often provides better caching, synchronization, and request lifecycle management.

## **3. Server state vs Client state**

This distinction is extremely important in senior React interviews.

### **Client state**

Client state is owned and managed by the frontend application.

Examples:

```js
const selectedAccount = "ACC-101";

const isPaymentModalOpen = true;

const theme = "dark";
```

Characteristics:

- Created or changed by user interaction.
- Usually available in the browser.
- Does not necessarily require an API.
- Often has a straightforward lifecycle.
- Can be persisted if necessary.

### **Server state**

Server state is owned by the backend and synchronized with the frontend.

Example:

```json
{
  "accountId": "ACC-101",
  "accountName": "Savings Account",
  "balance": 125000,
  "currency": "INR"
}
```

Characteristics:

- Retrieved from APIs.
- Can become stale.
- May be shared by multiple users or systems.
- Requires caching and revalidation.
- May be updated by another user or backend process.
- Requires loading, error, retry and synchronization handling.

### **Key differences**

| Client state                | Server state             |
| --------------------------- | ------------------------ |
| Owned by frontend           | Owned by backend         |
| Local application updates   | API-based updates        |
| Usually synchronous updates | Often asynchronous       |
| No network required         | Network usually required |
| Can be persisted locally    | Usually cached locally   |
| Example: selected tab       | Example: account balance |

### **Real-world example**

Suppose the user opens the Payments page.

The application needs:

1. Selected account — client state.
2. Beneficiary list — server state.
3. Payment amount — form state.
4. Payment history — server state.
5. Current filter — URL state.
6. Confirmation modal visibility — local UI state.

Putting all six into Redux would be possible, but it may not be the best architecture.

A better architecture assigns each state to the tool designed for its lifecycle.

## **4. React state management ecosystem**

The main tools solve different problems.

## **Enterprise state management layers**

**React components**

Pages · Forms · Widgets · Layouts

**Client state**

Redux Toolkit · Zustand · Context

**Server state**

TanStack Query

**Form state**

React Hook Form

**URL state**

React Router

**Backend APIs**

Source of truth for business data

A useful architectural principle is:

**Use the smallest state-management solution that satisfies the state-sharing and lifecycle requirements.**

## **5. Context API**

React Context allows components to access shared values without passing props through every intermediate component.

This solves the problem known as prop drilling.

### **A. Problem: Prop drilling**

Imagine the component hierarchy:

```text
App
 └── Dashboard
      └── AccountLayout
           └── AccountHeader
                └── UserProfile
```

Suppose `App` has the logged-in user information, but `UserProfile` needs it.

Without Context, the user object may need to be passed through every intermediate component.

```jsx
function App() {
  const user = {
    name: "Sudhir",
    role: "Customer"
  };

  return <Dashboard user={user} />;
}

function Dashboard({ user }) {
  return <AccountLayout user={user} />;
}

function AccountLayout({ user }) {
  return <AccountHeader user={user} />;
}

function AccountHeader({ user }) {
  return <UserProfile user={user} />;
}

function UserProfile({ user }) {
  return <h2>{user.name}</h2>;
}
```

This becomes difficult to maintain as the component hierarchy grows.

### **B. Solve prop drilling with Context API**

Create a Context:

```jsx
import {
  createContext,
  useContext
} from "react";

const UserContext = createContext(null);

function UserProvider({ children }) {
  const user = {
    name: "Sudhir",
    role: "Customer"
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error(
      "useUser must be used inside UserProvider"
    );
  }

  return context;
}
```

Consume it from any descendant:

```js
function UserProfile() {
  const user = useUser();

  return <h2>{user.name}</h2>;
}
```

Wrap the application:

```jsx
function App() {
  return (
    <UserProvider>
      <Dashboard />
    </UserProvider>
  );
}
```

Now intermediate components do not need to pass the user object.

### **C. Context API with state updates**

Context can also distribute state and update functions.

```jsx
import {
  createContext,
  useContext,
  useState
} from "react";

const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeSwitcher() {
  const { theme, toggleTheme } =
    useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

### **D. Context API performance considerations**

Context is useful, but it has an important performance characteristic.

When the provider's value changes, components consuming that Context are scheduled to update.

For example:

```text
<UserContext.Provider
  value={{ user, setUser }}
>
  {children}
</UserContext.Provider>
```

This creates a new object on every provider render. It can cause unnecessary Context updates.

One improvement is to memoize the value:

```js
import { useMemo } from "react";

const value = useMemo(
  () => ({
    user,
    setUser
  }),
  [user]
);
```

However, `useMemo` does not turn Context into a selector-based state store. Components consuming the Context still update when its value changes.

### **E. Split Context by responsibility**

Avoid putting every application state into one giant Context.

Instead:

```text
providers/
├── AuthProvider.jsx
├── ThemeProvider.jsx
├── NotificationProvider.jsx
└── PreferencesProvider.jsx
```

This separates unrelated state and makes ownership clearer.

**When to use Context API**

- Theme.
- Locale.
- Authentication session information.
- Small shared UI settings.
- Dependency injection for services.
- Stable application configuration.

**When not to use it as the default**

- Large, frequently updated state trees.
- Complex state transitions across many features.
- State requiring advanced selectors and middleware.
- Server data requiring caching and synchronization.

## **6. Redux Toolkit**

Redux Toolkit is the recommended way to write Redux applications.

Redux Toolkit simplifies Redux by providing:

- `configureStore`.
- `createSlice`.
- `createAsyncThunk`.
- RTK Query.
- Middleware configuration.
- DevTools integration.
- Immer-powered immutable update logic.

### **A. Traditional Redux vs Redux Toolkit**

Traditional Redux typically requires separate action types, action creators and reducers.

For example:

```js
const INCREMENT = "INCREMENT";

function increment() {
  return {
    type: INCREMENT
  };
}

function counterReducer(state = 0, action) {
  switch (action.type) {
    case INCREMENT:
      return state + 1;

    default:
      return state;
  }
}
```

Redux Toolkit reduces this boilerplate.

### **B. Redux Toolkit architecture**

```text
Redux Store
    |
    ├── Auth Slice
    |
    ├── Account Slice
    |
    ├── Payment Slice
    |
    ├── Notification Slice
    |
    └── User Preferences Slice
```

Each slice owns a particular part of the application state.

### **C. Install Redux Toolkit**

```bash
npm install @reduxjs/toolkit react-redux
```

### **D. Create a Redux slice**

`features/accounts/accountSlice.js`

```js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedAccountId: null,
  accounts: [],
  status: "idle"
};

const accountSlice = createSlice({
  name: "accounts",

  initialState,

  reducers: {
    setSelectedAccount(state, action) {
      state.selectedAccountId = action.payload;
    },

    setAccounts(state, action) {
      state.accounts = action.payload;
    },

    clearAccounts(state) {
      state.accounts = [];
      state.selectedAccountId = null;
    }
  }
});

export const {
  setSelectedAccount,
  setAccounts,
  clearAccounts
} = accountSlice.actions;

export default accountSlice.reducer;
```

Notice this code:

```text
state.selectedAccountId = action.payload;
```

It looks like direct mutation.

However, Redux Toolkit uses Immer internally to produce an immutable state update. It is safe to write reducer logic in this style.

### **E. Configure the Redux store**

`app/store.js`

```js
import { configureStore } from "@reduxjs/toolkit";

import accountReducer from
  "../features/accounts/accountSlice";

const store = configureStore({
  reducer: {
    accounts: accountReducer
  }
});

export default store;
```

### **F. Provide the store to React**

`main.jsx`

```jsx
import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";

import App from "./App";
import store from "./app/store";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

### **G. Read state with **`useSelector`

```js
import { useSelector } from "react-redux";

function AccountSummary() {
  const selectedAccountId = useSelector(
    (state) => state.accounts.selectedAccountId
  );

  return (
    <h2>Selected account: {selectedAccountId}</h2>
  );
}
```

### **H. Update state with **`useDispatch`

```jsx
import { useDispatch } from "react-redux";

import {
  setSelectedAccount
} from "./accountSlice";

function AccountSelector() {
  const dispatch = useDispatch();

  return (
    <button
      onClick={() =>
        dispatch(setSelectedAccount("ACC-101"))
      }
    >
      Select Account
    </button>
  );
}
```

### **Redux data flow**

**React Component**

User interaction

**dispatch(action)**

Send an action to the store

**Reducer**

Calculate the next state

**Redux Store**

Store updated state

**useSelector**

Read selected state and update UI

### **I. Asynchronous API calls with **`createAsyncThunk`

Suppose the Accounts page needs to retrieve account information from a backend API.

```js
import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";

export const fetchAccounts = createAsyncThunk(
  "accounts/fetchAccounts",

  async (_, { rejectWithValue, signal }) => {
    try {
      const response = await fetch(
        "/api/accounts",
        { signal }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch accounts");
      }

      return await response.json();
    } catch (error) {
      if (error.name === "AbortError") {
        throw error;
      }

      return rejectWithValue(error.message);
    }
  }
);

const accountSlice = createSlice({
  name: "accounts",

  initialState: {
    data: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })

      .addCase(fetchAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || action.error.message;
      });
  }
});
```

Dispatch it from a component:

```jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchAccounts } from "./accountSlice";

function AccountsPage() {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector(
    (state) => state.accounts
  );

  useEffect(() => {
    const request = dispatch(fetchAccounts());

    return () => {
      request.abort();
    };
  }, [dispatch]);

  if (loading) return <p>Loading accounts...</p>;

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {data.map((account) => (
        <li key={account.id}>
          {account.accountName}
        </li>
      ))}
    </ul>
  );
}
```

`createAsyncThunk` automatically generates pending, fulfilled and rejected lifecycle actions.

It is useful for asynchronous workflows, but it does not automatically provide all the caching and query lifecycle features of a dedicated server-state library.

### **J. Redux Toolkit selectors**

Selectors provide a clean way to read derived data.

```js
import { createSelector } from "@reduxjs/toolkit";

const selectAccounts = (state) =>
  state.accounts.data;

export const selectTotalBalance = createSelector(
  [selectAccounts],

  (accounts) =>
    accounts.reduce(
      (total, account) => total + account.balance,
      0
    )
);
```

Use it:

```js
const totalBalance = useSelector(selectTotalBalance);
```

Memoized selectors can avoid unnecessary recalculation when their input references have not changed.

For financial applications, ensure calculations use an appropriate decimal or integer-minor-unit representation rather than assuming JavaScript floating-point addition is exact.

## **7. RTK Query**

RTK Query is part of Redux Toolkit and is designed for API data fetching and caching.

It provides:

- API request handling.
- Cache management.
- Query deduplication.
- Loading and error states.
- Cache invalidation.
- Automatic re-fetching.
- Mutation support.
- Generated React hooks.

### **A. Create an API service**

`services/accountApi.js`

```js
import {
  createApi,
  fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

export const accountApi = createApi({
  reducerPath: "accountApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api"
  }),

  tagTypes: ["Account"],

  endpoints: (builder) => ({
    getAccounts: builder.query({
      query: () => "/accounts",

      providesTags: ["Account"]
    }),

    getAccountById: builder.query({
      query: (accountId) => `/accounts/${accountId}`,

      providesTags: (result, error, accountId) => [
        { type: "Account", id: accountId }
      ]
    }),

    updateAccount: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/accounts/${id}`,
        method: "PATCH",
        body
      }),

      invalidatesTags: (result, error, { id }) => [
        { type: "Account", id },
        "Account"
      ]
    })
  })
});

export const {
  useGetAccountsQuery,
  useGetAccountByIdQuery,
  useUpdateAccountMutation
} = accountApi;
```

### **B. Add API middleware and reducer**

```js
import { configureStore } from "@reduxjs/toolkit";

import { accountApi } from "./services/accountApi";

export const store = configureStore({
  reducer: {
    [accountApi.reducerPath]: accountApi.reducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      accountApi.middleware
    )
});
```

### **C. Consume the API hook**

```jsx
import { useGetAccountsQuery } from "./accountApi";

function AccountsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch
  } = useGetAccountsQuery();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return (
      <div>
        <p>Unable to load accounts.</p>
        <button onClick={refetch}>Retry</button>
      </div>
    );
  }

  return (
    <ul>
      {data?.map((account) => (
        <li key={account.id}>
          {account.accountName}
        </li>
      ))}
    </ul>
  );
}
```

### **RTK Query vs Redux **`createAsyncThunk`

| Feature                   | createAsyncThunk             | RTK Query         |
| ------------------------- | ---------------------------- | ----------------- |
| Async workflows           | Yes                          | API-focused       |
| Loading and error states  | Manually managed in reducers | Generated         |
| API caching               | Must implement               | Built in          |
| Request deduplication     | Must implement               | Built in          |
| Cache invalidation        | Must implement               | Tags              |
| Generated query hooks     | No                           | Yes               |
| Custom business workflows | Very flexible                | More API-oriented |

**When to choose RTK Query:** When your application already uses Redux Toolkit and you want its integrated API data-fetching and caching solution.

## **8. Zustand**

Zustand is a lightweight state-management library for React.

It provides a simple store without requiring Redux-style reducers, actions, and provider configuration for ordinary usage.

### **A. Install Zustand**

```bash
npm install zustand
```

### **B. Create a Zustand store**

`stores/accountStore.js`

```js
import { create } from "zustand";

export const useAccountStore = create((set) => ({
  selectedAccountId: null,

  accounts: [],

  setSelectedAccount: (accountId) =>
    set({
      selectedAccountId: accountId
    }),

  setAccounts: (accounts) =>
    set({
      accounts
    }),

  clearAccounts: () =>
    set({
      accounts: [],
      selectedAccountId: null
    })
}));
```

### **C. Consume the store**

```jsx
import { useAccountStore } from "./accountStore";

function AccountSelector() {
  const selectedAccountId = useAccountStore(
    (state) => state.selectedAccountId
  );

  const setSelectedAccount = useAccountStore(
    (state) => state.setSelectedAccount
  );

  return (
    <button
      onClick={() =>
        setSelectedAccount("ACC-101")
      }
    >
      Selected: {selectedAccountId || "None"}
    </button>
  );
}
```

The selector allows a component to subscribe to the specific piece of state it needs.

### **D. Zustand with asynchronous operations**

Zustand can also handle asynchronous actions.

```js
import { create } from "zustand";

export const useAccountStore = create((set) => ({
  accounts: [],
  loading: false,
  error: null,

  fetchAccounts: async () => {
    set({
      loading: true,
      error: null
    });

    try {
      const response = await fetch("/api/accounts");

      if (!response.ok) {
        throw new Error("Failed to fetch accounts");
      }

      const data = await response.json();

      set({
        accounts: data,
        loading: false
      });
    } catch (error) {
      set({
        loading: false,
        error: error.message
      });
    }
  }
}));
```

Consume it:

```jsx
function AccountsPage() {
  const accounts = useAccountStore(
    (state) => state.accounts
  );

  const loading = useAccountStore(
    (state) => state.loading
  );

  const fetchAccounts = useAccountStore(
    (state) => state.fetchAccounts
  );

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {accounts.map((account) => (
        <li key={account.id}>
          {account.accountName}
        </li>
      ))}
    </ul>
  );
}
```

This is possible, but for production server data, TanStack Query usually provides more complete caching, request lifecycle and synchronization capabilities.

### **E. Zustand with slices**

For larger applications, organize a store into slices.

```js
const createAccountSlice = (set) => ({
  selectedAccountId: null,

  setSelectedAccount: (id) =>
    set({ selectedAccountId: id })
});

const createNotificationSlice = (set) => ({
  notifications: [],

  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        notification
      ]
    }))
});
```

Combine the slices:

```js
import { create } from "zustand";

export const useAppStore = create((...args) => ({
  ...createAccountSlice(...args),
  ...createNotificationSlice(...args)
}));
```

### **F. Zustand persistence**

Zustand supports persistence middleware.

```js
import { create } from "zustand";

import { persist } from "zustand/middleware";

export const usePreferencesStore = create(
  persist(
    (set) => ({
      theme: "light",

      setTheme: (theme) => set({ theme })
    }),

    {
      name: "user-preferences"
    }
  )
);
```

By default, this persistence middleware uses browser storage (typically `localStorage`).

Use persistence carefully. Do not persist access tokens, refresh tokens, sensitive financial records or other confidential information in browser storage merely for convenience.

### **Zustand strengths**

- Simple API.
- Minimal boilerplate.
- Selective subscriptions.
- No mandatory Provider wrapper.
- Suitable for shared client-side state.
- Supports middleware and persistence.

### **Zustand limitations**

- Requires store design and ownership conventions as the application grows.
- Cross-feature state can become tightly coupled.
- Server-state caching still needs a deliberate strategy.
- Persistence and asynchronous workflows need careful design.

## **9. TanStack Query (React Query)**

TanStack Query is a library designed to manage server state.

It helps React applications retrieve, cache, synchronize and update API data.

This is particularly useful in enterprise applications where multiple components need the same backend data.

### **A. Why do we need TanStack Query?**

Suppose three components need account information:

```text
Dashboard
    |
    ├── AccountSummary
    |
    ├── AccountBalance
    |
    └── RecentTransactions
```

Without a caching solution, each component might independently call the same API.

Potential problems:

- Duplicate network requests.
- Repeated loading states.
- Stale data.
- Manual cache synchronization.
- Complex API lifecycle handling.

TanStack Query addresses these concerns.

### **B. Install TanStack Query**

```bash
npm install @tanstack/react-query
```

### **C. Configure QueryClient**

`main.jsx`

```jsx
import React from "react";
import ReactDOM from "react-dom/client";

import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

import App from "./App";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: true
    }
  }
});

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

Important configuration:

| Option                 | Meaning                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `staleTime`            | How long query data is considered fresh                             |
| `gcTime`               | How long inactive cached data is retained before garbage collection |
| `retry`                | Number of retry attempts                                            |
| `refetchOnWindowFocus` | Whether stale queries refetch when the window regains focus         |

Note that stale data can remain available in the cache while a background refetch is happening.

### **D. Fetch data with **`useQuery`

```js
import { useQuery } from "@tanstack/react-query";

async function fetchAccounts({ signal }) {
  const response = await fetch("/api/accounts", {
    signal
  });

  if (!response.ok) {
    throw new Error("Unable to fetch accounts");
  }

  return response.json();
}

function AccountsPage() {
  const {
    data,
    isLoading,
    isFetching,
    isError,
    error
  } = useQuery({
    queryKey: ["accounts"],
    queryFn: fetchAccounts
  });

  if (isLoading) {
    return <p>Loading accounts...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      {isFetching && <small>Refreshing...</small>}

      {data.map((account) => (
        <p key={account.id}>
          {account.accountName}
        </p>
      ))}
    </div>
  );
}
```

### **E. Understanding query keys**

Query keys identify cached data.

```text
["accounts"]

["accounts", accountId]

["transactions", accountId]

["transactions", accountId, { page: 1 }]

["transactions", accountId, { page: 2 }]
```

These are different cache entries.

For example:

```js
const { data } = useQuery({
  queryKey: ["account", accountId],

  queryFn: () => fetchAccount(accountId),

  enabled: Boolean(accountId)
});
```

When `accountId` changes, TanStack Query identifies the corresponding query cache entry.

**Important:** Query keys should include all variables that affect the result. Do not reuse one key for different filters, customers or account identifiers.

### **F. Dependent queries**

Suppose the application first retrieves a customer ID and then retrieves the customer's accounts.

```js
const { data: customer } = useQuery({
  queryKey: ["customer"],

  queryFn: fetchCustomer
});

const { data: accounts } = useQuery({
  queryKey: ["accounts", customer?.id],

  queryFn: () => fetchAccounts(customer.id),

  enabled: Boolean(customer?.id)
});
```

The accounts request starts only after the customer ID is available.

### **G. Mutations with **`useMutation`

Suppose the user updates an account nickname.

```jsx
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

async function updateAccount(payload) {
  const response = await fetch(
    `/api/accounts/${payload.id}`,
    {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        nickname: payload.nickname
      })
    }
  );

  if (!response.ok) {
    throw new Error("Unable to update account");
  }

  return response.json();
}

function AccountEditor() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateAccount,

    onSuccess: (updatedAccount) => {
      queryClient.invalidateQueries({
        queryKey: ["accounts"]
      });

      queryClient.setQueryData(
        ["account", updatedAccount.id],
        updatedAccount
      );
    }
  });

  const handleUpdate = () => {
    mutation.mutate({
      id: "ACC-101",
      nickname: "Primary Savings"
    });
  };

  return (
    <button
      onClick={handleUpdate}
      disabled={mutation.isPending}
    >
      {mutation.isPending
        ? "Updating..."
        : "Update Account"}
    </button>
  );
}
```

### **H. Cache invalidation**

After updating server data, related queries may need to be refreshed.

```text
queryClient.invalidateQueries({
  queryKey: ["accounts"]
});
```

This marks matching cached queries as stale and normally triggers refetching for active queries.

For example:

```text
Update Account
      |
      v
Mutation succeeds
      |
      v
Invalidate accounts query
      |
      v
Active account queries refetch
      |
      v
UI displays updated information
```

### **I. Optimistic updates**

An optimistic update changes the UI before the server confirms the operation.

Example: adding a beneficiary to a list.

```js
const mutation = useMutation({
  mutationFn: addBeneficiary,

  onMutate: async (newBeneficiary) => {
    await queryClient.cancelQueries({
      queryKey: ["beneficiaries"]
    });

    const previous = queryClient.getQueryData([
      "beneficiaries"
    ]);

    queryClient.setQueryData(
      ["beneficiaries"],
      (old = []) => [...old, newBeneficiary]
    );

    return {
      previous
    };
  },

  onError: (error, newBeneficiary, context) => {
    queryClient.setQueryData(
      ["beneficiaries"],
      context?.previous
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["beneficiaries"]
    });
  }
});
```

Optimistic updates improve perceived responsiveness, but they need rollback handling.

For high-risk financial actions such as payments and transfers, do not assume that an optimistic UI update means the transaction succeeded. The backend's confirmed transaction status must remain authoritative.

## **10. TanStack Query caching architecture**

Caching is one of the most important enterprise state-management topics.

Without caching, every component may request the same data repeatedly.

With caching, multiple components can reuse a query result.

### **Example**

```text
Dashboard
    |
    ├── AccountSummary
    |
    ├── AccountBalance
    |
    └── RecentTransactions
             |
             v
       Query Cache
             |
             v
        Backend API
```

When components use the same query key and compatible query function, they can share the same cached query state and avoid redundant simultaneous requests.

### **Important caching concepts**

| Concept            | Explanation                                       |
| ------------------ | ------------------------------------------------- |
| Query key          | Unique identifier for cached data                 |
| Cache              | Stored query results                              |
| Fresh data         | Data within its `staleTime`                       |
| Stale data         | Data eligible for refetching                      |
| Refetch            | Retrieve updated data                             |
| Invalidation       | Mark cached data stale                            |
| Garbage collection | Remove inactive cached data after `gcTime`        |
| Prefetching        | Load data before it is needed                     |
| Deduplication      | Reuse an in-flight query rather than duplicate it |

### **Understanding **`staleTime`** vs **`gcTime`

These are frequently asked interview questions.

Suppose:

```js
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000
    }
  }
});
```

- `staleTime`: Data is considered fresh for one minute after it is updated.
- `gcTime`: Once a query becomes inactive, its cached data can remain for five minutes before being garbage-collected.

These settings have different purposes.

**Example query lifecycle**

1. **Query succeeds**

   Data is placed in the cache.
2. **First minute**

   Data is considered fresh.
3. **After one minute**

   Data becomes stale and can be refetched under the configured triggers.
4. **Component unmounts**

   Query becomes inactive if no other observer uses it.
5. **After five inactive minutes**

   Cached query data is eligible for garbage collection.

### **Prefetching**

You can fetch data before the user opens a page.

```text
await queryClient.prefetchQuery({
  queryKey: ["accounts"],

  queryFn: fetchAccounts
});
```

This is useful when the application can predict the user's next navigation.

### **Cache invalidation strategy**

Suppose a payment completes.

The payment may affect:

- Account balance.
- Recent transactions.
- Dashboard summary.
- Payment history.

A centralized invalidation strategy can update the relevant query data.

```text
queryClient.invalidateQueries({
  queryKey: ["accounts"]
});

queryClient.invalidateQueries({
  queryKey: ["transactions"]
});

queryClient.invalidateQueries({
  queryKey: ["dashboard"]
});
```

For a large application, define query keys centrally instead of scattering strings throughout feature components.

Example:

```js
export const queryKeys = {
  accounts: {
    all: ["accounts"],

    detail: (id) => ["accounts", id]
  },

  transactions: {
    all: ["transactions"],

    byAccount: (accountId) => [
      "transactions",
      accountId
    ]
  }
};
```

## **11. Redux Toolkit vs Zustand vs Context API vs TanStack Query**

This is a very common senior React interview comparison.

| Feature         | Redux Toolkit            | Zustand                          | Context API                 | TanStack Query                        |
| --------------- | ------------------------ | -------------------------------- | --------------------------- | ------------------------------------- |
| Main purpose    | Structured client state  | Lightweight client state         | Distribute shared values    | Server state                          |
| Boilerplate     | Moderate                 | Low                              | Low initially               | Low for API queries                   |
| Global state    | Yes                      | Yes                              | Yes                         | Server cache                          |
| Selectors       | Yes                      | Yes                              | No built-in selector API    | Query keys                            |
| Async workflows | Thunks / middleware      | Store actions                    | Manual                      | Query/mutation lifecycle              |
| API caching     | RTK Query                | Manual or integrate another tool | Manual                      | Built in                              |
| Middleware      | Extensive ecosystem      | Middleware available             | No Redux-style middleware   | Query lifecycle callbacks and plugins |
| DevTools        | Redux DevTools           | DevTools middleware              | React DevTools              | Query Devtools                        |
| Best use        | Complex client workflows | Simple shared client state       | Stable shared configuration | API data                              |

### **Which one should you choose?**

**Use Redux Toolkit when:**

- Many features share complex client state.
- You need predictable transitions and middleware.
- You have complicated workflows.
- Your organization needs standardized state conventions.
- You want RTK Query integrated with Redux.

**Use Zustand when:**

- You need a lightweight global store.
- State updates are relatively straightforward.
- You want selective subscriptions.
- You don't need a large Redux architecture.

**Use Context API when:**

- Sharing theme, locale, configuration or similar values.
- State changes are relatively infrequent.
- You need dependency injection.

**Use TanStack Query when:**

- Fetching backend data.
- Caching API results.
- Synchronizing server state.
- Managing queries and mutations.
- Handling invalidation and refetching.

### **Can Redux Toolkit and TanStack Query be used together?**

Yes, but choose clear responsibilities.

Example:

```text
React Application
│
├── Redux Toolkit
│   ├── Selected Account
│   ├── User Preferences
│   └── Workflow State
│
├── TanStack Query
│   ├── Account API Data
│   ├── Transaction API Data
│   └── Investment API Data
│
├── React Hook Form
│   └── Payment Form
│
└── React Router
    └── Search / Filter / Pagination
```

Avoid storing the same server data independently in both Redux and TanStack Query unless there is a deliberate reason. Two competing copies of the same data can become inconsistent.

## **12. State normalization**

State normalization means storing related entities in a structured way to avoid duplication and simplify updates.

This is particularly important in large applications with accounts, customers, transactions, beneficiaries and investments.

### **A. Problem: Nested and duplicated state**

Suppose the API returns:

```json
{
  "accounts": [
    {
      "id": "ACC-101",
      "name": "Savings",
      "customer": {
        "id": "CUST-1",
        "name": "John"
      }
    },
    {
      "id": "ACC-102",
      "name": "Current",
      "customer": {
        "id": "CUST-1",
        "name": "John"
      }
    }
  ]
}
```

The customer information is duplicated.

If the customer's name changes, multiple nested objects may need to be updated.

### **B. Normalized state structure**

Store entities by ID and keep relationships using IDs.

```js
const state = {
  customers: {
    byId: {
      "CUST-1": {
        id: "CUST-1",
        name: "John"
      }
    },

    allIds: ["CUST-1"]
  },

  accounts: {
    byId: {
      "ACC-101": {
        id: "ACC-101",
        name: "Savings",
        customerId: "CUST-1"
      },

      "ACC-102": {
        id: "ACC-102",
        name: "Current",
        customerId: "CUST-1"
      }
    },

    allIds: ["ACC-101", "ACC-102"]
  }
};
```

### **Benefits**

- Avoid duplicate records.
- Update entities by ID.
- Simplify relationships.
- Improve selector design.
- Reduce deeply nested updates.
- Make entity lookups efficient.

### **C. Normalization with Redux Toolkit**

Redux Toolkit provides `createEntityAdapter` to manage normalized entity collections.

```js
import {
  createEntityAdapter,
  createSlice
} from "@reduxjs/toolkit";

const accountsAdapter = createEntityAdapter({
  selectId: (account) => account.id,

  sortComparer: (a, b) =>
    a.accountName.localeCompare(b.accountName)
});

const initialState = accountsAdapter.getInitialState({
  selectedAccountId: null,
  loading: false
});

const accountsSlice = createSlice({
  name: "accounts",

  initialState,

  reducers: {
    setAccounts: accountsAdapter.setAll,

    addAccount: accountsAdapter.addOne,

    updateAccount: accountsAdapter.updateOne,

    removeAccount: accountsAdapter.removeOne,

    setSelectedAccount(state, action) {
      state.selectedAccountId = action.payload;
    }
  }
});

export const {
  setAccounts,
  addAccount,
  updateAccount,
  removeAccount,
  setSelectedAccount
} = accountsSlice.actions;

export default accountsSlice.reducer;
```

Generate selectors:

```js
export const accountSelectors =
  accountsAdapter.getSelectors(
    (state) => state.accounts
  );
```

Use them:

```js
const accounts = useSelector(
  accountSelectors.selectAll
);

const account = useSelector((state) =>
  accountSelectors.selectById(state, "ACC-101")
);
```

### **When should you normalize state?**

Use normalization when:

- Multiple features reference the same entities.
- Entity collections are large.
- Records are frequently updated individually.
- Nested duplication creates consistency problems.
- Complex relationships exist between entities.

Normalization is not mandatory for every API response. For simple, isolated query results, keeping the response structure intact may be easier.

## **13. Cross-feature state management**

Cross-feature state is information needed by multiple application features.

Consider a banking application:

```text
Accounts Feature
       |
       | selectedAccountId
       v
Payments Feature
       |
       | paymentCompleted
       v
Transactions Feature
       |
       | transaction information
       v
Dashboard Feature
```

The challenge is deciding where shared state should live.

### **Example: Selected account**

The selected account may be required by:

- Accounts page.
- Payments page.
- Transactions page.
- Dashboard page.

One option is Redux Toolkit.

```js
const initialState = {
  selectedAccountId: null
};
```

The Accounts feature dispatches:

```text
dispatch(
  setSelectedAccount("ACC-101")
);
```

The Payments feature reads:

```js
const selectedAccountId = useSelector(
  (state) => state.accounts.selectedAccountId
);
```

The Transactions feature can use the same selector.

### **But should the entire account object be stored globally?**

Usually, storing only the selected account ID is a better approach than duplicating the full account object in multiple places.

Why?

- The ID is small and stable.
- The full account data can be retrieved from its server-state cache.
- There is less duplicated data.
- The backend remains the source of truth.

For example:

```js
const selectedAccountId = useSelector(
  (state) => state.accounts.selectedAccountId
);

const { data: account } = useQuery({
  queryKey: ["account", selectedAccountId],

  queryFn: () => fetchAccount(selectedAccountId),

  enabled: Boolean(selectedAccountId)
});
```

### **Cross-feature communication alternatives**

| Requirement                      | Preferred solution                 |
| -------------------------------- | ---------------------------------- |
| Selected account across pages    | Shared client state or URL         |
| Account details                  | TanStack Query                     |
| Payment completed notification   | Event or shared notification state |
| Current user permissions         | Authentication context/store       |
| Search filters                   | URL query parameters               |
| Form values                      | Form library                       |
| Feature-specific temporary state | Local state                        |
| Backend transaction status       | Server state                       |

### **Architecture principle**

A feature should not directly depend on another feature's internal implementation.

Instead, expose a public interface.

Example:

```text
features/
│
├── accounts/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── index.js
│
├── payments/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── index.js
│
└── transactions/
    ├── components/
    ├── hooks/
    ├── services/
    └── index.js
```

The Accounts feature can expose a public hook:

```text
export {
  useSelectedAccount
} from "./hooks/useSelectedAccount";
```

Other features consume the public API rather than importing internal implementation files.

## **14. State management in Micro Frontend Architecture**

This connects directly with the previous Micro Frontend topic.

Suppose the banking platform has separate frontend applications:

```text
Application Shell
│
├── Accounts MFE
├── Payments MFE
├── Investments MFE
└── Insurance MFE
```

Each micro frontend may have its own state store.

### **Recommended ownership model**

| State                      | Owner                               |
| -------------------------- | ----------------------------------- |
| Global theme               | Shell                               |
| Current application locale | Shell                               |
| Authentication integration | Shell / Auth layer                  |
| Selected account           | Shared contract or navigation state |
| Payment form               | Payments remote                     |
| Payment history            | Payments remote's server cache      |
| Investment portfolio       | Investments remote's server cache   |
| Insurance claim form       | Insurance remote                    |

### **Should all micro frontends share one Redux store?**

Not necessarily.

A single global store can create tight coupling between independently deployed applications.

Better options include:

1. Each remote owns its feature state.
2. Shell exposes only genuinely global state.
3. URL carries navigation-related state.
4. Custom events communicate lightweight events.
5. Backend APIs provide authoritative business data.

If a common Redux store is shared, it needs careful versioning and integration contracts. Avoid exposing internal reducer structures as an uncontrolled public API.

## **15. State persistence**

Sometimes state should survive a page refresh or browser restart.

Examples:

- Theme preference.
- Language preference.
- Selected display settings.
- Draft information, where safe and appropriate.

### **Persistence options**

| Storage                   | Lifetime                       | Suitable use                        |
| ------------------------- | ------------------------------ | ----------------------------------- |
| React state               | Component lifetime             | Temporary UI state                  |
| Context / Zustand / Redux | App runtime                    | Shared client state                 |
| Session storage           | Browser tab session            | Non-sensitive temporary preferences |
| Local storage             | Across browser sessions        | Non-sensitive preferences           |
| IndexedDB                 | Persistent browser storage     | Larger client-side datasets         |
| Server session            | Server-managed                 | Authentication/session state        |
| URL                       | Shareable and refresh-friendly | Filters and navigation state        |

### **Example: Redux persistence**

Redux Persist is one option for persisting Redux state.

However, persistence should be selective.

Example:

```js
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["preferences"]
};
```

Do not persist every slice by default.

### **Security considerations**

Avoid persisting:

- Passwords.
- Access tokens.
- Refresh tokens.
- Sensitive financial information without a clear security design.
- Confidential customer records.

Browser storage is accessible to JavaScript running in the page. An XSS vulnerability can expose stored data.

For sensitive authentication flows, consider secure, HttpOnly, appropriately configured cookies managed by a backend.

### **State persistence vs server synchronization**

These are different concepts.

Persisting client state does not guarantee that the state is still correct.

For example, a cached account balance may be old even if it remains in local storage.

Always define the freshness and revalidation strategy for data that can change on the backend.

## **16. Handling race conditions and stale API responses**

Consider this scenario:

A customer searches for transactions.

1. The customer searches for `ABC`.
2. The first API request starts.
3. The customer quickly changes the search to `XYZ`.
4. The second request starts.
5. The second request completes first.
6. The first request completes later.

Without appropriate request handling, the old `ABC` result could overwrite the newer `XYZ` result.

### **Using AbortController with fetch**

```jsx
import { useEffect, useState } from "react";

function TransactionSearch({ searchTerm }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (!searchTerm) {
      setTransactions([]);
      return;
    }

    const controller = new AbortController();

    async function searchTransactions() {
      try {
        const response = await fetch(
          `/api/transactions?search=${encodeURIComponent(searchTerm)}`,
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setTransactions(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    searchTransactions();

    return () => controller.abort();
  }, [searchTerm]);

  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Using TanStack Query**

TanStack Query provides an `AbortSignal` to the query function.

```js
const { data } = useQuery({
  queryKey: ["transactions", searchTerm],

  queryFn: async ({ signal }) => {
    const response = await fetch(
      `/api/transactions?search=${encodeURIComponent(searchTerm)}`,
      { signal }
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    return response.json();
  }
});
```

Each search term has a distinct query key. Passing the signal allows the underlying fetch to be cancelled when the query is cancelled.

## **17. Recommended enterprise state management architecture**

For a large React banking or financial application, a practical architecture could be:

## **Enterprise state management layers**

**React application**

Dashboard · Accounts · Payments · Investments

**Local state**

useState / useReducer

**Shared client state**

Redux Toolkit / Zustand / Context

**Server state**

TanStack Query / RTK Query

**Form and URL state**

React Hook Form / React Router

**API and authentication layer**

HTTP client · Session · Authorization · Error handling

**Backend services**

Accounts · Payments · Investments · Customers

### **Suggested folder structure**

```text
src/
│
├── app/
│   ├── store.js
│   ├── providers.jsx
│   ├── queryClient.js
│   └── router.jsx
│
├── features/
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── accountSlice.js
│   │   └── accountSelectors.js
│   │
│   ├── payments/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── paymentSlice.js
│   │
│   ├── investments/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   │
│   └── transactions/
│       ├── components/
│       ├── hooks/
│       └── services/
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   └── constants/
│
└── infrastructure/
    ├── api/
    ├── authentication/
    ├── logging/
    └── monitoring/
```

### **Example state ownership**

| Requirement                      | Technology                                 |
| -------------------------------- | ------------------------------------------ |
| Modal open/close                 | useState                                   |
| Complex local workflow           | useReducer                                 |
| Theme and locale                 | Context                                    |
| Selected account across features | Redux Toolkit or Zustand                   |
| Account information              | TanStack Query                             |
| Payment history                  | TanStack Query                             |
| Payment form validation          | React Hook Form                            |
| Transaction filters              | URL search parameters                      |
| API caching                      | TanStack Query                             |
| Shared server cache with Redux   | RTK Query, if Redux is the chosen platform |

This is a recommended combination, not a requirement to use every library. Choose one primary global client-state solution rather than adding multiple stores without a clear need.

## **18. Common enterprise state management mistakes**

| Mistake                                            | Better approach                               |
| -------------------------------------------------- | --------------------------------------------- |
| Putting all state in Redux                         | Choose state ownership based on lifecycle     |
| Storing API data in multiple stores                | Use one server-state source of truth          |
| Using Context for frequently changing large state  | Consider Redux Toolkit or Zustand             |
| Fetching the same API repeatedly                   | Use query caching and deduplication           |
| Keeping deeply nested duplicated data              | Normalize when appropriate                    |
| Using one global store for every feature           | Define feature-level ownership                |
| Persisting sensitive data in localStorage          | Use appropriate secure session architecture   |
| Ignoring stale API responses                       | Use cancellation and query keys               |
| Using array indexes as entity identifiers          | Use stable IDs                                |
| Updating Redux state directly outside reducers     | Dispatch actions or use supported update APIs |
| Invalidating every query after every mutation      | Invalidate only affected data                 |
| Treating optimistic updates as server confirmation | Reconcile with backend responses              |
| Creating too many Context providers                | Group by responsibility                       |
| Sharing internal feature state across modules      | Expose stable public contracts                |

## **19. Senior React developer interview questions**

| Interview question                                      | Expected answer                                                                                |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| What is state management?                               | Managing application data, updates and subscriptions.                                          |
| What is the difference between server and client state? | Backend-owned synchronized data vs frontend-owned application state.                           |
| Why use Redux Toolkit?                                  | Predictable global state management with less Redux boilerplate.                               |
| What is a Redux slice?                                  | A feature-specific collection of reducer logic and generated actions.                          |
| What is `configureStore`?                               | Creates a Redux store with sensible defaults and middleware.                                   |
| What is `createSlice`?                                  | Generates reducer logic and action creators.                                                   |
| What is Immer?                                          | A library that enables mutation-style updates while producing immutable results.               |
| What is `createAsyncThunk`?                             | Generates lifecycle actions for asynchronous operations.                                       |
| What is RTK Query?                                      | Redux Toolkit's API fetching and caching solution.                                             |
| What is Zustand?                                        | A lightweight state-management library using stores and subscriptions.                         |
| Context vs Redux?                                       | Context distributes values; Redux provides structured state updates, selectors and middleware. |
| Why use TanStack Query?                                 | Server-state caching, synchronization and API lifecycle management.                            |
| What is a query key?                                    | An identifier for a cached query.                                                              |
| What is `staleTime`?                                    | The duration for which cached query data is considered fresh.                                  |
| What is `gcTime`?                                       | How long inactive cached data is retained before garbage collection.                           |
| What is cache invalidation?                             | Marking cached data stale so it can be refreshed.                                              |
| What is optimistic updating?                            | Updating UI before the server confirms a mutation, with rollback handling.                     |
| What is state normalization?                            | Storing entities by ID to reduce duplication and simplify updates.                             |
| What is `createEntityAdapter`?                          | Redux Toolkit utility for normalized entity collections.                                       |
| What is prop drilling?                                  | Passing data through intermediate components that do not need it.                              |
| How do you manage cross-feature state?                  | Define ownership and use shared stores, URL state, events or APIs as appropriate.              |
| How do you handle stale API responses?                  | Use cancellation, request identity and appropriate query keys.                                 |
| How do you persist Redux state?                         | Persist selected non-sensitive state with a controlled strategy.                               |
| Can Redux Toolkit and TanStack Query coexist?           | Yes, with clear separation between client state and server state.                              |
| Should all API responses be stored in Redux?            | No. Dedicated query caching is often more suitable.                                            |
| How do you manage state in micro frontends?             | Keep feature state local and share only agreed global contracts.                               |

## **20. Real-world senior interview scenarios**

### **Scenario 1: Multiple components call the same API**

**Question:** Dashboard, AccountSummary and AccountBalance components all call `/api/accounts`. How would you optimize this?

Expected answer:

- Use TanStack Query or RTK Query.
- Define a consistent query key.
- Reuse cached query data.
- Avoid independent API calls in each component.
- Define a suitable stale time.
- Invalidate the cache after relevant mutations.

### **Scenario 2: Redux store becomes very large**

**Question:** Your application has 30 features, and all their states are stored in one Redux slice. How would you improve it?

Expected answer:

- Split state into feature-based slices.
- Define feature ownership.
- Use selectors.
- Normalize large entity collections.
- Keep temporary UI state local.
- Move API caching to RTK Query or another server-state solution.

### **Scenario 3: Account balance is inconsistent**

**Question:** A customer completes a payment, but the dashboard still shows the previous balance.

Expected answer:

- Identify which query holds the balance.
- Invalidate or update the relevant query cache after confirmed payment success.
- Refresh transaction and dashboard queries where required.
- Ensure backend transaction status is authoritative.
- Handle failures and eventual consistency.

### **Scenario 4: Context API causes unnecessary re-renders**

**Question:** Updating a notification causes multiple unrelated components to re-render. How would you solve it?

Expected answer:

- Split unrelated Context providers.
- Memoize provider values where useful.
- Keep rapidly changing local state close to consumers.
- Consider selector-based state management.
- Use React Profiler to identify actual rendering costs.

### **Scenario 5: Search results show incorrect data**

**Question:** The user searches for `ABC`, quickly changes to `XYZ`, but `ABC` results appear last.

Expected answer:

- Use unique query keys containing search parameters.
- Pass AbortSignal to fetch.
- Cancel outdated requests when appropriate.
- Avoid allowing older responses to overwrite newer state.

### **Scenario 6: Global Redux state is shared by all micro frontends**

**Question:** Payments and Investments both depend on the same Redux store. A store update breaks one of the remotes. How would you improve the architecture?

Expected answer:

- Reduce global store coupling.
- Keep domain-specific state within each remote.
- Define explicit integration contracts.
- Share only stable global state.
- Use URL parameters or events for suitable cross-feature communication.
- Use backend APIs for authoritative business data.

### **Scenario 7: How would you manage authentication state?**

**Expected answer:**

- Coordinate the session through a central authentication layer.
- Provide user and permission information to components as needed.
- Keep token management out of ordinary feature state where possible.
- Clear user-specific cached data on logout or account switching.
- Enforce authorization on backend APIs.

## **21. Recommended technology stack**

| Requirement                       | Technology                               |
| --------------------------------- | ---------------------------------------- |
| Local state                       | React useState / useReducer              |
| Global client state               | Redux Toolkit / Zustand                  |
| Shared configuration              | Context API                              |
| Server state                      | TanStack Query                           |
| Alternative server-state solution | RTK Query                                |
| Complex forms                     | React Hook Form                          |
| URL state                         | React Router                             |
| Entity normalization              | createEntityAdapter                      |
| Immutable updates                 | Immer                                    |
| API integration                   | Fetch / Axios                            |
| Testing                           | Vitest / Jest / RTL                      |
| Debugging                         | Redux DevTools / TanStack Query Devtools |
| Performance                       | React Profiler                           |

## **22. Final senior-level takeaway**

A good enterprise state management architecture does not put everything into Redux or Context.

It classifies state based on ownership and lifecycle:

1. **Local state:** `useState` and `useReducer`.
2. **Shared client state:** Redux Toolkit or Zustand.
3. **Shared configuration:** Context API.
4. **Server state:** TanStack Query or RTK Query.
5. **Form state:** React Hook Form.
6. **Navigation state:** React Router.
7. **Persistent state:** Carefully selected storage or server-managed sessions.

The most important architectural principle is:

**Keep server data, client state, form state and URL state separate unless there is a clear reason to combine them.**

For a senior React developer, understanding state ownership, caching, invalidation, normalization, cross-feature communication and performance is more important than simply knowing how to use Redux hooks.

## **23. Practical preparation checklist**

**Senior React state management**

0/26 completed

Local state vs global state

Server state vs client state

Context API and prop drilling

Context performance optimization

Redux Toolkit architecture

configureStore and createSlice

useSelector and useDispatch

createAsyncThunk

Redux selectors and memoization

RTK Query

Zustand stores and selectors

Zustand slices and persistence

TanStack Query configuration

Query keys and dependent queries

useMutation and cache invalidation

Optimistic updates and rollback

staleTime vs gcTime

Prefetching and query deduplication

State normalization

createEntityAdapter

Cross-feature state ownership

URL and form state management

Micro frontend state sharing

Race conditions and cancellation

Security and state persistence

Enterprise architecture and testing

Reset checklist

**Next recommended topic:** React Enterprise API and Data Architecture — Axios interceptors, API service layers, TanStack Query integration, request cancellation, retries, caching, error handling, pagination, and optimistic updates.

