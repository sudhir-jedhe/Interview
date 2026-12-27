***React Hooks.md***

Core React Hooks allow function components to manage state, handle side effects, and process complex state logic without writing class components.

Here is a breakdown of **`useState`**, **`useEffect`**, and **`useReducer`** with practical, real-world examples.

---

## 1. `useState`: Local Component State

`useState` declares a state variable in a functional component. It returns an array with two elements:

1. The **current state value**.
2. A **setter function** to update the state value and trigger a re-render.

### Key Rules

* Always use functional updates (`setCount(prev => prev + 1)`) when the new state depends on the previous state to avoid race conditions and stale closures.
* Object and array state updates must be **immutable** (create a new copy using the spread operator `...`).

### Practical Example: Toggleable Password Input

```tsx
import React, { useState } from 'react';

export function PasswordInput() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = () => {
    // Functional state update
    setShowPassword((prev) => !prev);
  };

  return (
    <div style={{ padding: '16px' }}>
      <label htmlFor="pwd">Password: </label>
      <input
        id="pwd"
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="button" onClick={toggleVisibility} style={{ marginLeft: '8px' }}>
        {showPassword ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}

```

---

## 2. `useEffect`: Handling Side Effects

`useEffect` lets you perform **side effects** (data fetching, DOM manipulation, timers, subscriptions) after rendering.

### Dependency Array Behavior

```
useEffect(effectFunction, [dependencies])

```

* **No array (`undefined`):** Runs after *every* render.
* **Empty array (`[]`):** Runs **once** after initial mount (equivalent to `componentDidMount`).
* **With values (`[a, b]`):** Runs after mount AND whenever `a` or `b` changes.
* **Cleanup Function:** If `useEffect` returns a function, React executes it before unmounting or re-running the effect.

### Practical Example: Window Resizer & Data Fetcher with AbortController

```tsx
import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

export function UserFetcher({ userId }: { userId: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Create AbortController to cancel pending API requests if userId changes quickly
    const controller = new AbortController();
    setLoading(true);

    async function fetchUser() {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        setUser(data);
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          console.error('Fetch error:', error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUser();

    // CLEANUP FUNCTION: Aborts stale fetch request when userId changes or component unmounts
    return () => {
      controller.abort();
    };
  }, [userId]); // Re-runs whenever userId changes

  if (loading) return <p>Loading user profile...</p>;

  return (
    <div>
      <h3>User Details</h3>
      <p>Name: {user?.name}</p>
    </div>
  );
}

```

---

## 3. `useReducer`: Managing Complex State Logic

`useReducer` is an alternative to `useState` for managing **complex state logic**, state objects with multiple sub-values, or when the next state depends on multiple previous actions.

It follows Redux-like mechanics: `(state, action) => newState`.

### When to Prefer `useReducer` over `useState`

* Multiple state values change together in response to a single event.
* State logic is complex and needs to be tested in isolation outside components.

### Practical Example: Complex Form State with Validation

```tsx
import React, { useReducer } from 'react';

// 1. Define State & Action Types
interface FormState {
  username: string;
  email: string;
  isSubmitting: boolean;
  error: string | null;
}

type FormAction =
  | { type: 'SET_FIELD'; field: 'username' | 'email'; value: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; error: string };

const initialState: FormState = {
  username: '',
  email: '',
  isSubmitting: false,
  error: null,
};

// 2. Pure Reducer Function
function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value,
        error: null, // Clear error on typing
      };
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, error: null };
    case 'SUBMIT_SUCCESS':
      return { ...initialState }; // Reset form
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, error: action.error };
    default:
      return state;
  }
}

export function RegistrationForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!state.username || !state.email) {
      dispatch({ type: 'SUBMIT_ERROR', error: 'All fields are required.' });
      return;
    }

    dispatch({ type: 'SUBMIT_START' });

    // Simulate async submission
    setTimeout(() => {
      dispatch({ type: 'SUBMIT_SUCCESS' });
      alert('Registration Successful!');
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '300px', padding: '16px' }}>
      <h3>Register</h3>

      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}

      <div>
        <label>Username: </label>
        <input
          type="text"
          value={state.username}
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'username', value: e.target.value })
          }
        />
      </div>

      <div style={{ marginTop: '8px' }}>
        <label>Email: </label>
        <input
          type="email"
          value={state.email}
          onChange={(e) =>
            dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })
          }
        />
      </div>

      <button
        type="submit"
        disabled={state.isSubmitting}
        style={{ marginTop: '12px' }}
      >
        {state.isSubmitting ? 'Registering...' : 'Submit'}
      </button>
    </form>
  );
}

```

---

## Summary Comparison

| Hook             | Primary Purpose                 | Returns                      | Best Used For                                                      |
| ---------------- | ------------------------------- | ---------------------------- | ------------------------------------------------------------------ |
| **`useState`**   | Local primitive/object state    | `[value, setValue]`          | Simple UI toggles, string/number inputs, basic flags.              |
| **`useEffect`**  | Side effects & lifecycle events | `void` (or cleanup function) | API calls, subscriptions, event listeners, DOM timers.             |
| **`useReducer`** | Complex state transitions       | `[state, dispatch]`          | Multi-field forms, wizard flows, state machines with many actions. |

Show me how to create reusable custom React hooks with practical examples.

Custom React Hooks are JavaScript functions whose names start with **`use`** (e.g., `useLocalStorage`, `useFetch`, `useDebounce`) that allow you to extract and reuse stateful logic across multiple components.

Instead of duplicating `useState` or `useEffect` code across different parts of your application, you bundle the logic into a standalone custom hook.

---

## The Rules of Custom Hooks

