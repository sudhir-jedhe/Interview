# Syntax & Mechanics

`useReducer` is a built-in React Hook designed for managing **complex local component state**. It is an alternative to `useState` that follows the Redux pattern: state transitions are handled by a central **reducer function** in response to dispatched **actions**.

---

## 1. Syntax & Mechanics

```js
const [state, dispatch] = useReducer(reducer, initialState, initFn?);

```

- **`state`**: The current state value.
- **`dispatch`**: A stable function used to trigger state changes by sending an action object (`dispatch({ type: 'ACTION_NAME', payload: data })`).
- **`reducer`**: A pure function `(state, action) => newState` that computes the next state.
- **`initialState`**: The initial state value.
- **`initFn`** _(Optional)_: An initializer function used for lazy initialization (e.g., reading from `localStorage`).

---

## 2. Complete TypeScript Example

Here is a full example of a multi-step checkout form managing inter-dependent fields, loading flags, and error states:

```js
import React, { useReducer } from 'react';

// 1. State Shape Interface
interface CheckoutState {
  step: number;
  email: string;
  promoCode: string;
  discount: number;
  isApplyingPromo: boolean;
  error: string | null;
}

// 2. Action Types
type CheckoutAction =
  | { type: 'SET_FIELD'; field: keyof CheckoutState; value: any }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'START_PROMO_APPLY' }
  | { type: 'PROMO_SUCCESS'; discount: number }
  | { type: 'PROMO_ERROR'; error: string };

const initialState: CheckoutState = {
  step: 1,
  email: '',
  promoCode: '',
  discount: 0,
  isApplyingPromo: false,
  error: null,
};

// 3. Pure Reducer Function (Isolated from UI rendering)
function checkoutReducer(state: CheckoutState, action: CheckoutAction): CheckoutState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value,
        error: null,
      };
    case 'NEXT_STEP':
      return { ...state, step: state.step + 1 };
    case 'PREV_STEP':
      return { ...state, step: Math.max(1, state.step - 1) };
    case 'START_PROMO_APPLY':
      return { ...state, isApplyingPromo: true, error: null };
    case 'PROMO_SUCCESS':
      return {
        ...state,
        isApplyingPromo: false,
        discount: action.discount,
      };
    case 'PROMO_ERROR':
      return {
        ...state,
        isApplyingPromo: false,
        error: action.error,
      };
    default:
      return state;
  }
}

// 4. Component
export function CheckoutForm() {
  const [state, dispatch] = useReducer(checkoutReducer, initialState);

  const handleApplyPromo = async () => {
    dispatch({ type: 'START_PROMO_APPLY' });

    try {
      // Simulate API verification
      await new Promise((res) => setTimeout(res, 1000));
      if (state.promoCode === 'SAVE20') {
        dispatch({ type: 'PROMO_SUCCESS', discount: 20 });
      } else {
        dispatch({ type: 'PROMO_ERROR', error: 'Invalid Promo Code' });
      }
    } catch {
      dispatch({ type: 'PROMO_ERROR', error: 'Failed to verify code' });
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Checkout — Step {state.step} of 2</h2>

      {state.error && (
        <p style={{ color: 'red', background: '#fee2e2', padding: '8px', borderRadius: '4px' }}>
          {state.error}
        </p>
      )}

      {state.step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label>Email Address</label>
          <input
            type="email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })
            }
          />

          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Promo Code (e.g. SAVE20)"
              value={state.promoCode}
              onChange={(e) =>
                dispatch({ type: 'SET_FIELD', field: 'promoCode', value: e.target.value })
              }
            />
            <button onClick={handleApplyPromo} disabled={state.isApplyingPromo}>
              {state.isApplyingPromo ? 'Checking...' : 'Apply'}
            </button>
          </div>

          {state.discount > 0 && (
            <p style={{ color: 'green' }}>{state.discount}% Discount Applied!</p>
          )}

          <button onClick={() => dispatch({ type: 'NEXT_STEP' })}>Next Step →</button>
        </div>
      )}

      {state.step === 2 && (
        <div>
          <h3>Review Order</h3>
          <p>Email: {state.email}</p>
          <p>Discount: {state.discount}%</p>
          <button onClick={() => dispatch({ type: 'PREV_STEP' })}>← Back</button>
        </div>
      )}
    </div>
  );
}

```

---

## 3. When to Prefer `useReducer` Over `useState`

| Scenario                   | `useState`                                                               | `useReducer`                                                                                             |
| -------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| **State Type**             | Primitives or simple independent properties.                             | Deeply nested objects or arrays.                                                                         |
| **Interdependent Updates** | Requires calling multiple `setState` functions sequentially.             | A single `dispatch` action updates multiple state properties atomically.                                 |
| **Business Logic**         | Embedded inside JSX event handlers.                                      | Moved out of the component into a pure, testable reducer function.                                       |
| **Context Integration**    | Passing setters causes child re-renders unless wrapped in `useCallback`. | The `dispatch` reference is **guaranteed to be stable** across renders, making it ideal for Context API. |

