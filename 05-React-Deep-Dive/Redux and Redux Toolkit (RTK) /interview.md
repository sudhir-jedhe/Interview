**_interview.md_**

Here is a comprehensive compilation of **Redux and Redux Toolkit (RTK)** interview questions, structured from core concepts to advanced production patterns.

---

### 1. Core Concepts & Architecture

#### Q1: What is Redux, and what are its Three Core Principles?

**Answer:**
Redux is a predictable state container for JavaScript apps based on the Flux architecture. Its three guiding principles are:

1. **Single Source of Truth:** The global state of the entire application is stored in an object tree within a single Redux **Store**.
2. **State is Read-Only:** The only way to change the state is to emit (dispatch) an **Action** (a plain JavaScript object describing what happened).
3. **Changes are Made with Pure Functions:** To specify how the state tree is transformed by actions, you write pure functions called **Reducers**.

#### Q2: How does the Redux Data Flow work?

**Answer:**
Redux follows a strict **Unidirectional Data Flow**:

```text
[ View / Component ] ──► (Dispatches) ──► [ Action ]
        ▲                                    │
        │                                    ▼
[ State Updated ] ◄── (New State) ◄── [ Reducer ]

```

1. **Event Trigger:** User interacts with the UI (e.g., clicks a button).
2. **Dispatch Action:** The UI component dispatches an action: `dispatch({ type: 'cart/addItem', payload: item })`.
3. **Reducer Execution:** The store passes the current state tree and the action to the reducer function.
4. **State Calculation:** The reducer computes the _next_ state immutably and returns it.
5. **UI Rerender:** The store notifies subscriber components (via `useSelector`), triggering UI updates where state changed.

---

### 2. Redux vs. Redux Toolkit (RTK)

#### Q3: Why was Redux Toolkit (RTK) introduced, and how does it differ from "Classic Redux"?

**Answer:**
Classic Redux was heavily criticized for boilerplate code, complex setup, and requiring too many external packages (e.g., `redux-thunk`, `immer`, `redux-devtools-extension`).

RTK is the official, opinionated standard way to write Redux logic today.

| Feature                | Classic Redux                                                              | Redux Toolkit (RTK)                                                                  |
| ---------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Store Setup**        | `createStore(combineReducers(...), applyMiddleware(...))`                  | `configureStore({ reducer: { ... } })` (Includes DevTools & Thunk by default)        |
| **Actions & Reducers** | Separately defined action types, action creators, and switch-case reducers | `createSlice()` generates actions and reducers together                              |
| **Immutability**       | Manual object spreading (`...state`)                                       | Uses **Immer** internally; allows writing direct mutable syntax (`state.value += 1`) |
| **Async Logic**        | Requires manually adding `redux-thunk` or `redux-saga`                     | Native `createAsyncThunk` and **RTK Query**                                          |

#### Q4: How does Immer work inside Redux Toolkit slices?

**Answer:**
Inside RTK's `createSlice`, **Immer** wraps state modifications in a `Proxy`. This allows developers to write code that looks like direct mutation (e.g., `state.todos.push(newTodo)` or `state.user.name = 'John'`). Immer tracks these operations and produces a fresh, immutable state object behind the scenes.

_Note: You must either mutate the existing draft state OR return a new state object—never both in the same reducer._

---

### 3. Middleware & Asynchronous Logic

#### Q5: What is Redux Middleware, and what are its common use cases?

**Answer:**
Middleware provides a third-party extension point between dispatching an action and the moment it reaches the reducer. It intercepts actions to perform side effects.

**Common Use Cases:**

- Asynchronous API requests (`redux-thunk`, `redux-saga`).
- Logging and Analytics (`redux-logger`).
- Routing/Navigation triggers.
- Persisting state to `localStorage`.

#### Q6: How does `createAsyncThunk` handle lifecycle states?

**Answer:**
`createAsyncThunk` generates a thunk action creator that dispatches three action types automatically based on a returned Promise:

1. **`pending`**: Dispatched immediately when the thunk starts (e.g., set `loading = true`).
2. **`fulfilled`**: Dispatched when the Promise resolves successfully (e.g., update `data`, set `loading = false`).
3. **`rejected`**: Dispatched when the Promise rejects or throws an error (e.g., set `error = payload`, set `loading = false`).

These are handled inside a slice's **`extraReducers`** builder callback.

---

### 4. Performance & Selectors

#### Q7: What are Selectors and how does `createSelector` (Reselect) optimize performance?

**Answer:**
Selectors are functions used to extract or derive specific pieces of state from the store.

- **Problem:** Using `useSelector` with inline calculations (e.g., `state.todos.filter(...)`) causes the calculation to run on _every single render_ and returns a new array reference, triggering unnecessary component re-renders.
- **Solution:** `createSelector` (from Reselect/RTK) creates **memoized selectors**. It recalculates derived state **only when its input arguments change**.

```javascript
import { createSelector } from "@reduxjs/toolkit";

const selectTodos = (state) => state.todos;
const selectFilter = (state) => state.filter;

// Memoized Selector
export const selectCompletedTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) =>
    todos.filter((todo) => todo.completed && todo.category === filter),
);
```

---

### 5. Advanced & RTK Query

#### Q8: What is RTK Query, and how does it differ from standard Redux thunks?

**Answer:**
**RTK Query** is an advanced data-fetching and caching tool built into Redux Toolkit. While `createAsyncThunk` requires you to manually manage loading states, error states, and storage reducers for every endpoint, RTK Query automates the entire network layer.

**Key Features of RTK Query:**

- **Automatic Cache Management:** Caches responses based on query arguments.
- **De-duplication:** Prevents duplicate network requests for the same data across multiple components.
- **Normalized Caching & Invalidation:** Uses "Tags" (`providesTags` / `invalidatesTags`) to automatically refetch data when mutations occur.
- **Auto-generated Hooks:** Generates custom React hooks (e.g., `useGetUsersQuery()`, `useUpdateUserMutation()`).

---

### Quick Interview Cheat Sheet

| Question Theme                         | Core Keyword / Key Phrase                                                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Why Redux over Context API?**        | Context is for dependency injection; Redux provides **memoized updates, devtools debugging, and middleware support** for high-frequency state updates. |
| **How to clear state on logout?**      | Reset the root reducer state to `undefined` inside a root action handler.                                                                              |
| **What is normalized state?**          | Storing items as objects with IDs as keys (`byId: { 1: {...} }, allIds: [1]`) like a database table to avoid nested object lookups.                    |
| **Can you dispatch inside a Reducer?** | **No.** Reducers must be pure functions with zero side effects.                                                                                        |