1. **Name Must Start with `use`:** React enforces this convention so linter plugins know how to enforce hook rules.
2. **Can Call Other Hooks:** Custom hooks can freely call built-in hooks (`useState`, `useEffect`, `useCallback`, etc.).
3. **Isolated State:** Each time a component calls a custom hook, all state and effects inside that custom hook are **completely isolated** to that specific component instance.

---

## Example 1: `useLocalStorage` (Persistent State)

This custom hook mirrors `useState`, but automatically syncs state changes to `window.localStorage` so data persists across page refreshes.

```typescript
// hooks/useLocalStorage.ts
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  // 1. Initialize state from localStorage or fall back to initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Sync state updates to localStorage whenever key or storedValue changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

```

### Component Usage

```tsx
import { useLocalStorage } from './hooks/useLocalStorage';

export function ThemeToggle() {
  // Works exactly like useState, but persists to localStorage key "app_theme"
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('app_theme', 'light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button onClick={toggleTheme}>
      Current Theme: {theme} (Click to toggle)
    </button>
  );
}

```

---

## Example 2: `useDebounce` (Optimizing Search Inputs & API Calls)

When a user types into a search input, firing an API request on every single keystroke creates performance bottlenecks. `useDebounce` delays updating a value until the user stops typing for a specified time interval (e.g., 500ms).

```typescript
// hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delayMs: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set a timer to update debouncedValue after delayMs
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    // Cancel timer if value or delayMs changes before timeout completes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delayMs]);

  return debouncedValue;
}

```

### Component Usage

```tsx
import React, { useState, useEffect } from 'react';
import { useDebounce } from './hooks/useDebounce';

export function SearchUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Debounce the input by 500ms
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      console.log(`Executing API search query for: "${debouncedSearchTerm}"`);
      // Trigger API search request here
    }
  }, [debouncedSearchTerm]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <p>Immediate Value: {searchTerm}</p>
      <p>Debounced API Value: {debouncedSearchTerm}</p>
    </div>
  );
}

```

---

## Example 3: `useFetch` (Declarative Data Fetching with Cancellation)

This custom hook encapsulates asynchronous data fetching, automatic `AbortController` request cancellation on unmount, loading states, and error handling.

```typescript
// hooks/useFetch.ts
import { useState, useEffect } from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    async function fetchData() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        setState({ data, loading: false, error: null });
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setState({ data: null, loading: false, error: err as Error });
        }
      }
    }

    fetchData();

    // Abort request if component unmounts or URL changes
    return () => {
      controller.abort();
    };
  }, [url]);

  return state;
}

```

### Component Usage

```tsx
import { useFetch } from './hooks/useFetch';

interface Post {
  id: number;
  title: string;
}

export function PostsList() {
  const { data: posts, loading, error } = useFetch<Post[]>('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error loading posts: {error.message}</p>;

  return (
    <ul>
      {posts?.slice(0, 5).map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

```

---

## Example 4: `useMediaQuery` (Responsive UI in JS)

This custom hook listens to CSS media queries dynamically in JavaScript using `window.matchMedia`, allowing components to conditionally render UI based on viewport width.

```typescript
// hooks/useMediaQuery.ts
import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);

    // Modern matchMedia listener API
    mediaQueryList.addEventListener('change', listener);

    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
}

```

### Component Usage

```tsx
import { useMediaQuery } from './hooks/useMediaQuery';

export function ResponsiveNavigation() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <nav>
      {isMobile ? (
        <button aria-label="Open Mobile Menu">☰ Menu</button>
      ) : (
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      )}
    </nav>
  );
}

```

---

## Summary Checklist for Creating Custom Hooks

1. **Extract repeated logic:** If you write the same `useEffect` + `useState` combo twice in different files, create a custom hook.
2. **Keep hooks focused:** A custom hook should do **one thing well** (e.g., fetch data, manage debouncing, or sync storage).
3. **Return tuple or object:**

* Return a **tuple array** (`[value, setter]`) if the user can name the returned values freely (like `useState`).
* Return an **object** (`{ data, loading, error }`) if returning 3 or more named properties (like `useFetch`).

# **React Hooks – Complete Interview Guide**

**React Hooks** are special functions that allow functional components to use React features such as state, lifecycle behavior, context, references, and performance optimizations.

Before Hooks, state and lifecycle methods were primarily handled using class components. Hooks made these capabilities available in functional components.

## **1. Types of React Hooks**

React provides several built-in Hooks.

**State management**

* `useState`
* `useReducer`

**Lifecycle and side effects**

* `useEffect`
* `useLayoutEffect`
* `useInsertionEffect`

**References**

* `useRef`
* `useImperativeHandle`

**Context**

\- `useContext`

**Performance optimization**

* `useMemo`
* `useCallback`
* `memo` (related API, not a Hook)

**Custom and advanced Hooks**

* Custom Hooks
* `useId`
* `useTransition`
* `useDeferredValue`
* `useSyncExternalStore`
* `useDebugValue`
* `useActionState`
* `useOptimistic`

## **2. Important React Hooks with examples**

### **1. useState – Manage component state**

Used to store and update data inside functional components.

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

**Real-world scenario:** Shopping cart quantity, login form, dropdown visibility, filters.

Important interview points:

* State updates trigger a re-render.
* State updates are scheduled, not immediately reflected in the current render.
* React may batch multiple state updates.
* Use functional updates when the next value depends on the previous value.

```javascript
setCount(prev => prev + 1);
```

### **2. useEffect – Handle side effects**

Used for synchronizing a component with external systems, such as APIs, subscriptions, timers and event listeners.

```javascript
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Dependency behavior:**

| Dependency          | Behavior                                  |
| ------------------- | ----------------------------------------- |
| No dependency array | Runs after every committed render         |
| `[]`                | Runs after initial mount                  |
| `[count]`           | Runs after mount and when `count` changes |

Cleanup example:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Timer running");
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

**Real-world scenario:** Fetching product details, subscribing to WebSocket events, setting up timers.

### **3. useContext – Avoid prop drilling**

Allows components to access values from a context provider without passing props through every intermediate component.

```javascript
import { createContext, useContext } from "react";

