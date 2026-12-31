### **Solution 3: Memoized selectors**

Use Reselect or Redux Toolkit's `createSelector()`.

```javascript
import { createSelector } from "@reduxjs/toolkit";

const selectUsers = state => state.users;

const selectActiveUsers = createSelector(
  [selectUsers],
  users => users.filter(user => user.active)
);
```

The selector memoizes its result based on its input values.

**Senior-level point:** Memoization is especially useful when selectors perform expensive calculations or return newly created objects and arrays.

## **12. Why is **`useSyncExternalStore`** useful for external stores?**

`useSyncExternalStore` is a React hook designed to subscribe to state managed outside React.

Examples of external stores:

- Redux.
- Custom JavaScript stores.
- Browser APIs.
- Shared state managers.

### **Basic syntax**

```javascript
const state = useSyncExternalStore(
  subscribe,
  getSnapshot,
  getServerSnapshot
);
```

Parameters:

| Parameter           | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `subscribe`         | Registers a change listener and returns cleanup |
| `getSnapshot`       | Reads the current state snapshot                |
| `getServerSnapshot` | Optional snapshot for server rendering          |

### **Example**

```javascript
import { useSyncExternalStore } from "react";

function createCounterStore() {
  let count = 0;
  const listeners = new Set();

  function subscribe(listener) {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  }

  function getSnapshot() {
    return count;
  }

  function increment() {
    count++;

    listeners.forEach(listener => listener());
  }

  return {
    subscribe,
    getSnapshot,
    increment
  };
}

const counterStore = createCounterStore();

function Counter() {
  const count = useSyncExternalStore(
    counterStore.subscribe,
    counterStore.getSnapshot
  );

  return (
    <button onClick={counterStore.increment}>
      Count: {count}
    </button>
  );
}
```

### **Why not just use **`useEffect`**?**

A basic manual subscription might look like:

```javascript
useEffect(() => {
  const unsubscribe = store.subscribe(() => {
    setState(store.getState());
  });

  return unsubscribe;
}, []);
```

This can introduce timing issues between rendering, reading the initial snapshot, and subscribing to changes.

`useSyncExternalStore` is designed to coordinate external-store updates with React's rendering model and avoid inconsistent snapshots during concurrent rendering.

**Interview answer:** `useSyncExternalStore` provides a consistent and concurrency-safe way for React components to subscribe to external state sources.

## **13. What is the difference between Redux and Context API?**

Both can share state across components, but their purposes and capabilities differ.

### **Context API**

Context shares values across a component tree without passing props through every intermediate component.

Example:

```javascript
const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Dashboard />
    </ThemeContext.Provider>
  );
}

function Dashboard() {
  const theme = useContext(ThemeContext);

  return <div>Current theme: {theme}</div>;
}
```

### **Redux**

Redux provides a dedicated state management architecture.

```javascript
const user = useSelector(state => state.user);

const dispatch = useDispatch();

dispatch({
  type: "UPDATE_USER",
  payload: newUser
});
```

### **Comparison**

| Feature                 | Context API                       | Redux                                   |
| ----------------------- | --------------------------------- | --------------------------------------- |
| Main purpose            | Share values                      | Manage application state                |
| Provider                | Required                          | Required through Redux Provider         |
| Reducers                | Optional with useReducer          | Central part of Redux architecture      |
| Middleware              | Not built in                      | Supported                               |
| DevTools                | Limited                           | Redux DevTools                          |
| Async workflows         | Implement separately              | Thunks and middleware                   |
| Selective subscriptions | Not built into Context itself     | Supported through React-Redux selectors |
| Best use case           | Theme, locale, dependency sharing | Complex shared application state        |

### **Real-world recommendation**

For a React application:

- Theme and language preferences: Context.
- Simple local form state: `useState`.
- Complex local state transitions: `useReducer`.
- Complex shared application state: Redux Toolkit.

Context is not inherently bad for performance, and Redux is not automatically faster. Architecture and update patterns matter.

## **14. What happens if one subscriber throws an exception?**

Consider:

```javascript
store.subscribe(() => {
  console.log("Listener 1");
});

store.subscribe(() => {
  throw new Error("Listener failed");
});

store.subscribe(() => {
  console.log("Listener 3");
});
```

If the store notifies listeners using:

```javascript
listeners.forEach(listener => listener());
```

When the second listener throws, the exception propagates and stops the current `forEach()` execution.

As a result, the third listener does not execute.

### **Improved notification implementation**

```javascript
function notifyListeners(listeners) {
  const errors = [];

  for (const listener of listeners.slice()) {
    try {
      listener();
    } catch (error) {
      errors.push(error);
    }
  }

  if (errors.length > 0) {
    throw new AggregateError(
      errors,
      "One or more listeners failed"
    );
  }
}
```

Now every listener is attempted, and errors are reported afterward.

### **Important Redux distinction**

The standard Redux store does not provide this exact error-aggregation behavior. A subscriber exception can propagate and interrupt notification of subsequent listeners.

**Senior-level point:** Error handling policy should be explicit. Catching subscriber errors and continuing is a custom store design decision, not behavior you should assume from Redux.

## **15. How would you implement Redux middleware in your custom store?**

Middleware allows us to intercept actions before they reach the reducer.

The standard Redux middleware signature is:

```javascript
const middleware = storeAPI => next => action => {
  // Custom logic
  return next(action);
};
```

### **Step 1: Create logger middleware**

```javascript
const loggerMiddleware = store => next => action => {
  console.log("Action:", action);

  const result = next(action);

  console.log("Updated state:", store.getState());

  return result;
};
```

### **Step 2: Create custom middleware application**

```javascript
function applyMiddleware(...middlewares) {
  return createStore => (...args) => {
    const store = createStore(...args);

    let dispatch = () => {
      throw new Error(
        "Dispatching while middleware is being constructed"
      );
    };

    const middlewareAPI = {
      getState: store.getState,
      dispatch: action => dispatch(action)
    };

    const chain = middlewares.map(
      middleware => middleware(middlewareAPI)
    );

    dispatch = chain.reduceRight(
      (next, middleware) => middleware(next),
      store.dispatch
    );

    return {
      ...store,
      dispatch
    };
  };
}
```

This implementation assumes the supplied `createStore` has `getState()` and `dispatch()` methods.

### **Step 3: Add middleware to createStore**

```javascript
function baseReducer(state = 0, action) {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;

    default:
      return state;
  }
}

const enhancedCreateStore = applyMiddleware(
  loggerMiddleware
)(createStore);

const store = enhancedCreateStore(baseReducer, 0);
```

### **Step 4: Dispatch an action**

```javascript
store.dispatch({
  type: "INCREMENT"
});
```

Output:

```plaintext
Action: { type: "INCREMENT" }

Updated state: 1
```

### **How does **`reduceRight()`** work here?**

Suppose we have three middleware functions:

```javascript
applyMiddleware(
  loggerMiddleware,
  authMiddleware,
  analyticsMiddleware
);
```

They are composed so the execution order is:

```plaintext
dispatch(action)
       |
       v
loggerMiddleware
       |
       v
authMiddleware
       |
       v
analyticsMiddleware
       |
       v
reducer
       |
       v
updated state
```

On the way back, each middleware can inspect the result of `next(action)`.

### **Middleware can also handle asynchronous actions**

For example, a simplified thunk middleware:

```javascript
const thunkMiddleware = ({ dispatch, getState }) =>
  next =>
    action => {
      if (typeof action === "function") {
        return action(dispatch, getState);
      }

      return next(action);
    };
```

Now the store supports:

```javascript
store.dispatch((dispatch, getState) => {
  dispatch({
    type: "INCREMENT"
  });

  console.log(getState());
});
```

**Important:** This is a simplified middleware enhancer. A production-quality Redux-compatible enhancer needs to account for initialization, dispatch return values, middleware composition, and the full Redux store contract. For real applications, use Redux Toolkit's `configureStore()`.

# **Final senior interview revision**

| #   | Topic                   | Key point to remember                          |
| --- | ----------------------- | ---------------------------------------------- |
| 1   | Single store            | Centralized source of truth                    |
| 2   | Pure reducer            | Deterministic state transition                 |
| 3   | Immutability            | Preserve previous state                        |
| 4   | Unsubscribe             | Clean up subscriptions                         |
| 5   | Listener snapshot       | Stable notification iteration                  |
| 6   | Dispatch inside reducer | Prohibited                                     |
| 7   | Nested dispatch         | Allowed from subscribers, but avoid loops      |
| 8   | Same state reference    | Redux still notifies subscribers               |
| 9   | Middleware              | Handles operations around dispatch             |
| 10  | Thunk                   | Supports asynchronous workflows                |
| 11  | Selector equality       | Avoids unnecessary renders                     |
| 12  | useSyncExternalStore    | Consistent external-store integration          |
| 13  | Context vs Redux        | Value sharing vs state management architecture |
| 14  | Subscriber errors       | Understand error propagation                   |
| 15  | Middleware composition  | `reduceRight()` builds the chain               |

## **11. Test your senior-level understanding**

**Redux interview quiz**

5/5 answered

**1. A reducer returns the same state object after an action. Will Redux still notify subscribers?**

No, because the reference is unchanged

Yes, after a successful dispatch

Only if the action has a payload

Incorrect

The Redux store notifies subscribers after successful dispatches regardless of whether the state reference changed.

**2. Why does a Redux reducer need to be pure?**

To make API calls faster

To ensure predictable state transitions

To prevent components from using props

Correct

A pure reducer produces predictable results from its state and action inputs.

**3. What happens if a listener subscribes during a snapshot-based notification?**

It runs immediately in the same snapshot

It runs on a later notification

The store crashes

Incorrect

The current snapshot is fixed; newly registered listeners participate in later notifications.

**4. Which middleware signature is correct?**

store => next => action => {}

action => reducer => store => {}

state => action => listener => {}

Incorrect

Redux middleware receives the store API, then next, then the action.

**5. What is the primary purpose of useSyncExternalStore?**

Create reducers

Subscribe React to external stores consistently

Replace all useState calls

Incorrect

It coordinates external-store subscriptions and snapshots with React rendering.

# **Score: 1/5**

Retry quiz

**Recommended next coding challenge:** Implement `createStore()` with `applyMiddleware()`, thunk support, multiple subscribers, safe unsubscription, and nested dispatch handling from scratch. This is a strong senior JavaScript interview exercise.