Here is a comprehensive compilation of **Redux and Redux Toolkit (RTK)** interview questions, structured from core concepts to advanced production patterns.

---

### 1. Core Concepts & Architecture

#### Q1: What is Redux, and what are its Three Core Principles?

**Answer:**
Redux is a predictable state container for JavaScript apps based on the Flux architecture. Its three guiding principles are:

1. **Single Source of Truth:** The global state of the entire application is stored in an object tree within a single Redux **Store**.
2. **State is Read-Only:** The only way to change the state is to emit (dispatch) an **Action** (a plain JavaScript object describing what happened).
3. **Changes are Made with Pure Functions:** To specify how the state tree is transformed by actions, you write pure functions called **Reducers**.

#### Q2: How does the Redux Data Flow work?

**Answer:**
Redux follows a strict **Unidirectional Data Flow**:

```text
[ View / Component ] ──► (Dispatches) ──► [ Action ]
        ▲                                    │
        │                                    ▼
[ State Updated ] ◄── (New State) ◄── [ Reducer ]

```

1. **Event Trigger:** User interacts with the UI (e.g., clicks a button).
2. **Dispatch Action:** The UI component dispatches an action: `dispatch({ type: 'cart/addItem', payload: item })`.
3. **Reducer Execution:** The store passes the current state tree and the action to the reducer function.
4. **State Calculation:** The reducer computes the _next_ state immutably and returns it.
5. **UI Rerender:** The store notifies subscriber components (via `useSelector`), triggering UI updates where state changed.

---

### 2. Redux vs. Redux Toolkit (RTK)

#### Q3: Why was Redux Toolkit (RTK) introduced, and how does it differ from "Classic Redux"?

**Answer:**
Classic Redux was heavily criticized for boilerplate code, complex setup, and requiring too many external packages (e.g., `redux-thunk`, `immer`, `redux-devtools-extension`).

RTK is the official, opinionated standard way to write Redux logic today.

| Feature                | Classic Redux                                                              | Redux Toolkit (RTK)                                                                  |
| ---------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Store Setup**        | `createStore(combineReducers(...), applyMiddleware(...))`                  | `configureStore({ reducer: { ... } })` (Includes DevTools & Thunk by default)        |
| **Actions & Reducers** | Separately defined action types, action creators, and switch-case reducers | `createSlice()` generates actions and reducers together                              |
| **Immutability**       | Manual object spreading (`...state`)                                       | Uses **Immer** internally; allows writing direct mutable syntax (`state.value += 1`) |
| **Async Logic**        | Requires manually adding `redux-thunk` or `redux-saga`                     | Native `createAsyncThunk` and **RTK Query**                                          |

#### Q4: How does Immer work inside Redux Toolkit slices?

**Answer:**
Inside RTK's `createSlice`, **Immer** wraps state modifications in a `Proxy`. This allows developers to write code that looks like direct mutation (e.g., `state.todos.push(newTodo)` or `state.user.name = 'John'`). Immer tracks these operations and produces a fresh, immutable state object behind the scenes.

_Note: You must either mutate the existing draft state OR return a new state object—never both in the same reducer._

---

### 3. Middleware & Asynchronous Logic

#### Q5: What is Redux Middleware, and what are its common use cases?

**Answer:**
Middleware provides a third-party extension point between dispatching an action and the moment it reaches the reducer. It intercepts actions to perform side effects.

**Common Use Cases:**

- Asynchronous API requests (`redux-thunk`, `redux-saga`).
- Logging and Analytics (`redux-logger`).
- Routing/Navigation triggers.
- Persisting state to `localStorage`.

#### Q6: How does `createAsyncThunk` handle lifecycle states?

**Answer:**
`createAsyncThunk` generates a thunk action creator that dispatches three action types automatically based on a returned Promise:

1. **`pending`**: Dispatched immediately when the thunk starts (e.g., set `loading = true`).
2. **`fulfilled`**: Dispatched when the Promise resolves successfully (e.g., update `data`, set `loading = false`).
3. **`rejected`**: Dispatched when the Promise rejects or throws an error (e.g., set `error = payload`, set `loading = false`).

These are handled inside a slice's **`extraReducers`** builder callback.

---

### 4. Performance & Selectors

#### Q7: What are Selectors and how does `createSelector` (Reselect) optimize performance?

**Answer:**
Selectors are functions used to extract or derive specific pieces of state from the store.

- **Problem:** Using `useSelector` with inline calculations (e.g., `state.todos.filter(...)`) causes the calculation to run on _every single render_ and returns a new array reference, triggering unnecessary component re-renders.
- **Solution:** `createSelector` (from Reselect/RTK) creates **memoized selectors**. It recalculates derived state **only when its input arguments change**.

```javascript
import { createSelector } from "@reduxjs/toolkit";

const selectTodos = (state) => state.todos;
const selectFilter = (state) => state.filter;

// Memoized Selector
export const selectCompletedTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) =>
    todos.filter((todo) => todo.completed && todo.category === filter),
);
```

---

### 5. Advanced & RTK Query

#### Q8: What is RTK Query, and how does it differ from standard Redux thunks?

**Answer:**
**RTK Query** is an advanced data-fetching and caching tool built into Redux Toolkit. While `createAsyncThunk` requires you to manually manage loading states, error states, and storage reducers for every endpoint, RTK Query automates the entire network layer.

**Key Features of RTK Query:**

- **Automatic Cache Management:** Caches responses based on query arguments.
- **De-duplication:** Prevents duplicate network requests for the same data across multiple components.
- **Normalized Caching & Invalidation:** Uses "Tags" (`providesTags` / `invalidatesTags`) to automatically refetch data when mutations occur.
- **Auto-generated Hooks:** Generates custom React hooks (e.g., `useGetUsersQuery()`, `useUpdateUserMutation()`).

---

### Quick Interview Cheat Sheet

| Question Theme                         | Core Keyword / Key Phrase                                                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Why Redux over Context API?**        | Context is for dependency injection; Redux provides **memoized updates, devtools debugging, and middleware support** for high-frequency state updates. |
| **How to clear state on logout?**      | Reset the root reducer state to `undefined` inside a root action handler.                                                                              |
| **What is normalized state?**          | Storing items as objects with IDs as keys (`byId: { 1: {...} }, allIds: [1]`) like a database table to avoid nested object lookups.                    |
| **Can you dispatch inside a Reducer?** | **No.** Reducers must be pure functions with zero side effects.                                                                                        |