const UserContext = createContext(null);

function App() {
  const user = { name: "Sudhir" };

  return (
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  );
}

function Profile() {
  const user = useContext(UserContext);

  return <h2>Welcome {user.name}</h2>;
}
```

**Real-world scenario:** Authentication user details, theme settings, language preferences.

### **4. useRef – Access DOM and persist values**

`useRef` stores a mutable value that survives re-renders without triggering a re-render when changed.

```javascript
import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

**Real-world scenario:**

* Focus input fields.
* Store timer IDs.
* Track previous values.
* Access DOM elements.

### **5. useMemo – Memoize expensive calculations**

Caches a calculation result between renders until dependencies change.

```javascript
import { useMemo, useState } from "react";

function Products({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredProducts.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}
    </>
  );
}
```

**Real-world scenario:** Filtering thousands of products, sorting large datasets, expensive calculations.

### **6. useCallback – Memoize function references**

Returns the same function reference between renders unless dependencies change.

```javascript
import { useCallback, useState, memo } from "react";

const Child = memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

**Real-world scenario:** Passing callbacks to memoized child components or maintaining stable dependencies for other Hooks.

### **7. useReducer – Manage complex state**

Useful when state transitions involve multiple actions or related state values.

```javascript
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, {
    count: 0
  });

  return (
    <>
      <h2>{state.count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        -
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </>
  );
}
```

**Real-world scenario:** Multi-step forms, shopping cart state, complex filters, workflow management.

## **3. Important Hooks comparison**

| Hooks             | Main purpose                                 |
| ----------------- | -------------------------------------------- |
| `useState`        | Manage state                                 |
| `useEffect`       | Synchronize with external systems            |
| `useRef`          | Store mutable values / access DOM            |
| `useMemo`         | Cache calculated values                      |
| `useCallback`     | Cache function references                    |
| `useContext`      | Share context values                         |
| `useReducer`      | Manage complex state                         |
| `useLayoutEffect` | Run effect after DOM mutations, before paint |
| `useId`           | Generate stable IDs for accessibility        |

## **4. Rules of React Hooks**

There are two important rules:

**Rule 1: Only call Hooks at the top level.**

Don't call Hooks inside:

* Conditions
* Loops
* Nested functions
* Event handlers

Incorrect:

```javascript
if (isLoggedIn) {
  const [user, setUser] = useState(null);
}
```

Correct:

```javascript
const [user, setUser] = useState(null);

if (isLoggedIn) {
  console.log(user);
}
```

**Rule 2: Only call Hooks from React functions.**

You can call Hooks inside:

* Functional components.
* Custom Hooks.

Don't call Hooks directly from ordinary JavaScript functions.

## **5. Custom Hooks**

A custom Hook is a reusable JavaScript function whose name starts with `use` and which can call other Hooks.

Example: Custom API fetching Hook.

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
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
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

function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

**Real-world scenario:** Reuse API fetching logic across multiple components instead of duplicating `useEffect` and `useState`.

## **6. Senior React developer interview questions**

Here are practical questions worth preparing:

1. What happens if you call `setState` three times inside one event handler?
2. What is the difference between `useEffect` and `useLayoutEffect`?
3. How do you prevent an infinite loop in `useEffect`?
4. Why does `useEffect` run twice in React Strict Mode during development?
5. What is the difference between `useMemo` and `useCallback`?
6. How do you prevent unnecessary child component re-renders?
7. How do you cancel an API request when a component unmounts?
8. Can we call a Hook conditionally? Why not?
9. What is the difference between `useRef` and `useState`?
10. When would you choose `useReducer` instead of `useState`?
11. Can a custom Hook return JSX?
12. How do you share state between unrelated components?
13. What causes stale closures in Hooks?
14. How do you handle race conditions in API requests?
15. How would you implement a debounced search using Hooks?

## **7. Test your React Hooks knowledge**

**React Hooks quiz**

0/5 answered

**1. Which Hook is used to store a mutable value without triggering a re-render?**

useState

useRef

useMemo

useEffect

**2. Which Hook is best suited for complex state transitions?**

useEffect

useCallback

useReducer

useId

**3. What does useCallback return?**

A memoized value

A memoized function

A DOM element

A Promise

**4. When does useEffect with [] run in production?**

After every render

After initial mount

Before every render

Only on button click

**5. Can Hooks be called inside an if statement?**

Yes

No

Submit answers

**My recommendation for senior React interviews:** Focus especially on `useEffect`, `useState`, `useRef`, `useMemo`, `useCallback`, `useReducer`, custom Hooks, stale closures, race conditions, and unnecessary re-renders.

These topics are frequently tested through real-world coding scenarios rather than definitions alone.

# **15 Senior React Developer Interview Questions – Answers with Practical Examples**

These questions test more than Hook definitions. In a senior React interview, you should explain **why something happens, what problem it solves, and how you would handle it in a real application.**

## **1. What happens if you call&#x20;**`setState`**&#x20;three times inside one event handler?**

It depends on how you update the state.

**Scenario A: Using the current state value**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </>
  );
}
```

Output after clicking:

```plaintext
1
```

**Why?**

All three calls use the same `count` value from the current render, which is `0`.

Therefore, all three calls request the same update: `1`.

**Scenario B: Using functional updates**

```javascript
const increment = () => {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
};
```

Output:

```plaintext
3
```

**Why?**

React processes the updater functions in sequence:

* First update: 0 → 1
* Second update: 1 → 2
* Third update: 2 → 3

**Senior interview point:** React batches state updates to reduce unnecessary rendering. Use functional updates whenever the next state depends on the previous state.

