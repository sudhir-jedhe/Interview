# **React State Management Architecture**

**Topics:** `useState` vs `useReducer` vs Context API vs Redux Toolkit vs Zustand vs TanStack Query, Server State vs Client State, State Normalization, Data Flow, and Scalable Enterprise React Architecture.

State management is one of the most important topics in senior React developer interviews.

In a small React application, `useState` may be enough. But in an enterprise application such as a banking dashboard, insurance portal, or wealth-management platform, state can be shared across hundreds of components.

The important question is:

> Which state management solution should we use, where should state live, and how should we manage data flow across the application?

Let's understand this from a practical enterprise perspective.

## **1. What is state management in React?**

State management is the process of storing, updating, sharing, and synchronizing application data.

Example: Consider a banking application.

[Foundwise - Banking Dashboard UI Design | Search by Muzli](https://images.openai.com/static-rsc-4/YpBpZ6lgt1bmtDbLPl67NGy9L8OQQLSd8g_l2HJWp4Zo3NMbrpXwmMcOlTdp1IqdB8PxUSaYEjpGtVaiEx52oJpzD_6TnlBqbhReXzvrPTiol3MWFZKa3RfDO86fWspv-ATZHZUFfXmB4UssMu8irNzF6JfeA1DjeAxMsxDvvbI?purpose=inline)

[search.muz.li](https://search.muz.li/YTI3MWYzZWYz?utm_source=chatgpt.com)

The application may contain:

- User authentication information.
- Account balances.
- Transaction history.
- Search and filter values.
- Selected accounts.
- Payment form data.
- Dashboard preferences.
- API loading and error states.
- Notification messages.

Not all state should be managed in the same way.

For example:

| State                   | Example                              | Suitable solution        |
| ----------------------- | ------------------------------------ | ------------------------ |
| Local UI state          | Modal open/closed                    | useState                 |
| Complex component state | Multi-step payment form              | useReducer               |
| Shared UI state         | Theme, sidebar visibility            | Context or Zustand       |
| Global client state     | Cross-feature workflow state         | Redux Toolkit or Zustand |
| Server state            | Accounts, transactions, user profile | TanStack Query           |
| URL state               | Search query, page number, filters   | React Router             |
| Form state              | Validation, dirty fields, submission | React Hook Form          |

**Senior-level principle:** Don't choose a state management library first. Identify the type of state and its ownership first.

## **2. Client state vs Server state**

This is the most important architectural distinction.

### **A. Client state**

Client state is information owned and managed by the frontend application.

Examples:

- Modal visibility.
- Selected tab.
- Sidebar expanded/collapsed.
- Current form input.
- Selected theme.
- Temporary UI preferences.
- A client-side multi-step workflow.

Example:

```jsx
import { useState } from "react";

function PaymentModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Make Payment
      </button>

      {isOpen && (
        <div>
          <h2>Payment Details</h2>

          <button onClick={() => setIsOpen(false)}>
            Close
          </button>
        </div>
      )}
    </>
  );
}
```

This state belongs to the frontend and does not need to be fetched from a backend.

### **B. Server state**

Server state represents data owned by an external system, usually a backend API.

Examples:

- Customer details.
- Bank accounts.
- Transaction history.
- Investment portfolio.
- Insurance policies.
- Loan information.

Server state has additional complexities:

1. Loading.
2. Error handling.
3. Caching.
4. Refetching.
5. Background synchronization.
6. Stale data.
7. Request cancellation.
8. Pagination.
9. Optimistic updates.
10. Cache invalidation.

Example:

```jsx
import { useEffect, useState } from "react";

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchAccounts() {
      try {
        const response = await fetch("/api/accounts");

        if (!response.ok) {
          throw new Error("Unable to fetch accounts");
        }

        const data = await response.json();

        if (!ignore) {
          setAccounts(data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchAccounts();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {accounts.map((account) => (
        <li key={account.id}>{account.accountNumber}</li>
      ))}
    </ul>
  );
}
```

This works for simple cases, but as the application grows, manually implementing caching, retries, refetching, and request synchronization becomes difficult.

That is where TanStack Query becomes useful.

### **Client state vs Server state comparison**

| Feature            | Client state                        | Server state               |
| ------------------ | ----------------------------------- | -------------------------- |
| Ownership          | Frontend                            | Backend                    |
| Source             | User interactions/application logic | API/database               |
| Persistence        | Depends on implementation           | Usually backend controlled |
| Caching            | Optional                            | Important                  |
| Background refetch | Usually unnecessary                 | Often useful               |
| Synchronization    | Within application                  | Between client and server  |
| Typical tool       | useState, Redux, Zustand            | TanStack Query             |

**Interview answer:**

Client state represents frontend-owned information, whereas server state represents backend-owned information that must be fetched, cached, synchronized, and sometimes invalidated.

## **3. useState — Local component state**

`useState` is the simplest state management solution in React.

Use it when state is:

- Local to one component.
- Simple to update.
- Not shared across many unrelated components.

### **Example: Search input**

```jsx
import { useState } from "react";

function TransactionSearch() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search transactions"
      />

      <p>Search: {search}</p>
    </div>
  );
}
```

### **Advantages**

- Simple API.
- Built into React.
- Minimal boilerplate.
- Easy to maintain.
- Suitable for local UI state.

### **Limitations**

When multiple components need the same state, you may need to lift state up and pass it through props.

This can introduce prop drilling.

## **4. useReducer — Complex component state**

`useReducer` is useful when state transitions are complex or multiple related values need to be updated together.

Its API:

```text
const [state, dispatch] = useReducer(reducer, initialState);
```

The reducer receives the current state and an action, then returns the next state.

### **Example: Payment workflow**

Consider a payment form with:

- Amount.
- Beneficiary.
- Loading.
- Success.
- Error.

Instead of maintaining many independent state setters, we can use a reducer.

```jsx
import { useReducer } from "react";

const initialState = {
  amount: "",
  beneficiary: "",
  loading: false,
  error: null,
  success: false
};

function paymentReducer(state, action) {
  switch (action.type) {
    case "SET_AMOUNT":
      return {
        ...state,
        amount: action.payload
      };

    case "SET_BENEFICIARY":
      return {
        ...state,
        beneficiary: action.payload
      };

    case "PAYMENT_START":
      return {
        ...state,
        loading: true,
        error: null,
        success: false
      };

    case "PAYMENT_SUCCESS":
      return {
        ...state,
        loading: false,
        success: true
      };

    case "PAYMENT_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
}

function PaymentForm() {
  const [state, dispatch] = useReducer(
    paymentReducer,
    initialState
  );

  const submitPayment = async () => {
    dispatch({ type: "PAYMENT_START" });

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: state.amount,
          beneficiary: state.beneficiary
        })
      });

      if (!response.ok) {
        throw new Error("Payment failed");
      }

      dispatch({ type: "PAYMENT_SUCCESS" });
    } catch (error) {
      dispatch({
        type: "PAYMENT_FAILURE",
        payload: error.message
      });
    }
  };

  return (
    <div>
      <input
        value={state.amount}
        onChange={(event) =>
          dispatch({
            type: "SET_AMOUNT",
            payload: event.target.value
          })
        }
        placeholder="Amount"
      />

      <input
        value={state.beneficiary}
        onChange={(event) =>
          dispatch({
            type: "SET_BENEFICIARY",
            payload: event.target.value
          })
        }
        placeholder="Beneficiary"
      />

      <button onClick={submitPayment} disabled={state.loading}>
        {state.loading ? "Processing..." : "Submit Payment"}
      </button>

      {state.error && <p>{state.error}</p>}
      {state.success && <p>Payment successful</p>}
    </div>
  );
}
```

This is a simplified example. Real payment systems also need server-side authorization, idempotency, transaction verification, and appropriate handling of uncertain payment outcomes.

### **useState vs useReducer**

| useState                    | useReducer                              |
| --------------------------- | --------------------------------------- |
| Simple state                | Complex state transitions               |
| Direct setter               | Dispatch actions                        |
| Good for independent values | Good for related values                 |
| Less boilerplate            | More structured                         |
| Logic often inside handlers | Transition logic centralized in reducer |

**When to use useReducer?**

Use it when state transitions are sufficiently complex that a reducer makes them easier to understand, test, and maintain.

## **5. Context API — Sharing state across components**

Context API allows components to access shared values without passing props through every intermediate component.

### **Problem: Prop drilling**

Consider:

```text
App
 └── Dashboard
      └── Header
           └── UserProfile
                └── UserAvatar
```

Suppose `App` owns the logged-in user's information.

Without Context, you may need to pass the user through every intermediate component.

This is called prop drilling.

### **Solution: Context API**

```jsx
import {
  createContext,
  useContext,
  useState
} from "react";

const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState({
    name: "Sudhir",
    role: "Customer"
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </UserContext.Provider>
  );
}

function Dashboard() {
  return <Header />;
}

function Header() {
  return <UserProfile />;
}

function UserProfile() {
  return <UserAvatar />;
}

function UserAvatar() {
  const context = useContext(UserContext);

  return <h2>{context.user.name}</h2>;
}
```

Now `UserAvatar` can access the user without receiving it through intermediate props.

### **Common Context use cases**

- Theme.
- Locale/language.
- Authentication display information.
- Feature configuration.
- Shared UI preferences.

### **Context API limitations**

1. Consumers re-render when the provider's value changes according to `Object.is`.
2. A large context can cause broad re-rendering.
3. Frequent updates may be inefficient for large shared state.
4. Context itself does not provide server-state caching or sophisticated update tooling.
5. Splitting contexts and separating state from dispatch can improve performance and maintainability.

### **Context performance example**

Potentially problematic:

```text
<UserContext.Provider value={{ user, theme, permissions }}>
  {children}
</UserContext.Provider>
```

A new object is created whenever the provider renders.

A better approach can be:

```jsx
const value = useMemo(
  () => ({ user, theme, permissions }),
  [user, theme, permissions]
);

return (
  <UserContext.Provider value={value}>
    {children}
  </UserContext.Provider>
);
```

This prevents unnecessary context value identity changes when the dependencies are unchanged.

However, when any dependency changes, consumers of that context still receive an update.

**Important:** `React.memo` does not prevent a component from updating when a context it consumes changes.

## **6. Redux Toolkit — Centralized application state**

[Redux - Courses, Videos & Tutorials](https://images.openai.com/static-rsc-4/rnUpYTF-KlXrQSvSPUL1EgVLZ51FBnv84evsndMDNADvN1uKvoot9f_H9V2RJcK1Ogb5_fHeN_v5QOVfRyJ51cJyWEzalcJxPo2Qh3j1GE4fuYyrhKsm6NAyxvNBJsqnlCEphIsfv6OadcH0vCjMHnznWj6mK2I7ofrrVL9H3Tk?purpose=inline)

**Redux Toolkit**

The recommended standard approach for writing Redux logic.

Centralized predictable client-state management

Redux is useful when an application has complex shared state and many features need coordinated access to it.

Redux Toolkit (RTK) reduces the boilerplate associated with traditional Redux.

### **Redux architecture**

**React Components**

**dispatch(action)**

**Redux Reducer**

Calculates next state

**Redux Store**

Updated application state

**Subscribed components update**

### **Step 1: Install Redux Toolkit**

```bash
npm install @reduxjs/toolkit react-redux
```

### **Step 2: Create a slice**

A slice contains:

- Initial state.
- Reducers.
- Generated action creators.

```js
import { createSlice } from "@reduxjs/toolkit";

const accountSlice = createSlice({
  name: "account",

  initialState: {
    balance: 10000
  },

  reducers: {
    deposit: (state, action) => {
      state.balance += action.payload;
    },

    withdraw: (state, action) => {
      state.balance -= action.payload;
    }
  }
});

export const { deposit, withdraw } = accountSlice.actions;

export default accountSlice.reducer;
```

Notice:

```text
state.balance += action.payload;
```

This looks like mutation, but Redux Toolkit uses Immer internally to produce an immutable state update.

### **Step 3: Configure the store**

```js
import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "./accountSlice";

export const store = configureStore({
  reducer: {
    account: accountReducer
  }
});
```

### **Step 4: Provide the store**

```jsx
import { Provider } from "react-redux";
import { store } from "./store";

function App() {
  return (
    <Provider store={store}>
      <BankingDashboard />
    </Provider>
  );
}
```

### **Step 5: Use Redux state in components**

```jsx
import { useSelector, useDispatch } from "react-redux";
import { deposit, withdraw } from "./accountSlice";

function AccountBalance() {
  const balance = useSelector(
    (state) => state.account.balance
  );

  const dispatch = useDispatch();

  return (
    <div>
      <h2>Balance: {balance}</h2>

      <button onClick={() => dispatch(deposit(1000))}>
        Deposit
      </button>

      <button onClick={() => dispatch(withdraw(500))}>
        Withdraw
      </button>
    </div>
  );
}
```

### **What is Redux middleware?**

Middleware intercepts dispatched actions and allows additional behavior around dispatching.

Common uses:

- Logging.
- Async operations.
- Analytics.
- Error reporting.
- Custom action processing.

Redux Toolkit includes thunk middleware by default.

### **What is createAsyncThunk?**

It simplifies asynchronous Redux workflows.

```js
import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";

export const fetchAccounts = createAsyncThunk(
  "accounts/fetchAccounts",
  async () => {
    const response = await fetch("/api/accounts");

    if (!response.ok) {
      throw new Error("Failed to fetch accounts");
    }

    return response.json();
  }
);

const accountsSlice = createSlice({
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
        state.error = action.error.message;
      });
  }
});

export default accountsSlice.reducer;
```

### **When should we use Redux Toolkit?**

- Large applications with many shared state consumers.
- Complex client-side business workflows.
- State that needs predictable centralized transitions.
- Cross-feature coordination.
- Applications requiring Redux DevTools and established middleware patterns.

**Important:** Redux Toolkit is not automatically the best place to store every API response. For server-state caching, RTK Query or TanStack Query may be more appropriate.

## **7. Zustand — Lightweight global state management**

[GitHub - pmndrs/zustand: 🐻 Bear necessities for state management in React · GitHub](https://images.openai.com/static-rsc-4/3r_Rk8zB25hI6tcCrxSf7az8fu2IBE-x4DOIVteJeqzPIa_0rx7mfWxbsaKjjhchG5hRCX57H8J72TpW0YlrzfCDohfvOHWYcSfpigYsCoW7yN_6zUWBSPvsBK6FXUu50fo3OYrxhc6nfK43T4JcgF3dK7CWB0hfo5I5tEVtIuM?purpose=inline)

**Zustand**

A lightweight state management library with a simple API.

Minimal boilerplate and selective subscriptions

Zustand is useful when you want global client state without introducing Redux-style slices, actions, and reducers for every workflow.

### **Step 1: Install Zustand**

```bash
npm install zustand
```

### **Step 2: Create a store**

```js
import { create } from "zustand";

export const useAccountStore = create((set) => ({
  balance: 10000,

  deposit: (amount) =>
    set((state) => ({
      balance: state.balance + amount
    })),

  withdraw: (amount) =>
    set((state) => ({
      balance: state.balance - amount
    }))
}));
```

### **Step 3: Use it in a component**

```jsx
import { useAccountStore } from "./accountStore";

function AccountBalance() {
  const balance = useAccountStore(
    (state) => state.balance
  );

  const deposit = useAccountStore(
    (state) => state.deposit
  );

  return (
    <div>
      <h2>Balance: {balance}</h2>

      <button onClick={() => deposit(1000)}>
        Deposit
      </button>
    </div>
  );
}
```

### **Zustand advantages**

- Simple API.
- Less boilerplate.
- Selectors for subscribing to specific state.
- Supports React and vanilla JavaScript store usage.
- Useful for shared client state.

### **Zustand limitations**

- Architecture and conventions need to be established by the team.
- Large stores can become difficult to maintain without feature separation.
- Does not automatically provide the complete server-state caching lifecycle offered by TanStack Query.
- Persistence and middleware require deliberate configuration.

### **Redux Toolkit vs Zustand**

| Feature         | Redux Toolkit         | Zustand                       |
| --------------- | --------------------- | ----------------------------- |
| Boilerplate     | Moderate              | Low                           |
| Architecture    | More standardized     | Flexible                      |
| State updates   | Reducers/actions      | Store actions                 |
| DevTools        | Excellent integration | DevTools middleware available |
| Middleware      | Rich ecosystem        | Middleware available          |
| Selectors       | Yes                   | Yes                           |
| Large workflows | Strong fit            | Also possible                 |
| Learning curve  | Higher                | Lower                         |

Neither library is inherently better for every application. The choice depends on complexity, team conventions, tooling, and maintenance requirements.

## **8. TanStack Query — Server-state management**

[\[TanStack Query\] TanStack Query(React Query) 이해하기](https://images.openai.com/static-rsc-4/VQpzFt-8-W3Nn2VE3fGeDn6F062O3B2Yye-PR_iAeL4dcyqbpayBs7zq2r2_SGR_K_FvZh70CWLd0m6zRzuNSTmF6sJ2uqFDg0_qTcm5ZstfID81JKVJ6Z6FXQru3rfoB4NAuciwmGOMNMC88SlxbUMx83WdRXYEH43RdB-Y5oU?purpose=inline)

**TanStack Query**

Formerly known as React Query.

Fetching, caching, synchronization, and mutation management

TanStack Query is designed primarily for server state.

It manages:

- API data.
- Loading states.
- Error states.
- Cache.
- Stale data.
- Background refetching.
- Query invalidation.
- Mutations.
- Pagination and infinite queries.

### **Step 1: Install**

```bash
npm install @tanstack/react-query
```

### **Step 2: Configure QueryClient**

```jsx
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BankingDashboard />
    </QueryClientProvider>
  );
}
```

### **Step 3: Fetch accounts using useQuery**

```js
import { useQuery } from "@tanstack/react-query";

async function fetchAccounts() {
  const response = await fetch("/api/accounts");

  if (!response.ok) {
    throw new Error("Failed to fetch accounts");
  }

  return response.json();
}

function Accounts() {
  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["accounts"],
    queryFn: fetchAccounts
  });

  if (isLoading) return <p>Loading accounts...</p>;

  if (isError) return <p>{error.message}</p>;

  return (
    <ul>
      {data.map((account) => (
        <li key={account.id}>
          {account.accountNumber}
        </li>
      ))}
    </ul>
  );
}
```

### **What is queryKey?**

The query key identifies cached server data.

Example:

```text
["accounts"]
```

For account-specific data:

```text
["account", accountId]
```

For transaction filters:

```text
["transactions", { accountId, status, page }]
```

Query keys should uniquely describe the data being fetched. TanStack Query hashes query keys deterministically, so equivalent object values in a key can identify the same query.

### **What is staleTime?**

`staleTime` controls how long cached data is considered fresh.

```text
const { data } = useQuery({
  queryKey: ["accounts"],
  queryFn: fetchAccounts,
  staleTime: 60000
});
```

Here the data is considered fresh for 60 seconds.

### **What is gcTime?**

`gcTime` controls how long inactive cached queries remain in memory before garbage collection.

```text
const { data } = useQuery({
  queryKey: ["accounts"],
  queryFn: fetchAccounts,
  gcTime: 300000
});
```

In current TanStack Query versions, `gcTime` is the name used for the setting previously called `cacheTime`.

### **staleTime vs gcTime**

| staleTime                        | gcTime                                      |
| -------------------------------- | ------------------------------------------- |
| Controls freshness               | Controls inactive cache retention           |
| Applies to data freshness        | Applies to inactive queries                 |
| Determines whether data is stale | Determines when unused cache can be removed |

**Important:** Stale does not mean deleted. A stale query can remain cached and be used while a refetch occurs.

### **What is useMutation?**

Use `useMutation` for operations that modify server data.

Example: Transfer or payment submission.

```jsx
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function TransferMoney() {
  const queryClient = useQueryClient();

  const transferMutation = useMutation({
    mutationFn: async (payload) => {
      const response = await fetch("/api/transfers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Transfer failed");
      }

      return response.json();
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["accounts"]
      });

      queryClient.invalidateQueries({
        queryKey: ["transactions"]
      });
    }
  });

  return (
    <button
      disabled={transferMutation.isPending}
      onClick={() =>
        transferMutation.mutate({
          amount: 1000,
          beneficiaryId: "BEN123"
        })
      }
    >
      {transferMutation.isPending
        ? "Processing..."
        : "Transfer"}
    </button>
  );
}
```

### **What is cache invalidation?**

After a successful payment, the account balance and transaction history may have changed.

Instead of manually updating every affected component, invalidate the relevant queries.

```text
queryClient.invalidateQueries({
  queryKey: ["accounts"]
});
```

This marks matching queries as stale and allows active queries to refetch according to the query configuration.

### **TanStack Query vs Redux Toolkit**

| Feature            | Redux Toolkit                          | TanStack Query       |
| ------------------ | -------------------------------------- | -------------------- |
| Main purpose       | Client application state               | Server state         |
| API fetching       | createAsyncThunk or RTK Query          | useQuery             |
| Cache management   | Manual or RTK Query                    | Built in             |
| Background refetch | Requires additional setup or RTK Query | Built in             |
| Query invalidation | RTK Query                              | Built in             |
| UI state           | Excellent fit                          | Not its main purpose |
| Mutations          | Thunks or RTK Query                    | useMutation          |

**Senior interview point:** Redux Toolkit and TanStack Query are not necessarily competitors. They can complement each other.

Redux Toolkit can manage global client workflows while TanStack Query manages API data.

## **9. What is RTK Query?**

RTK Query is the data-fetching and caching solution included in Redux Toolkit.

It offers capabilities similar to TanStack Query:

- Query caching.
- API fetching.
- Loading and error state.
- Mutations.
- Cache invalidation.
- Automatic refetching.
- Generated React hooks.

Example:

```js
import {
  createApi,
  fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

export const accountsApi = createApi({
  reducerPath: "accountsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api/"
  }),

  tagTypes: ["Accounts"],

  endpoints: (builder) => ({
    getAccounts: builder.query({
      query: () => "accounts",
      providesTags: ["Accounts"]
    }),

    createTransfer: builder.mutation({
      query: (payload) => ({
        url: "transfers",
        method: "POST",
        body: payload
      }),

      invalidatesTags: ["Accounts"]
    })
  })
});

export const {
  useGetAccountsQuery,
  useCreateTransferMutation
} = accountsApi;
```

Use it in a component:

```js
function Accounts() {
  const {
    data,
    isLoading,
    isError
  } = useGetAccountsQuery();

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Something went wrong</p>;

  return (
    <ul>
      {data.map((account) => (
        <li key={account.id}>
          {account.accountNumber}
        </li>
      ))}
    </ul>
  );
}
```

### **RTK Query vs TanStack Query**

| Feature            | RTK Query                   | TanStack Query                 |
| ------------------ | --------------------------- | ------------------------------ |
| Ecosystem          | Redux Toolkit               | TanStack                       |
| Store integration  | Redux store                 | Independent QueryClient        |
| API definition     | createApi                   | useQuery/useMutation           |
| Cache invalidation | Tags                        | Query keys                     |
| Redux required     | Yes                         | No                             |
| Best fit           | Existing Redux architecture | Independent server-state layer |

## **10. Where should different types of state live?**

Let's design a practical banking application.

[Dashboard Design by Orix Creative on Dribbble](https://images.openai.com/static-rsc-4/Wz6BqXnnDhpxerLnRZ6oqmA_SFeAP7JFJ356jAQBsV3Bb6rnfCXaMolY2lyhGkjC_yfDG03jmhps9oyhA7QYtNX3pcsXkuDWVeKtakRbjJVDE576uxBnrASU5JnKXiYsOlqE1MmO87y8wnevDSl_7OorsuFdErqnwzHQAocPEFI?purpose=inline)

[dribbble.com](https://dribbble.com/shots/24753479-Dashboard-Design?utm_source=chatgpt.com)

| Application requirement        | State ownership     | Recommended tool              |
| ------------------------------ | ------------------- | ----------------------------- |
| Open payment modal             | Local UI            | useState                      |
| Payment form workflow          | Local complex state | useReducer or React Hook Form |
| Logged-in user display         | Shared client state | Context or store              |
| Sidebar visibility             | Shared UI           | Context or Zustand            |
| Transaction API response       | Server state        | TanStack Query / RTK Query    |
| Account API response           | Server state        | TanStack Query / RTK Query    |
| Search query                   | URL state           | React Router                  |
| Current page number            | URL state           | React Router                  |
| Theme preference               | Client preference   | Context / Zustand             |
| Complex multi-feature workflow | Global client state | Redux Toolkit / Zustand       |

A good architecture does not put everything into one global store.

## **11. What is prop drilling vs Context vs Redux vs Zustand?**

Consider this component hierarchy:

```text
App
 ├── Header
 │    └── UserProfile
 │         └── UserMenu
 │
 └── Dashboard
      ├── AccountSummary
      ├── TransactionList
      └── PaymentSection
```

Suppose multiple components need account-related client state.