Provide 3 real-world scenario-based coding questions for Redux Toolkit commonly asked in senior frontend interviews.

Here are 3 real-world, scenario-based coding challenges for Redux Toolkit (RTK) that frequently appear in senior frontend engineering interviews. Each scenario tests architectural decisions, state normalisation, performance memoisation, and caching strategies.

---

### Challenge 1: RTK Query Cache Invalidation & Dependent Mutations

#### Scenario

You are building an E-Commerce Inventory Dashboard. When an administrator updates a product's price or stock using `useUpdateProductMutation`, the UI must automatically refetch and update both:

1. The **Product Detail view** (`useGetProductByIdQuery`).
2. The **Paginated Products List view** (`useGetProductsQuery`).

Furthermore, if the user edits a product that is currently part of an active **Flash Sale**, the dashboard must automatically invalidate and refetch the `useGetFlashSaleProductsQuery` endpoint.

#### Task

Implement the `productsApi` slice using RTK Query with tag-based cache invalidation.

```typescript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Product {
  id: string;
  name: string;
  price: number;
  isFlashSale: boolean;
}

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }),
  // TODO: Define tagTypes
  tagTypes: ["Product", "FlashSale"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "/products",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Product" as const, id })),
              { type: "Product", id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),

    getProductById: builder.query<Product, string>({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    getFlashSaleProducts: builder.query<Product[], void>({
      query: () => "/products/flash-sale",
      providesTags: [{ type: "FlashSale", id: "LIST" }],
    }),

    // TODO: Complete updateProduct mutation with dynamic tag invalidation
    updateProduct: builder.mutation<Product, Partial<Product> & { id: string }>(
      {
        query: ({ id, ...patch }) => ({
          url: `/products/${id}`,
          method: "PATCH",
          body: patch,
        }),
        invalidatesTags: (result, error, { id, isFlashSale }) => {
          const tags: Array<{ type: "Product" | "FlashSale"; id?: string }> = [
            { type: "Product", id }, // Invalidates specific product query
            { type: "Product", id: "LIST" }, // Invalidates product list query
          ];

          // Dynamically invalidate flash sale cache if product is in flash sale
          if (isFlashSale || result?.isFlashSale) {
            tags.push({ type: "FlashSale", id: "LIST" });
          }

          return tags;
        },
      },
    ),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetFlashSaleProductsQuery,
  useUpdateProductMutation,
} = productsApi;
```

---

### Challenge 2: Normalized State & Complex Memoized Selectors

#### Scenario

You are building a collaborative project management tool (like Trello/Jira). The backend returns a nested, un-normalized response containing projects, tasks, and assigned team members.

1. Normalize the state using RTK’s `createEntityAdapter` to store tasks as a flat `{ ids: [], entities: {} }` structure.
2. Write a memoized selector using `createSelector` that accepts a `projectId` and a `status` filter, returning only tasks assigned to active users in that project. The selector must not recompute unless the underlying tasks or active users change.

#### Solution

```typescript
import {
  createSlice,
  createEntityAdapter,
  createSelector,
  PayloadAction,
} from "@reduxjs/toolkit";
import { RootState } from "../../app/store";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: "todo" | "in_progress" | "done";
  assigneeId: string;
}

export interface User {
  id: string;
  name: string;
  isActive: boolean;
}

// 1. Create Entity Adapter for Tasks
const tasksAdapter = createEntityAdapter<Task>({
  selectId: (task) => task.id,
  sortComparer: (a, b) => a.title.localeCompare(b.title),
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: tasksAdapter.getInitialState(),
  reducers: {
    setAllTasks: tasksAdapter.setAll,
    updateTask: tasksAdapter.updateOne,
  },
});

export const { setAllTasks, updateTask } = tasksSlice.actions;

// 2. Extract Adapter Selectors
const tasksSelectors = tasksAdapter.getSelectors<RootState>(
  (state) => state.tasks,
);

// Input Selectors
const selectAllTasks = tasksSelectors.selectAll;
const selectActiveUsers = (state: RootState) => state.users.activeUserIds;
const selectProjectId = (_state: RootState, projectId: string) => projectId;
const selectStatusFilter = (
  _state: RootState,
  _projectId: string,
  status: Task["status"],
) => status;

// 3. Optimized Parametrized Selector
export const selectFilteredProjectTasks = createSelector(
  [selectAllTasks, selectActiveUsers, selectProjectId, selectStatusFilter],
  (tasks, activeUserIds, projectId, statusFilter) => {
    const activeUsersSet = new Set(activeUserIds);

    return tasks.filter(
      (task) =>
        task.projectId === projectId &&
        task.status === statusFilter &&
        activeUsersSet.has(task.assigneeId),
    );
  },
);

export default tasksSlice.reducer;
```

---

### Challenge 3: Global Reset Pattern & Cross-Slice Listener Middleware

#### Scenario

In a multi-tenant enterprise app, when a user triggers `logoutUser.fulfilled` or when an auth interceptor receives a `401 Unauthorized` error:

1. All Redux slices (`userSlice`, `cartSlice`, `notificationSlice`) must reset their state back to `initialState`.
2. A separate **Audit Log Service** must be notified without coupling the auth slice directly to other feature slices.

#### Solution using RTK `listenerMiddleware`

```typescript
import {
  createSlice,
  createAction,
  configureStore,
  createListenerMiddleware,
} from "@reduxjs/toolkit";

// 1. Global Logout Action
export const globalReset = createAction("GLOBAL_RESET");

// 2. Feature Slice with Root Reset Handling
const initialState = { items: [], total: 0 };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    // Intercept global reset action
    builder.addCase(globalReset, () => initialState);
  },
});

// 3. Create Listener Middleware for Side Effects
export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: globalReset,
  effect: async (action, listenerApi) => {
    console.log("[Audit Log] User logged out. Clearing sensitive cache...");

    // Purge local storage / persistent session caches
    localStorage.removeItem("app_session");

    // Optionally cancel pending async requests or dispatch teardown tasks
    listenerApi.cancelActiveListeners();
  },
});

// 4. Root Reducer Wrapper Pattern (Alternative Global Reset Approach)
const combinedReducer = {
  cart: cartSlice.reducer,
};

export const store = configureStore({
  reducer: (state, action) => {
    if (action.type === globalReset.type) {
      // Re-initialize entire state tree to undefined
      state = undefined;
    }
    return configureStore({ reducer: combinedReducer }).reducer(state, action);
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});
```