## **2. What is the difference between&#x20;**`useEffect`**&#x20;and&#x20;**`useLayoutEffect`**?**

Both Hooks execute after React commits changes to the DOM, but their timing differs.

| useEffect                                 | useLayoutEffect                                  |
| ----------------------------------------- | ------------------------------------------------ |
| Generally runs after the browser paints   | Runs before the browser paints                   |
| Does not block painting in the usual case | Blocks painting while its code runs              |
| Used for API calls, subscriptions, timers | Used for DOM measurements and layout corrections |
| Preferred for most side effects           | Use only when pre-paint work is necessary        |

**Example: useEffect**

```javascript
useEffect(() => {
  console.log("Effect executed");
}, []);
```

**Example: useLayoutEffect**

```javascript
import { useLayoutEffect, useRef } from "react";

function Tooltip() {
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const height =
      tooltipRef.current.getBoundingClientRect().height;

    console.log("Tooltip height:", height);
  }, []);

  return <div ref={tooltipRef}>Tooltip content</div>;
}
```

**Real-world scenario:** You are building a tooltip. You need its dimensions to calculate its position before the browser paints it. `useLayoutEffect` can prevent the user from seeing the tooltip jump from one position to another.

**Interview answer:** Use `useEffect` for normal side effects and `useLayoutEffect` when you must synchronously measure or modify layout before the browser paints.

## **3. How do you prevent an infinite loop in&#x20;**`useEffect`**?**

An infinite loop can happen when an Effect updates state, causing another render, which triggers the Effect again.

**Incorrect example:**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return <h2>{count}</h2>;
}
```

Execution:

1. Component renders.
2. Effect runs.
3. State updates.
4. Component renders again.
5. Effect runs again.
6. This repeats indefinitely.

**Solution 1: Remove unnecessary state updates**

```javascript
useEffect(() => {
  console.log("Count changed:", count);
}, [count]);
```

**Solution 2: Use a functional update with appropriate dependencies**

```javascript
useEffect(() => {
  setCount(prev => prev + 1);
}, []);
```

This increments once after mounting (with an extra development Strict Mode setup cycle to account for).

**Solution 3: Avoid unnecessary object dependencies**

Incorrect:

```javascript
const options = { page: 1 };

useEffect(() => {
  fetchData(options);
}, [options]);
```

The `options` object gets a new reference on every render.

Better:

```javascript
useEffect(() => {
  const options = { page: 1 };
  fetchData(options);
}, []);
```

**Senior interview point:** Don't blindly remove dependencies to stop infinite loops. First identify why the Effect needs to run and whether the state update or Effect itself can be eliminated.

## **4. Why does&#x20;**`useEffect`**&#x20;run twice in React Strict Mode during development?**

React Strict Mode intentionally performs an additional Effect setup and cleanup cycle in development to help identify unsafe side effects and missing cleanup.

Example:

```javascript
useEffect(() => {
  console.log("Effect setup");

  return () => {
    console.log("Effect cleanup");
  };
}, []);
```

In development Strict Mode, the sequence is:

```plaintext
Effect setup
Effect cleanup
Effect setup
```

In production, this extra Strict Mode cycle does not happen.

**Why does React do this?**

To help identify:

* Missing cleanup functions.
* Duplicate subscriptions.
* Memory leaks.
* Effects that are not safe to restart.

**Real-world example:**

```javascript
useEffect(() => {
  const socket = connectWebSocket();

  return () => {
    socket.disconnect();
  };
}, []);
```

The cleanup ensures the first connection is closed before React performs the additional setup.

**Interview answer:** Strict Mode helps detect side-effect bugs by simulating an additional setup and cleanup cycle in development. It is not a production double execution bug.

## **5. What is the difference between&#x20;**`useMemo`**&#x20;and&#x20;**`useCallback`**?**

Both are used for memoization, but they cache different things.

| useMemo                             | useCallback                           |
| ----------------------------------- | ------------------------------------- |
| Caches a calculated value           | Caches a function definition          |
| Returns the result of a calculation | Returns the function itself           |
| Useful for expensive calculations   | Useful for stable callback references |

**useMemo example:**

```javascript
const filteredProducts = useMemo(() => {
  return products.filter(product =>
    product.price > 1000
  );
}, [products]);
```

Here, React caches the filtered array.

**useCallback example:**

```javascript
const handleClick = useCallback(() => {
  console.log("Product selected");
}, []);
```

Here, React caches the function reference.

**Remember:**

```javascript
useMemo(() => calculateValue(), [dependency]);

useCallback(() => handleClick(), [dependency]);
```

Conceptually, `useCallback(fn, dependencies)` is similar to `useMemo(() => fn, dependencies)`.

## **6. How do you prevent unnecessary child component re-renders?**

A child component can re-render when its parent re-renders, even if its displayed data has not changed.

You can use `React.memo`, `useCallback`, and `useMemo` where they provide a measurable benefit.

**Example: Without optimization**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}

function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child</button>;
}
```

Every time the parent renders, `handleClick` gets a new function reference. The child receives a different prop and renders again.

**Optimized example:**

```javascript
const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Now the child can skip rendering when its props remain unchanged.

**Other optimization techniques:**

* Keep state close to the components that need it.
* Avoid unnecessary context updates.
* Use stable object and array references when needed.
* Split large components into smaller components.
* Use React DevTools Profiler to identify expensive renders.

**Interview point:** Don't memoize every component. Memoization has its own cost, so optimize when profiling or component behavior justifies it.

## **7. How do you cancel an API request when a component unmounts?**

Use the browser's `AbortController` API.

**Real-world scenario:** A user opens a product details page, starts an API request, and navigates to another page before the response arrives.

We should cancel the unnecessary request.

```javascript
import { useEffect, useState } from "react";