---

## 4. Key Rules

1. **Reducers Must Be Pure:** Never mutate existing state directly (e.g., `state.count++`). Always return a new object reference (`return { ...state, count: state.count + 1 }`).
2. **No Side Effects Inside the Reducer:** Reducers should only compute the next state. Never perform API calls, timers, or random number generation inside a reducer function. Place side effects inside event handlers or `useEffect`.

Show how to create a global state provider by combining useReducer and React Context API.
Combining **`useReducer`** with **React Context API** creates a light, Redux-like global state architecture natively inside React—without installing external packages.

To optimize performance, we split the state and dispatch into **two separate contexts**. This ensures that components that only dispatch actions (like buttons) won't re-render when global state updates.

---

### Step 1: Create the Types, Reducer, and Contexts (`StoreContext.tsx`)

This file contains the initial state, pure reducer, dual contexts, and custom consumption hooks:

```js
// src/StoreContext.tsx
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// 1. Types
export interface User {
  name: string;
  email: string;
}

export interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  notifications: string[];
}

export type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'TOGGLE_THEME' }
  | { type: 'ADD_NOTIFICATION'; payload: string }
  | { type: 'DISMISS_NOTIFICATION'; payload: number };

// 2. Initial State
const initialState: AppState = {
  user: { name: 'Alex', email: 'alex@example.com' },
  theme: 'light',
  notifications: [],
};

// 3. Pure Reducer Function
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };

    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((_, i) => i !== action.payload),
      };

    default:
      return state;
  }
}

// 4. Create Dual Contexts (State & Dispatch separated for performance)
const StateContext = createContext<AppState | undefined>(undefined);
const DispatchContext = createContext<React.Dispatch<AppAction> | undefined>(undefined);

// 5. Global Provider Component
export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

// 6. Custom Consumption Hooks
export function useGlobalState() {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a StoreProvider');
  }
  return context;
}

export function useGlobalDispatch() {
  const context = useContext(DispatchContext);
  if (!context) {
    throw new Error('useGlobalDispatch must be used within a StoreProvider');
  }
  return context;
}

```

---

### Step 2: Wrap Your Application (`App.tsx`)

Wrap your root layout or main application component with `<StoreProvider>`:

```js
// src/App.tsx
import React from "react";
import { StoreProvider } from "./StoreContext";
import { Header } from "./Header";
import { NotificationList } from "./NotificationList";

export function App() {
  return (
    <StoreProvider>
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <Header />
        <hr style={{ margin: "20px 0" }} />
        <NotificationList />
      </div>
    </StoreProvider>
  );
}

export default App;
```

---

### Step 3: Consume in Components

Components can now selectively read state or dispatch actions:

#### A. Action-Only Component (`Header.tsx`)

This component uses `useGlobalDispatch()`. Because dispatch function references are guaranteed to be stable by React, this component **will not re-render when global state changes**.

```js
// src/Header.tsx
import React from "react";
import { useGlobalState, useGlobalDispatch } from "./StoreContext";

export function Header() {
  const { user, theme } = useGlobalState();
  const dispatch = useGlobalDispatch();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h2>Welcome, {user ? user.name : "Guest"}</h2>
        <p>
          Current Theme: <strong>{theme}</strong>
        </p>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
          Toggle Theme
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "ADD_NOTIFICATION",
              payload: `Notification at ${new Date().toLocaleTimeString()}`,
            })
          }
        >
          Send Alert
        </button>
      </div>
    </header>
  );
}
```

#### B. State Reader Component (`NotificationList.tsx`)

```js
// src/NotificationList.tsx
import React from "react";
import { useGlobalState, useGlobalDispatch } from "./StoreContext";

export function NotificationList() {
  const { notifications } = useGlobalState();
  const dispatch = useGlobalDispatch();

  if (notifications.length === 0) {
    return <p style={{ color: "#666" }}>No new notifications.</p>;
  }

  return (
    <div>
      <h3>Notifications ({notifications.length})</h3>
      <ul>
        {notifications.map((note, index) => (
          <li key={index} style={{ marginBottom: "6px" }}>
            {note}{" "}
            <button
              onClick={() =>
                dispatch({ type: "DISMISS_NOTIFICATION", payload: index })
              }
              style={{ color: "red", cursor: "pointer" }}
            >
              Dismiss
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

### Why Split State and Dispatch Contexts?

1. **Re-render Prevention:** In a unified context (`<Context.Provider dispatch state, value="{{" }}>`), every component using `useContext` re-renders every time `state` changes.
2. **Stable Actions:** By putting `dispatch` in its own context, components that only perform actions (e.g., header toggle buttons or trigger hooks) remain isolated from state updates.