How do you build a custom Redux Toolkit middleware to catch global API errors and show toast notifications?

Building a custom Redux Toolkit (RTK) middleware to handle global API errors is a clean, production-ready pattern. It decouples error presentation (like showing toast notifications) from your individual UI components and async thunks or RTK Query endpoints.

Here is a step-by-step implementation using **Redux Toolkit Listener Middleware** (the modern RTK standard) and a traditional **Custom Redux Middleware**.

---

### Strategy Overview

```text
┌────────────────────────────────────────────────────────┐
│ 1. API Call Fails                                      │
│    `createAsyncThunk` or `RTK Query` dispatches      │
│    a rejected action (e.g. `api/fetch/rejected`)       │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ 2. Middleware Intercepts Action                        │
│    Checks if action matches `isRejectedWithValue`      │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ 3. Display Toast Notification                          │
│    Extracts error message and triggers toast library    │
│    (e.g., react-toastify, react-hot-toast, Sonner)     │
└────────────────────────────────────────────────────────┘

```

---

### Option 1: Using `createListenerMiddleware` (Recommended Modern RTK)

Redux Toolkit includes `createListenerMiddleware` out-of-the-box. It provides type safety, cancellation controls, and access to `dispatch` and `getState`.

#### Step 1: Create the Error Handler Listener (`middleware/errorListener.js`)

```javascript
import {
  createListenerMiddleware,
  isRejectedWithValue,
} from "@reduxjs/toolkit";
import { toast } from "react-hot-toast"; // or react-toastify / Sonner

export const errorListenerMiddleware = createListenerMiddleware();

errorListenerMiddleware.startListening({
  // Match any rejected action that contains a payload (from rejectWithValue or RTK Query)
  matcher: isRejectedWithValue,
  effect: async (action, listenerApi) => {
    // 1. Extract error details from payload or error object
    const payload = action.payload;
    const status = payload?.status || action.error?.code;

    // 2. Ignore 401 Unauthorized if handled separately by auth refresh logic
    if (status === 401) {
      return;
    }

    // 3. Extract user-friendly error message
    const errorMessage =
      payload?.data?.message ||
      payload?.message ||
      action.error?.message ||
      "An unexpected error occurred. Please try again.";

    // 4. Trigger Toast Notification
    toast.error(errorMessage, {
      id: `error-${status || "generic"}`, // Prevent duplicate toasts for same status
      duration: 4000,
    });

    // Optional: Log error to monitoring tools like Sentry
    console.error(`[Global API Error] Action: ${action.type}`, payload);
  },
});
```

#### Step 2: Register Listener in Redux Store (`app/store.js`)

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { errorListenerMiddleware } from "./middleware/errorListener";
import rootReducer from "./rootReducer";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(errorListenerMiddleware.middleware),
});
```

---

### Option 2: Traditional Custom Redux Middleware

If you prefer a lightweight functional closure middleware:

#### Step 1: Write Custom Middleware (`middleware/rtkQueryErrorLogger.js`)

```javascript
import { isRejectedWithValue } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

export const rtkQueryErrorLogger = (api) => (next) => (action) => {
  // Check if the action is a rejected action from createAsyncThunk or RTK Query
  if (isRejectedWithValue(action)) {
    const status = action.payload?.status;

    // Handle specific status codes if needed
    if (status === 403) {
      toast.error("You do not have permission to perform this action.");
    } else if (status === 500) {
      toast.error("Server error. Our team has been notified.");
    } else {
      const message =
        action.payload?.data?.message ||
        action.payload?.message ||
        "Something went wrong.";

      toast.error(message);
    }
  }

  return next(action);
};
```

#### Step 2: Register Custom Middleware (`app/store.js`)

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { rtkQueryErrorLogger } from "./middleware/rtkQueryErrorLogger";
import { apiSlice } from "./api/apiSlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    // other reducers
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware, rtkQueryErrorLogger),
});
```

---

### Bypassing Toast Notifications for Specific Endpoints

Sometimes you want an endpoint or thunk to handle its errors silently in the UI component without triggering a global toast.

#### Strategy 1: Using `meta` flags in `rejectWithValue`

```javascript
// In your createAsyncThunk:
export const fetchUserQuietly = createAsyncThunk(
  "user/fetchQuietly",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/users/${userId}`);
      return res.data;
    } catch (err) {
      // Pass a custom meta flag to suppress global toast
      return rejectWithValue(err.response.data, {
        suppressToast: true,
      });
    }
  },
);
```

#### Check `meta` flag in Middleware

```javascript
errorListenerMiddleware.startListening({
  matcher: isRejectedWithValue,
  effect: async (action) => {
    // Skip toast if suppressToast flag is present
    if (action.meta?.suppressToast) {
      return;
    }

    const message = action.payload?.message || "Error occurred";
    toast.error(message);
  },
});
```

---

### Benefits of This Pattern

1. **DRY Code:** Eliminates repetitive `try/catch` blocks and `toast.error()` calls inside React components.
2. **Unified Error Parsing:** Handles both standard HTTP `4xx/5xx` responses and network disconnects in one place.
3. **Works for Both Ecosystems:** Compatible with both `createAsyncThunk` and `RTK Query` API slices via RTK's built-in `isRejectedWithValue` matcher.

# **Redux & Redux Toolkit – 22 Senior React Interview Questions and Answers**

Redux is an important topic for senior React developer interviews. You should understand not only definitions but also **how Redux works internally, when to use it, performance implications, and real-world architectural decisions.**

Let's cover all 22 questions with examples using React, JavaScript, TypeScript, and Redux Toolkit (RTK).

# **1. What is Redux, and why is it used in React applications?**

**Redux** is a predictable state management library used to manage and centralize application state.

In React applications, components usually maintain their own state using `useState` or `useReducer`.

However, when multiple components need the same data, managing that state through props becomes complicated.

This problem is called **prop drilling**.

### **Without Redux**

```plaintext

App
 ├── Header
 │    └── CartCount
 ├── ProductList
 │    └── Product
 └── Checkout
      └── CartSummary

```

If CartCount, ProductList, and Checkout need cart data, we may need to pass props through multiple components.

### **With Redux**

```plaintext

             Redux Store
                 |
       ---------------------
       |         |         |
     Header   Product    Checkout
       |         |         |
    CartCount  Product   CartSummary