function ProductDetails({ productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/products/${productId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();
        setProduct(data);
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

    fetchProduct();

    return () => {
      controller.abort();
    };
  }, [productId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <h2>{product?.name}</h2>;
}
```

**How it works:**

1. Create an `AbortController`.
2. Pass its signal to `fetch()`.
3. When the component unmounts or `productId` changes, cleanup runs.
4. Call `controller.abort()`.
5. The pending fetch rejects with an `AbortError`.

**Interview point:** Always clean up external resources such as API requests, timers, subscriptions and event listeners when their lifecycle ends.

## **8. Can we call a Hook conditionally? Why not?**

**No. Hooks must be called at the top level of a React component or custom Hook.**

Incorrect:

```javascript
function Profile({ isLoggedIn }) {
  if (isLoggedIn) {
    const [user, setUser] = useState(null);
  }

  return <div>Profile</div>;
}
```

**Why is it incorrect?**

React relies on the order of Hook calls to associate Hook state with the correct component.

If the condition changes, the number or order of Hook calls can change between renders.

Correct:

```javascript
function Profile({ isLoggedIn }) {
  const [user, setUser] = useState(null);

  if (!isLoggedIn) {
    return <p>Please login</p>;
  }

  return <p>{user?.name}</p>;
}
```

You can conditionally use the state or conditionally render UI, but you cannot conditionally call the Hook.

**Senior interview point:** Hooks must be called in the same order on every render. This is why Hooks cannot be called inside conditions, loops, or nested functions.

## **9. What is the difference between&#x20;**`useRef`**&#x20;and&#x20;**`useState`**?**

Both can store values between renders, but their behavior is different.

| useState                      | useRef                                                  |
| ----------------------------- | ------------------------------------------------------- |
| Stores component state        | Stores a mutable reference                              |
| Updating triggers a re-render | Updating does not trigger a re-render                   |
| Used for UI-related data      | Used for DOM access and values not needed for rendering |
| Update using setter           | Update using `.current`                                 |

**useState example:**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

Updating `count` triggers a render.

**useRef example:**

```javascript
function Timer() {
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      console.log("Timer running");
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
  };

  return (
    <>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  );
}
```

Changing `timerRef.current` does not trigger a render.

**Real-world scenario:**

* `useState`: Displaying loading, error, user details and product quantity.
* `useRef`: Storing timer IDs, accessing input fields, tracking previous values.

## **10. When would you choose&#x20;**`useReducer`**&#x20;instead of&#x20;**`useState`**?**

Use `useReducer` when state management becomes complex, especially when multiple actions update related state.

**Scenario: Shopping cart application**

A cart needs to support:

* Adding products.
* Removing products.
* Increasing quantity.
* Decreasing quantity.
* Clearing the cart.

Using multiple `useState` calls can make the update logic difficult to maintain.

**useReducer example:**

```javascript
import { useReducer } from "react";

const initialState = {
  cart: [],
  totalItems: 0
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT": {
      const cart = [...state.cart, action.product];

      return {
        cart,
        totalItems: cart.length
      };
    }

    case "REMOVE_PRODUCT": {
      const cart = state.cart.filter(
        item => item.id !== action.id
      );

      return {
        cart,
        totalItems: cart.length
      };
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

function ShoppingCart() {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  return (
    <>
      <h2>Items: {state.totalItems}</h2>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_PRODUCT",
            product: { id: 1, name: "Laptop" }
          })
        }
      >
        Add Laptop
      </button>

      <button
        onClick={() =>
          dispatch({ type: "REMOVE_PRODUCT", id: 1 })
        }
      >
        Remove Laptop
      </button>

      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
        Clear Cart
      </button>
    </>
  );
}
```

**useState vs useReducer:**

| useState                        | useReducer                          |
| ------------------------------- | ----------------------------------- |
| Simple state management         | Complex state transitions           |
| Direct setter                   | Dispatch actions                    |
| Update logic often in component | Update logic centralized in reducer |
| Good for independent values     | Good for related state values       |

**Interview answer:** I choose `useReducer` when multiple actions update related state or when state transition logic becomes complex and needs to be centralized and predictable.

## **11. Can a custom Hook return JSX?**

**Yes, technically a custom Hook can return JSX, but it is not recommended.**

A custom Hook is generally designed to reuse stateful logic, not UI.

**Recommended approach:**

Custom Hook:

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  return { count, increment };
}
```

Component:

```javascript
function Counter() {
  const { count, increment } = useCounter();

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </>
  );
}
```

**Why is this better?**

* Logic is reusable.
* UI remains independent.
* Easier to test.
* Easier to maintain.

**Interview point:** A custom Hook can technically return JSX because JSX is a JavaScript expression. However, returning state, functions and data is the conventional design.

## **12. How do you share state between unrelated components?**

There are several approaches depending on the component relationship and application complexity.

### **Approach 1: Lift state up**

If components share a common parent, maintain the state in that parent and pass it through props.

```javascript
function App() {
  const [user, setUser] = useState("Sudhir");

  return (
    <>
      <Header user={user} />
      <Profile user={user} />
    </>
  );
}

function Header({ user }) {
  return <h2>Welcome {user}</h2>;
}

function Profile({ user }) {
  return <h3>Profile: {user}</h3>;
}
```

### **Approach 2: Context API**

Useful when many components need the same data.

```javascript
const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState("Sudhir");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Header />
      <Profile />
    </UserContext.Provider>
  );
}

function Header() {
  const { user } = useContext(UserContext);
  return <h2>{user}</h2>;
}

function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <>
      <p>{user}</p>
      <button onClick={() => setUser("Rahul")}>
        Change User
      </button>
    </>
  );
}
```

### **Approach 3: State management libraries**

For larger applications, you can use:

* Redux Toolkit
* Zustand
* MobX

**Real-world scenario:** An e-commerce application has a cart icon in the header and a cart details page in a different part of the component tree. Both need access to the same cart state.

**Interview point:** I prefer lifting state up for closely related components, Context for shared application-level values, and a state management library when global state transitions and application complexity justify it.

## **13. What causes stale closures in Hooks?**

A stale closure happens when a function captures values from an older render and continues using those values even after the component has updated.

**Example:**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

Suppose you click the button five times.

UI:

```plaintext
Count: 5
```

But the interval still logs:

```plaintext
0
0
0
0
```

**Why?**

The Effect runs once because its dependency array is empty. The interval callback captures the initial `count` value, which is `0`.

### **Solution 1: Add dependencies**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

The interval is recreated whenever `count` changes.

### **Solution 2: Use useRef**

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(countRef.current);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}
```

Now the interval reads the latest count from the ref.

**Interview point:** Stale closures occur because functions capture values from the render in which they were created. Solutions include correct dependencies, functional state updates, and refs when appropriate.

## **14. How do you handle race conditions in API requests?**

A race condition happens when multiple API requests are running simultaneously and an older request finishes after a newer request.

**Real-world scenario: Search functionality**

Suppose a user types:

```plaintext
R → Re → Rea → React
```

Four API requests are triggered.

Possible response order:

```plaintext
Request 1: R       → finishes last
Request 2: Re      → finishes third
Request 3: Rea     → finishes second
Request 4: React   → finishes first
```

If you update state whenever a response arrives, the oldest request might overwrite the latest search results.

### **Solution: AbortController**

```javascript
function Search({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    async function searchProducts() {
      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(query)}`,
          { signal: controller.signal }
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

    searchProducts();

    return () => controller.abort();
  }, [query]);

  return (
    <ul>
      {results.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

When `query` changes, React cleans up the previous Effect and aborts its request.

Other approaches:

* Request IDs to identify the latest request.
* Ignore outdated responses using a cleanup flag.
* Use libraries such as TanStack Query or SWR for server-state caching and request management.

**Interview point:** I ensure that only the latest relevant request can update the UI. Cancellation is useful, but if cancellation isn't supported, I use a request ID or an ignore flag to prevent outdated responses from being applied.

## **15. How would you implement a debounced search using Hooks?**

**Debouncing** means delaying execution of a function until the user stops triggering it for a specified period.

**Real-world scenario:** Product search.

Without debouncing:

```plaintext
User types React

API calls:
R
Re
Rea
Reac
React

Total API calls: 5
```

With a 500 ms debounce, if the user types continuously with less than 500 ms between keystrokes:

```plaintext
User types React

API call:
React

Total API calls: 1
```

### **Implementation using useEffect and setTimeout**

```javascript
import { useEffect, useState } from "react";

function ProductSearch() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce the input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Call API when debounced value changes
  useEffect(() => {
    if (!debouncedSearch.trim()) {
      return;
    }

    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(debouncedSearch)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();

        console.log("Products:", data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [debouncedSearch]);

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
  );
}
```

**How does it work?**

1. User enters text.
2. `search` state updates.
3. The first Effect schedules a 500 ms timer.
4. If the user types again, cleanup clears the previous timer.
5. After 500 ms without another keystroke, `debouncedSearch` updates.
6. The second Effect calls the API.
7. If a newer search begins, the previous API request is aborted.

### **Debouncing vs throttling**

| Debouncing                                             | Throttling                                   |
| ------------------------------------------------------ | -------------------------------------------- |
| Executes after activity stops for a specified duration | Executes at most once per specified interval |
| Useful for search inputs                               | Useful for scroll and resize handlers        |
| Waits for inactivity                                   | Limits execution frequency                   |

# **Final senior-level revision sheet**

These are the important concepts to remember during your interview.

| Question                   | Key concept                                |
| -------------------------- | ------------------------------------------ |
| 1. Multiple state updates  | Batching and functional updates            |
| 2. Effect vs Layout Effect | Browser paint timing                       |
| 3. Infinite Effect loop    | Dependencies and unnecessary state updates |
| 4. Strict Mode             | Extra development setup/cleanup            |
| 5. Memo vs Callback        | Value vs function reference                |
| 6. Child re-renders        | React.memo and stable props                |
| 7. Cancel API              | AbortController                            |
| 8. Conditional Hooks       | Consistent Hook call order                 |
| 9. Ref vs State            | Mutable value vs reactive state            |
| 10. Reducer vs State       | Complex state transitions                  |
| 11. Custom Hook            | Reusable stateful logic                    |
| 12. Share state            | Lifting state, Context, external store     |
| 13. Stale closures         | Old render values captured by functions    |
| 14. Race conditions        | Latest request wins                        |
| 15. Debouncing             | Delay execution until inactivity           |

## **What I recommend practising next**

For a senior React developer interview, the next step is to implement these five real-world tasks without looking at the answers:

1. Build an autocomplete search with debouncing and API cancellation.
2. Build a shopping cart using `useReducer`.
3. Build a reusable `useFetch` custom Hook.
4. Fix a component suffering from stale closures and unnecessary re-renders.
5. Build a modal using `useRef` and `useEffect`, including event-listener cleanup.

These five exercises combine most of the important concepts from all 15 questions.

# **5 Real-World React Coding Challenges – Senior Developer Level**

Below are complete React implementations with explanations, expected behavior, and interview points.

The examples use **React functional components and Hooks**. You can practise each independently.

# **1. Autocomplete search with debouncing and API cancellation**

Senior-level practical scenario

**Business requirement:**

Build a product search field that:

* Shows suggestions while typing.
* Waits 500 ms before calling the API.
* Cancels the previous API request when the search changes.
* Displays loading, error and empty states.
* Prevents outdated API responses from updating the UI.

[AIO Search & Advanced Filter - Powerful search with autocomplete for product discoverability. | Shopify App Store](https://images.openai.com/static-rsc-4/kZBCNZOvCc4GRcaohEj3KNeewjIFXPT5luG6KIp6s-5niofJf-GGiHhXHgyAiqXj4gnQ1LZ6nRQMXArsrii7siU8c9wkGg3iBnlIeLFq72Mwg0VkomQyyU1vUeL6-ArEA05Y0z8EbDK0VFcLjaZDOlIbjG9aI-qhqQX1TwvUvI0?purpose=inline)

[apps.shopify.com](https://apps.shopify.com/aio-search-1?utm_source=chatgpt.com)

### **Complete implementation**

```javascript
import React, { useEffect, useState } from "react";

export default function ProductAutocomplete() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Step 2: Fetch products
  useEffect(() => {
    if (!debouncedSearch) {
      setProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/products?search=${encodeURIComponent(debouncedSearch)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }

        const data = await response.json();

        setProducts(data);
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

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [debouncedSearch]);

  return (
    <div>
      <input
        value={search}
        placeholder="Search products..."
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && debouncedSearch && products.length === 0 && (
        <p>No products found</p>
      )}

      <ul>
        {products.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### **How it works**

1. **User types:** `search` state updates immediately.
2. **Debouncing:** A 500 ms timer starts.
3. **New input:** Previous timer is cleared.
4. **API request:** Starts after the user stops typing.
5. **Cancellation:** Previous request is aborted when the debounced query changes.
6. **Rendering:** Latest relevant response updates the suggestions.

**Senior interview follow-up:** What if the API doesn't support cancellation?

Use a request ID or cleanup flag to ignore responses from outdated requests.

# **2. Shopping cart using useReducer**

State management scenario

**Business requirement:**

Build a shopping cart with:

* Add product.
* Remove product.
* Increase quantity.
* Decrease quantity.
* Calculate total price.
* Clear cart.

[Shopping Cart UI Design - Day 58 of DailyUI by Pratham Singh on Dribbble](https://images.openai.com/static-rsc-4/xg94fg5_isNTu0fb-1j7i8eDCkndGBMB1XdO4joIVD0kM-jjbIUDlMDY9ghLO5QAla5--KIUWgz4OtEixMA8sR87qYGUn3UHQ4cuqaHvv1y6LYYORyxxvsCBSMrI_1B8MO4Re0DVKnShEAs8rDYnDfy8rJXA5vO1v38R_HPrjPY?purpose=inline)

[dribbble.com](https://dribbble.com/shots/26642201-Shopping-Cart-UI-Design-Day-58-of-DailyUI?utm_source=chatgpt.com)

### **Complete implementation**

```javascript
import React, { useReducer } from "react";

const initialState = {
  cart: []
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT": {
      const existing = state.cart.find(
        item => item.id === action.product.id
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          { ...action.product, quantity: 1 }
        ]
      };
    }

    case "INCREMENT":
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case "DECREMENT":
      return {
        ...state,
        cart: state.cart
          .map(item =>
            item.id === action.id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0)
      };

    case "REMOVE":
      return {
        ...state,
        cart: state.cart.filter(
          item => item.id !== action.id
        )
      };

    case "CLEAR":
      return initialState;

    default:
      return state;
  }
}

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 }
];

function ShoppingCart() {
  const [state, dispatch] = useReducer(
    cartReducer,
    initialState
  );

  const totalItems = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Products</h2>

      {products.map(product => (
        <div key={product.id}>
          {product.name} - ₹{product.price}

          <button
            onClick={() =>
              dispatch({
                type: "ADD_PRODUCT",
                product
              })
            }
          >
            Add to cart
          </button>
        </div>
      ))}

      <hr />

      <h2>Shopping Cart</h2>

      {state.cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <p>Price: ₹{item.price}</p>

          <button
            onClick={() =>
              dispatch({ type: "DECREMENT", id: item.id })
            }
          >
            -
          </button>

          {item.quantity}

          <button
            onClick={() =>
              dispatch({ type: "INCREMENT", id: item.id })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({ type: "REMOVE", id: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>

      <button onClick={() => dispatch({ type: "CLEAR" })}>
        Clear Cart
      </button>
    </div>
  );
}

export default ShoppingCart;
```

### **Important concepts**

* `useReducer` manages related state transitions.
* `dispatch()` sends actions to the reducer.
* Reducer functions must be pure.
* Never mutate existing state directly.
* Total price is derived from cart state, so it doesn't need another `useState`.

**Senior interview follow-up:** How would you persist cart data after refreshing the page?

You could initialize the cart from `localStorage` using the lazy initializer form of `useReducer`, and synchronize changes with an Effect. For production, consider server-side cart persistence for logged-in users.

# **3. Build a reusable useFetch custom Hook**

Reusable architecture scenario

**Business requirement:**

Different components need API data. Instead of repeating API logic in every component, build a reusable custom Hook.

### **Complete implementation**

```javascript
import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const result = await response.json();

        setData(result);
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

    fetchData();

    return () => controller.abort();

  }, [url]);

  return { data, loading, error };
}

export default useFetch;
```

### **Reuse the Hook in multiple components**

**Component 1: Users**

```javascript
function Users() {
  const {
    data,
    loading,
    error
  } = useFetch("/api/users");

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      {data?.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
```

**Component 2: Products**

```javascript
function Products() {
  const {
    data,
    loading,
    error
  } = useFetch("/api/products");

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      {data?.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}
    </>
  );
}
```

### **Architecture**

**Custom Hook: useFetch**

API request · Loading · Error · Cancellation

**Users**

/api/users

**Products**

/api/products

**Senior interview follow-up:** Does a custom Hook share the same state between components?

No. Each component calling `useFetch` gets its own independent Hook state and request. For shared server-state caching and deduplication, consider TanStack Query or SWR.

# **4. Fix stale closures and unnecessary re-renders**

Performance optimization scenario

**Business requirement:**

A dashboard has a counter and a timer. The timer always shows the initial count, and the child component re-renders unnecessarily.

### **Problematic implementation**

```javascript
import React, { useEffect, useState } from "react";

function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
}

function Dashboard() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Sudhir");

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Current count:", count);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    console.log("Child clicked");
  };

  return (
    <>
      <h2>{count}</h2>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <button onClick={() => setName("Rahul")}>
        Change Name
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

### **Problems**

1. The timer captures the initial `count`.
2. `handleClick` gets recreated whenever the parent renders.
3. The child receives a new function reference.
4. The child renders again even when its callback behavior hasn't changed.

### **Optimized implementation**

```javascript
import React, {
  memo,
  useCallback,
  useEffect,
  useState
} from "react";

const Child = memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});

function Dashboard() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Sudhir");

  // Fix stale closure using functional update
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => prev + 1);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  // Stable function reference
  const handleClick = useCallback(() => {
    console.log("Child clicked");
  }, []);

  return (
    <>
      <h2>Count: {count}</h2>
      <h2>Name: {name}</h2>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <button onClick={() => setName("Rahul")}>
        Change Name
      </button>

      <Child onClick={handleClick} />
    </>
  );
}

export default Dashboard;
```

### **What did we fix?**

| Problem                       | Solution                |
| ----------------------------- | ----------------------- |
| Stale state in timer          | Functional state update |
| New function every render     | `useCallback`           |
| Unnecessary child rendering   | `React.memo`            |
| Timer continues after unmount | `clearInterval`         |

**Important:** This version makes the timer increment the counter every two seconds. If you need the timer only to read the latest count without changing it, use a ref to hold the latest count instead.

**Senior interview follow-up:** Can `React.memo` guarantee that a component never re-renders?

No. It can skip rendering when props are shallowly equal, but the component can still render when its own state or consumed context changes.

# **5. Build a modal using useRef and useEffect**

DOM and event handling scenario

**Business requirement:**

Create a reusable modal with:

* Open and close functionality.
* Close on Escape key.
* Close when clicking outside the modal.
* Prevent background scrolling.
* Focus the modal when opened.
* Remove event listeners and restore scrolling on cleanup.

[Minimal Modal Popup HTML & CSS (Code Snippet) - CodeShack](https://images.openai.com/static-rsc-4/V0RgC6wsERVsnOXOGIQvjgANtH5HYwL-1yPnEBZ54D9XXrPPYngqFHC9V6ICIFtk0BZyPoYwE4RHRsmv0twbfIFCaNes8Fzofc2dVIoD5LuCCHDWwZk8LE3PTL7exYJM4Qdxq3pMGiqfaZ9BecAY-2XC5fhpT0cv_mpH6wTJdlE?purpose=inline)

[codeshack.io](https://codeshack.io/minimal-modal-popup-html-css/?utm_source=chatgpt.com)

### **Complete implementation**

```javascript
import React, { useEffect, useRef, useState } from "react";

function Modal({ isOpen, onClose, children }) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Save currently focused element
    previousFocusRef.current = document.activeElement;

    // Focus modal
    modalRef.current?.focus();

    // Prevent background scrolling
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Close modal on Escape
    const handleKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      // Restore previous focus
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = event => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className="modal-content"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Application dialog"
      >
        <button onClick={onClose}>Close</button>

        {children}
      </div>
    </div>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const closeModal = () => setIsOpen(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <h2>Confirm Action</h2>
        <p>Are you sure you want to continue?</p>

        <button onClick={closeModal}>
          Confirm
        </button>
      </Modal>
    </>
  );
}

export default App;
```

### **CSS**

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 24px;
  border-radius: 8px;
  width: 400px;
  max-width: calc(100% - 32px);
}
```

### **Important interview concepts**

* `useRef` stores a reference to the modal DOM element.
* `useEffect` registers the keyboard event listener.
* Cleanup removes the event listener.
* `document.activeElement` remembers which element had focus.
* `document.body.style.overflow` prevents background scrolling.

**Senior-level improvement:** A production modal should also implement focus trapping, accessible title and description relationships, correct focus restoration, nested modal handling, and robust scroll locking. For a complete accessible dialog, consider using a mature dialog component or library.

# **Final revision: Which Hook is used where?**

| Requirement                     | Hook / API                      |
| ------------------------------- | ------------------------------- |
| Autocomplete input              | `useState`                      |
| Debouncing                      | `useEffect` + `setTimeout`      |
| Cancel API                      | `AbortController` + `useEffect` |
| Shopping cart                   | `useReducer`                    |
| Reusable API logic              | Custom Hook                     |
| Fix stale state updates         | Functional state updater        |
| Store latest mutable value      | `useRef`                        |
| Avoid unnecessary child renders | `React.memo` + `useCallback`    |
| Access modal DOM                | `useRef`                        |
| Add/remove event listeners      | `useEffect` cleanup             |

## **Your senior React coding practice**

Try these without looking at the solutions.

**Practice tracker**

## **0/5**

Autocomplete search with debounce, loading, error and cancellation

Shopping cart with increment, decrement, remove and total calculation

Generic useFetch Hook with URL changes and cleanup

Fix stale closure and optimize child component rendering

Accessible modal with Escape, outside click and cleanup

Mark each task complete after implementing and testing it yourself.

**My suggestion:** Practise these five projects in a React application. Be ready to explain the purpose of every Hook, dependency array, cleanup function, and state update. That is what distinguishes a senior-level answer from simply knowing Hook syntax.