```

All components can access the shared store.

**Why use Redux?**

1. Centralized state management.
2. Predictable state updates.
3. Easier debugging.
4. Shared state across components.
5. Middleware support.
6. Time-travel debugging.
7. Better management of complex application state.

**Real-world example:**

Consider an e-commerce application.

Redux can manage:

- Shopping cart.
- Logged-in user information.
- Selected products.
- Wishlist.
- Global notifications.
- Checkout workflow.

Note: Redux is not mandatory for every React application. Local component state is often sufficient for simple UI interactions.

# **2. Explain the core principles of Redux (Actions, Reducers, Store).**

Redux is based on three important concepts.

1

**Actions**

Describe what happened.

Example: `ADD_TO_CART`

2

**Reducers**

Decide how the state changes based on an action.

Example: Add a product to the cart.

3

**Store**

Holds the application state and provides dispatch and subscription APIs.

### **Example**

```javascript
const initialState = {
  count: 0,
};

// Action
const incrementAction = {
  type: "INCREMENT",
};

// Reducer
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        count: state.count + 1,
      };

    default:
      return state;
  }
}
```

The store receives the action through `dispatch()` and invokes the reducer to calculate the next state.

# **3. What is a Redux Store? How is it different from React component state?**

A Redux Store is the central object that holds the application's Redux state.

It provides three important methods:

| Method        | Purpose                  |
| ------------- | ------------------------ |
| `getState()`  | Get current state        |
| `dispatch()`  | Dispatch an action       |
| `subscribe()` | Listen for store updates |

### **Redux Store vs React State**

| Feature    | Redux Store                   | React useState                          |
| ---------- | ----------------------------- | --------------------------------------- |
| Scope      | Shared application state      | Component/local state                   |
| Access     | Multiple connected components | Component and descendants through props |
| Updates    | Dispatch actions              | State setter                            |
| Logic      | Reducers                      | Setter or updater function              |
| Debugging  | Redux DevTools                | React DevTools                          |
| Middleware | Supported                     | Not built in                            |

### **React state example**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

### **Redux state example**

```javascript
const count = useSelector((state) => state.counter.value);

const dispatch = useDispatch();

<button onClick={() => dispatch(increment())}>{count}</button>;
```

**Interview point:** Use local state for component-specific UI state, and Redux when multiple features need coordinated access to shared state.

# **4. Describe the flow of data in a Redux application.**

Redux follows a **unidirectional data flow**.

[Full-Stack Data Flow in React: With and Without Redux - DEV Community](https://images.openai.com/static-rsc-4/UAE1sJX8oaH8VtksYbdPNQ831xufLOItUHIBvfB0KLEvqnEgIaQ5I7SSCmJoItYQzCwaNQEFIUktOdZG6yB5MpLvlh6TzTqWa9qMBNjnhDpKrMwTraQ18ABY96OZ4lQl8H77IklCwpbT4IRIZ-SVIZ1xnATEP9i0zVa33NpluPw?purpose=inline)

[dev.to](https://dev.to/rarai365/full-stack-data-flow-in-react-with-and-without-redux-4eg7?utm_source=chatgpt.com)

### **Step-by-step flow**

1. User interacts with a React component.
2. Component dispatches an action.
3. Middleware can intercept or process the action.
4. Reducer receives the action and current state.
5. Reducer calculates the next state.
6. Redux Store saves the new state.
7. React-Redux detects relevant changes.
8. Components subscribed to the changed state re-render.

### **Example**

```javascript
// Component
dispatch(increment());

// Action
{
  type: "counter/increment";
}

// Reducer
state.value += 1;

// Store
{
  counter: {
    value: 1;
  }
}

// Component receives updated value
```

Remember:

**UI → Dispatch → Middleware → Reducer → Store → UI**

# **5. Why is immutability important in Redux, and how is it achieved?**

Immutability means not modifying the existing state directly.

Instead, we create a new state representation when updating data.

### **Incorrect approach in traditional Redux**

```javascript
function reducer(state, action) {
  state.count++;

  return state;
}
```

This modifies the existing object.

It can cause problems with change detection and debugging.

### **Correct approach**

```javascript
function reducer(state, action) {
  if (action.type === "INCREMENT") {
    return {
      ...state,
      count: state.count + 1,
    };
  }

  return state;
}
```

### **How Redux Toolkit simplifies immutability**

Redux Toolkit uses Immer internally.

```javascript
const counterSlice = createSlice({
  name: "counter",

  initialState: {
    count: 0,
  },

  reducers: {
    increment(state) {
      state.count++;
    },
  },
});
```

This looks like direct mutation, but Immer produces an immutable next state.

**Senior interview point:**

Immutability enables predictable updates, efficient reference-based change detection, reliable debugging, and memoized selector behavior.

# **6. What are Redux Actions and Action Creators?**

### **Redux Action**

An action is a plain JavaScript object that describes an event or something that happened.

Every Redux action must have a `type` property.

```javascript
const action = {
  type: "ADD_TO_CART",
  payload: {
    id: 101,
    name: "Laptop",
    price: 50000,
  },
};
```

### **Action Creator**

An action creator is a function that returns an action object.

```javascript
function addToCart(product) {
  return {
    type: "ADD_TO_CART",
    payload: product,
  };
}
```

Usage:

```javascript
dispatch(addToCart(product));
```

### **Difference**

| Action                             | Action Creator        |
| ---------------------------------- | --------------------- |
| Object                             | Function              |
| Describes an event                 | Creates an action     |
| Contains type and optional payload | Returns action object |

In Redux Toolkit, `createSlice()` automatically generates action creators.

# **7. Explain the role of Reducers in Redux.**

A reducer is a pure function responsible for calculating the next state based on the current state and dispatched action.

### **Syntax**

```javascript
(state, action) => newState;
```

### **Example**

```javascript
const initialState = {
  count: 0,
};

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        count: state.count + 1,
      };

    case "DECREMENT":
      return {
        ...state,
        count: state.count - 1,
      };

    default:
      return state;
  }
}
```

### **Important reducer rules**

1. Reducers should be pure functions.
2. Avoid API calls inside reducers.
3. Avoid asynchronous operations inside reducers.
4. Do not modify state directly in traditional Redux.
5. Return the previous state if the action is not handled.

**Interview scenario:**

What happens if a reducer returns `undefined`?

For an ordinary dispatched action, Redux expects a valid next state. Returning `undefined` causes an error.

# **8. What is a Redux Selector? Why and when would you use it?**

A selector is a function that extracts specific data from the Redux Store.

### **Example**

```javascript
const selectCartItems = (state) => state.cart.items;

const selectCartCount = (state) => state.cart.items.length;
```

Usage:

```javascript
const cartItems = useSelector(selectCartItems);
const cartCount = useSelector(selectCartCount);
```

### **Why use selectors?**

- Avoid repeating state access logic.
- Improve code readability.
- Encapsulate state structure.
- Reuse derived data calculations.
- Support memoization.

### **Example: Derived selector**

```javascript
const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
```

A selector calculates the total without storing a separate duplicate value in Redux.

# **9. Difference between Redux Thunk and Redux Saga?**

Both Redux Thunk and Redux Saga help manage asynchronous operations.

| Feature         | Redux Thunk                  | Redux Saga           |
| --------------- | ---------------------------- | -------------------- |
| Approach        | Functions                    | Generator functions  |
| Complexity      | Simple                       | More complex         |
| Async handling  | async/await, promises        | Generator effects    |
| Cancellation    | Manual, e.g. AbortController | Cancellation effects |
| Testing         | Relatively simple            | Effect-based testing |
| Best suited for | Common API calls             | Complex workflows    |

### **Redux Thunk example**

Thunk allows you to dispatch a function instead of only a plain action object.

```javascript
const fetchUsers = () => async (dispatch) => {
  dispatch({ type: "users/loading" });

  try {
    const response = await fetch("/api/users");
    const users = await response.json();

    dispatch({
      type: "users/success",
      payload: users,
    });
  } catch (error) {
    dispatch({
      type: "users/error",
      payload: error.message,
    });
  }
};
```

### **Redux Saga example**

```javascript
import { call, put, takeLatest } from "redux-saga/effects";

function* fetchUsersSaga() {
  try {
    const users = yield call(fetchUsersApi);

    yield put({
      type: "users/success",
      payload: users,
    });
  } catch (error) {
    yield put({
      type: "users/error",
      payload: error.message,
    });
  }
}

function* watchUsers() {
  yield takeLatest("users/fetch", fetchUsersSaga);
}
```

**When to use which?**

- Thunk: CRUD operations, normal API requests, simple async workflows.
- Saga: Complex orchestration, background workflows, cancellation, debouncing and coordination of multiple effects.

Senior-level point: Redux Toolkit includes thunk by default. Saga is an additional dependency and is not necessary for most applications.

# **10. What is Redux Middleware? Give examples.**

Middleware is a function that runs between dispatching an action and the reducer processing it.

It can inspect, modify, delay, log, or handle actions.

### **Redux middleware flow**

```plaintext

Component
    |
 dispatch(action)
    |
 Middleware 1
    |
 Middleware 2
    |
 Reducer
    |
 Store Update

```

### **Common middleware**

| Middleware              | Purpose                        |
| ----------------------- | ------------------------------ |
| Redux Thunk             | Async logic                    |
| Redux Saga              | Complex async workflows        |
| Redux Logger            | Log actions and state          |
| RTK Listener Middleware | React to actions/state changes |
| Custom Middleware       | Application-specific logic     |

### **Example: Logger middleware**

```javascript
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Previous:", store.getState());

  const result = next(action);

  console.log("Action:", action);
  console.log("Next:", store.getState());

  return result;
};
```

Here:

- `store`: Redux store API.
- `next`: Passes action to the next middleware.
- `action`: Current dispatched action.

# **11. Explain the purpose of middleware like Redux Thunk.**

Redux Thunk enables asynchronous logic in Redux.

Normally, Redux dispatch expects a plain action object.

```javascript
dispatch({
  type: "INCREMENT",
});
```

But API calls require asynchronous execution.

Thunk allows this:

```javascript
dispatch(async (dispatch) => {
  const response = await fetch("/api/users");

  const users = await response.json();

  dispatch({
    type: "users/loaded",
    payload: users,
  });
});
```

**Important:** Thunk middleware checks whether the dispatched value is a function. If it is, it invokes the function with `dispatch`, `getState`, and optionally an extra argument.

# **12. How does middleware handle actions in Redux flow?**

Middleware uses a nested function structure.

```javascript
const middleware = (store) => (next) => (action) => {
  // Before reducer
  console.log("Before:", action);

  const result = next(action);

  // After reducer
  console.log("After:", store.getState());

  return result;
};
```

### **Important concepts**

**Before&#x20;**`next(action)`

- Inspect action.
- Log information.
- Validate action.
- Trigger conditional logic.

**After&#x20;**`next(action)`

- Read updated state.
- Perform post-dispatch side effects.

Important distinction: `next(action)` forwards the action to the next middleware. It eventually reaches the reducer unless a middleware intercepts it.

# **13. What are the main features of Redux Toolkit?**

Redux Toolkit (RTK) is the officially recommended approach for writing Redux applications.

Its main features include:

1. `configureStore()` – Simplifies store creation.
2. `createSlice()` – Combines reducers and action creators.
3. `createAsyncThunk()` – Handles common async request lifecycles.
4. `createEntityAdapter()` – Helps manage normalized entity collections.
5. Immer integration – Simplifies immutable updates.
6. Default middleware – Includes thunk and development checks.
7. Redux DevTools integration.
8. RTK Query – Data fetching and caching solution.

### **Example**

```javascript
import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",

  initialState: {
    count: 0,
  },

  reducers: {
    increment: (state) => {
      state.count++;
    },
  },
});

export const { increment } = counterSlice.actions;

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});
```

# **14. Explain the concept of Slices in Redux Toolkit.**

A slice represents a specific portion of the application state along with its reducers and generated action creators.

For example:

- User slice.
- Cart slice.
- Product slice.
- Notification slice.

### **Example**

```javascript
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    total: 0,
  },

  reducers: {
    addItem(state, action) {
      state.items.push(action.payload);
    },

    removeItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    clearCart(state) {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
```

Each slice handles its own state and related actions.

# **15. Why might someone prefer RTK over traditional Redux?**

Traditional Redux requires more boilerplate.

### **Traditional Redux**

You generally create:

- Action types.
- Action creators.
- Reducers.
- Store configuration.
- Middleware configuration.

### **Redux Toolkit**

RTK simplifies these tasks using `createSlice()` and `configureStore()`.

| Traditional Redux        | Redux Toolkit           |
| ------------------------ | ----------------------- |
| Manual action types      | Automatically generated |
| Manual action creators   | Automatically generated |
| Switch-case reducers     | Slice reducers          |
| Manual immutable updates | Immer                   |
| Manual middleware setup  | Good defaults           |
| More boilerplate         | Less boilerplate        |

**Interview answer:** RTK improves developer productivity, reduces repetitive code, provides sensible defaults, and makes Redux applications easier to maintain.

# **16. Benefits of using createSlice() in Redux Toolkit.**

`createSlice()` combines three things:

1. Slice name.
2. Initial state.
3. Reducer functions.

It automatically generates action creators and action types.

### **Example**

```javascript
const userSlice = createSlice({
  name: "user",

  initialState: {
    name: "",
    isLoggedIn: false,
  },

  reducers: {
    login(state, action) {
      state.name = action.payload;
      state.isLoggedIn = true;
    },

    logout(state) {
      state.name = "";
      state.isLoggedIn = false;
    },
  },
});
```

Automatically generated:

```javascript
userSlice.actions.login("Sudhir");
userSlice.actions.logout();
```

Benefits:

- Less boilerplate.
- Better maintainability.
- Automatic action generation.
- Immer-powered updates.
- Feature-based code organization.

# **17. How does RTK simplify Redux setup compared to traditional Redux?**

### **Traditional Redux store**

```javascript
import { createStore } from "redux";

const store = createStore(rootReducer);
```

You typically need additional manual configuration for middleware and DevTools.

### **RTK store**

```javascript
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
  },
});
```

`configureStore()` automatically:

- Combines reducer objects.
- Adds thunk middleware.
- Configures Redux DevTools integration.
- Adds development-time checks.
- Provides good default middleware configuration.

This makes store setup much simpler.

# **18. Explain Redux State Normalization and its advantages.**

State normalization means storing relational data in a structured format instead of deeply nested objects or duplicated arrays.

### **Non-normalized state**

```javascript
const state = {
  posts: [
    {
      id: 1,
      title: "React",
      author: {
        id: 10,
        name: "John",
      },
    },
    {
      id: 2,
      title: "Redux",
      author: {
        id: 10,
        name: "John",
      },
    },
  ],
};
```

Problem: Author information is duplicated.

### **Normalized state**

```javascript
const state = {
  users: {
    byId: {
      10: {
        id: 10,
        name: "John",
      },
    },
    allIds: [10],
  },

  posts: {
    byId: {
      1: {
        id: 1,
        title: "React",
        authorId: 10,
      },
      2: {
        id: 2,
        title: "Redux",
        authorId: 10,
      },
    },
    allIds: [1, 2],
  },
};
```

### **Advantages**

1. Avoids duplicated data.
2. Faster entity lookup using IDs.
3. Easier updates.
4. Better data consistency.
5. Reduces unnecessary nested updates.

RTK provides `createEntityAdapter()` to simplify normalized entity management.

# **19. Explain Time-Travel Debugging with Redux DevTools.**

Time-travel debugging allows developers to inspect previous Redux states and actions.

Redux DevTools records dispatched actions and the corresponding state changes.

[Redux Essentials, Part 7: RTK Query Basics | Redux](https://images.openai.com/static-rsc-4/R3qfZ97EeeFjEkh5VgwA0jrpPTXY5Zmzef7vch_nEL3J0ISduIFrg2Qp7O9Q6CacAjJO6hs6qmC2CnFIrJsIpid1fk-S5TtK104Bda0TqRlIpvmtzTZEBxsgW4SIOmT82VMliZnZZCrmrGFqwZcH6ix7sUW8ymCuATprRy8Zr6k?purpose=inline)

[redux.js.org](https://redux.js.org/tutorials/essentials/part-7-rtk-query-basics?utm_source=chatgpt.com)

### **Example**

Suppose the following actions are dispatched:

```javascript
dispatch(increment());
dispatch(increment());
dispatch(decrement());
dispatch(increment());
```

State history:

| Action    | Counter |
| --------- | ------- |
| Initial   | 0       |
| increment | 1       |
| increment | 2       |
| decrement | 1       |
| increment | 2       |

Using Redux DevTools, you can:

- Inspect previous states.
- Inspect dispatched actions.
- See state differences.
- Jump to an earlier state.
- Replay actions.

**Why is it useful?**

When a bug occurs, developers can inspect the sequence of actions that produced the unexpected state.

# **20. How does memoization play a role in Redux selectors?**

Memoization means caching the result of a function and recalculating it only when its relevant inputs change.

Redux Toolkit re-exports `createSelector` from Reselect.

### **Without memoization**

```javascript
const selectCompletedTodos = (state) =>
  state.todos.filter((todo) => todo.completed);
```

Every selector execution creates a new array.

This can cause unnecessary component updates.

### **With memoization**

```javascript
import { createSelector } from "@reduxjs/toolkit";

const selectTodos = (state) => state.todos;

const selectCompletedTodos = createSelector(
  [selectTodos],

  (todos) => todos.filter((todo) => todo.completed),
);
```

Now the result is cached while the input reference remains unchanged.

### **React usage**

```javascript
const completedTodos = useSelector(selectCompletedTodos);
```

### **Benefits**

- Avoids repeated expensive calculations.
- Preserves result references.
- Reduces unnecessary re-renders.
- Improves performance for derived data.

**Senior interview point:** Memoization is useful for expensive calculations and derived objects or arrays. Don't memoize every selector unnecessarily.

# **21. What are the potential drawbacks of overusing Redux?**

Redux is powerful, but using it for every state variable can introduce unnecessary complexity.

### **Common drawbacks**

1. More boilerplate and architectural overhead.
2. Additional dependencies.
3. More complicated debugging for simple state.
4. Global state can become difficult to maintain.
5. Developers may duplicate server data in Redux.
6. Poorly designed selectors can cause performance issues.
7. Excessive coupling between unrelated features.

### **Example**

Consider a modal open/close state.

Using Redux:

```javascript
dispatch(openModal());
dispatch(closeModal());
```

Using React:

```javascript
const [isOpen, setIsOpen] = useState(false);
```

The second approach is simpler.

### **When should you use what?**

| State                   | Recommended approach               |
| ----------------------- | ---------------------------------- |
| Modal visibility        | useState                           |
| Input field value       | useState                           |
| Tab selection           | useState                           |
| Shared cart             | Redux                              |
| Global user session     | Redux or Context                   |
| Server API caching      | RTK Query or another query library |
| Complex shared workflow | Redux                              |

# **22. Difference between Action Creators and Action Types.**

These are two different concepts.

### **Action Type**

A string that identifies the action.

```javascript
const ADD_TO_CART = "cart/add";
```

### **Action Creator**

A function that creates the action object.

```javascript
const addToCart = (product) => ({
  type: ADD_TO_CART,
  payload: product,
});
```

### **Action**

The actual object returned.

```javascript
{
  type: "cart/add",
  payload: {
    id: 1,
    name: "Laptop"
  }
}
```

### **Comparison**

| Concept        | Example           | Responsibility    |
| -------------- | ----------------- | ----------------- |
| Action type    | `"cart/add"`      | Identifies action |
| Action creator | `addToCart()`     | Creates action    |
| Action         | `{type, payload}` | Describes event   |

In RTK, `createSlice()` automatically generates both action types and action creators.

# **23. Complete Redux Toolkit Architecture – React + TypeScript**

Let's combine the concepts into one practical example.

We will implement a shopping cart using:

- React
- TypeScript
- Redux Toolkit
- React-Redux
- `createSlice`
- `configureStore`
- `useSelector`
- `useDispatch`

### **Project structure**

```plaintext

src/
├── app/
│   └── store.ts
│
├── features/
│   └── cart/
│       ├── cartSlice.ts
│       ├── cartSelectors.ts
│       └── Cart.tsx
│
├── App.tsx
└── main.tsx

```

### **Step 1: Install packages**

```bash
npm install @reduxjs/toolkit react-redux
```

### **Step 2: Create cartSlice.ts**

```typescript
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: Product[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },

    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    incrementQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((item) => item.id === action.payload);

      if (item) item.quantity++;
    },

    decrementQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((item) => item.id === action.payload);

      if (item && item.quantity > 1) {
        item.quantity--;
      }
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
```

### **Step 3: Create store.ts**

```typescript
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
```

### **Step 4: Create typed hooks**

```typescript
// app/hooks.ts

import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export const useAppSelector = useSelector.withTypes<RootState>();
```

### **Step 5: Provide the Redux Store**

```typescript
// main.tsx

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App";
import { store } from "./app/store";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

### **Step 6: Create selectors**

```typescript
// cartSelectors.ts

import type { RootState } from "../../app/store";

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
```

### **Step 7: Create Cart component**

```typescript
import {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./cartSlice";

import {
  selectCartItems,
  selectCartTotal,
  selectCartCount
} from "./cartSelectors";

import {
  useAppDispatch,
  useAppSelector
} from "../../app/hooks";

export default function Cart() {
  const dispatch = useAppDispatch();

  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const count = useAppSelector(selectCartCount);

  return (
    <div>
      <h2>Shopping Cart ({count})</h2>

      <button
        onClick={() =>
          dispatch(addItem({
            id: 1,
            name: "Laptop",
            price: 50000,
            quantity: 1
          }))
        }
      >
        Add Laptop
      </button>

      {items.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <button
            onClick={() =>
              dispatch(decrementQuantity(item.id))
            }
          >
            -
          </button>

          {item.quantity}

          <button
            onClick={() =>
              dispatch(incrementQuantity(item.id))
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch(removeItem(item.id))
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={() => dispatch(clearCart())}>
        Clear Cart
      </button>
    </div>
  );
}
```

# **24. Senior React Developer – Scenario-Based Redux Interview Questions**

Knowing definitions is not enough for senior-level interviews. You should also understand how to handle real-world problems.

| #   | Scenario                                        | What interviewer expects          |
| --- | ----------------------------------------------- | --------------------------------- |
| 1   | Two components update the same cart item        | Shared state consistency          |
| 2   | API response arrives after user changes filters | Race condition handling           |
| 3   | Redux component re-renders unnecessarily        | Selector optimization             |
| 4   | API fails after optimistic update               | Rollback strategy                 |
| 5   | 50,000 transactions stored in Redux             | Normalization and virtualization  |
| 6   | Multiple API calls depend on each other         | Async orchestration               |
| 7   | User logs out                                   | Reset sensitive application state |
| 8   | Multiple components dispatch duplicate requests | Request deduplication             |
| 9   | WebSocket sends 100 updates per second          | Batching and update strategy      |
| 10  | Redux state disappears after refresh            | Persistence and rehydration       |
| 11  | One slice becomes too large                     | Feature-based decomposition       |
| 12  | Two browser tabs update the same data           | Cross-tab synchronization         |
| 13  | API returns outdated data                       | Cache invalidation                |
| 14  | Redux DevTools exposes sensitive data           | Production security configuration |
| 15  | Middleware dispatches another action            | Preventing dispatch loops         |

## **25. Test your Redux knowledge**

**Redux knowledge check**

0/6 answered

**1. Which Redux function creates a new state based on the current state and action?**

Action creator

Reducer

Selector

Middleware

**2. What does createSlice() automatically generate?**

Only reducers

Only middleware

Action creators and action types

API endpoints

**3. Which Redux Toolkit feature helps with server data fetching and caching?**

RTK Query

createSlice

useReducer

Redux Logger

**4. What does next(action) do inside middleware?**

Deletes the action

Passes the action to the next middleware

Resets the store

Calls a React component

**5. Why use createSelector()?**

To create reducers

To memoize derived data

To dispatch actions

To create middleware

**6. Which state should normally remain local to a component?**

Shared shopping cart

Global authentication state

Modal visibility used by one component

Shared notification queue

Submit answers

## **Final interview revision – Important concepts to remember**

| Topic          | Key takeaway                      |
| -------------- | --------------------------------- |
| Redux          | Centralized state management      |
| Action         | Describes an event                |
| Reducer        | Calculates next state             |
| Store          | Holds Redux state                 |
| Middleware     | Intercepts dispatched actions     |
| Thunk          | Handles async logic               |
| Saga           | Orchestrates complex side effects |
| Selector       | Reads or derives state            |
| createSlice    | Generates reducers and actions    |
| configureStore | Simplifies store configuration    |
| Immer          | Simplifies immutable updates      |
| RTK Query      | API fetching and caching          |
| Normalization  | Stores entities by ID             |
| Memoization    | Avoids repeated calculations      |
| DevTools       | Debugging and state history       |

**My recommendation for senior React interviews:** Focus especially on Redux Toolkit, RTK Query, async race conditions, normalized state, memoized selectors, optimistic updates, middleware, and performance with large datasets. These topics demonstrate practical architecture knowledge rather than just familiarity with Redux terminology.
