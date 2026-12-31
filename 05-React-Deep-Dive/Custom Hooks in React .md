***Custom Hooks in React .md***

🤔 Custom Hooks are special functions in React that let you extract logic into reusable pieces.

👉Example :Imagine you're building an app to show weather forecasts. Instead of writing the same code to get weather data for each city, you can create a Custom Hook like useWeather that handles all the data fetching for you! This Hook encapsulates the logic and ensures your app displays up-to-date weather info efficiently. 🌤️🌍

👨‍💻 This means you can keep your code clean and organized by centralizing the weather data logic in one place. Whenever you need weather information in different parts of your app, you simply use your useWeather Custom Hook, making your codebase more manageable and easier to maintain. 🔄💡

🔧 Custom Hooks are incredibly versatile! You can create them for various tasks such as managing state, handling API requests, or even integrating with external services. They enhance code reusability and help you build more scalable React applications. 🚀🌟

📈 So, if you're looking to streamline your React projects and write cleaner, more efficient code, Custom Hooks are a fantastic tool to explore! They'll boost your productivity and empower you to create powerful React applications with ease. 💪💬

Your explanation is correct. For a Senior React Developer interview, I would add one important concept:

**Custom Hooks reuse stateful logic, not the component state itself.**

If two components call the same Custom Hook, each gets its own independent Hook state unless they share data through Context, an external store, or another shared mechanism.

## **1. What is a Custom Hook?**

A Custom Hook is a JavaScript function whose name starts with `use` and that can call React Hooks such as `useState`, `useEffect`, `useRef`, and other Custom Hooks.

It helps extract reusable component logic into independent functions.

**Benefits:**

- Reusability of stateful logic.
- Separation of concerns.
- Cleaner components.
- Easier testing and maintenance.
- Better organization of complex behavior.

## **2. Real-world example:&#x20;**`useWeather`

Imagine multiple components need weather information.

Instead of repeating API-fetching logic, create a reusable Hook.

```javascript

import { useEffect, useState } from 'react';

function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) {
      setWeather(null);
      setError(null);
      return;
    }

    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/weather?city=${encodeURIComponent(city)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Unable to fetch weather');
        }

        const data = await response.json();
        setWeather(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [city]);

  return { weather, loading, error };
}

export default useWeather;

```

### **Using the Custom Hook**

```javascript
function WeatherCard({ city }) {
  const { weather, loading, error } = useWeather(city);

  if (loading) return <p>Loading weather...</p>;
  if (error) return <p>{error}</p>;
  if (!weather) return <p>No weather available.</p>;

  return (
    <div>
      <h2>{city}</h2>
      <p>Temperature: {weather.temperature}</p>
      <p>Condition: {weather.condition}</p>
    </div>
  );
}
```

This example assumes your backend provides the weather API.

## **3. Rules of Custom Hooks**

1. Always name Custom Hooks starting with `use`.
2. Call Hooks only at the top level, not inside loops, conditions, or nested functions.
3. Call Hooks only from React function components or other Custom Hooks.
4. Custom Hooks can call other Custom Hooks.
5. Custom Hooks can return values, objects, arrays, functions, or JSX, although returning reusable behavior/data is the common pattern.

## **4. Important interview distinction**

| Concept         | Purpose                                            |
| --------------- | -------------------------------------------------- |
| Custom Hook     | Reuses stateful logic                              |
| Context API     | Shares values across a component tree              |
| HOC             | Reuses behavior by wrapping components             |
| Render Props    | Shares behavior through a function prop            |
| Redux / Zustand | Shares application state through an external store |

### **Does calling the same Custom Hook share state?**

No.

```javascript
function ComponentA() {
  const [count, setCount] = useCounter();
}

function ComponentB() {
  const [count, setCount] = useCounter();
}
```

Each component has its own independent `count`.

To share the same state, use Context, an external store, or lift the state to a common parent.

## **5. Senior-level interview questions**

1. What is the difference between a Custom Hook and a normal JavaScript function?
2. Do Custom Hooks share state between components?
3. Can a Custom Hook return JSX?
4. Can we call a Custom Hook conditionally?
5. Can one Custom Hook call another Custom Hook?
6. How do you prevent memory leaks in a Custom Hook?
7. How do you prevent race conditions in an API-fetching Hook?
8. How would you create a reusable pagination Hook?
9. How would you create a reusable debounce Hook?
10. When would you choose Context instead of a Custom Hook?
11. How do you test Custom Hooks?
12. Can a Custom Hook use `useReducer` instead of `useState`?

## **6. Practical Custom Hooks to prepare**

| Custom Hook       | Real-world use case                 |
| ----------------- | ----------------------------------- |
| `useFetch`        | API requests                        |
| `useDebounce`     | Search input                        |
| `useLocalStorage` | Persistent UI preferences           |
| `usePagination`   | Data tables                         |
| `useToggle`       | Modal and dropdown                  |
| `useOutsideClick` | Close dropdown on outside click     |
| `useWindowSize`   | Responsive behavior                 |
| `usePrevious`     | Compare previous and current values |
| `useAuth`         | Authentication state access         |
| `useOnlineStatus` | Network connectivity                |

**Interview takeaway:** Custom Hooks allow you to reuse behavior without sharing component instances or introducing component inheritance. They are one of the most important tools for organizing reusable logic in modern React.

# **Senior React Interview: Custom Hooks – 12 Questions and Answers**

## **1. What is the difference between a Custom Hook and a normal JavaScript function?**

A normal JavaScript function performs reusable JavaScript operations. A Custom Hook allows you to reuse **React stateful logic** using React Hooks.

| Normal JavaScript function                            | Custom Hook                                                 |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| Can be called from any appropriate JavaScript context | Must follow React Hook calling rules                        |
| Cannot directly use `useState` or `useEffect`         | Can use built-in and other Custom Hooks                     |
| Usually handles calculations or transformations       | Usually handles state, effects, refs, and reusable behavior |
| Name can be anything                                  | Name must start with `use` by convention and tooling        |

**Normal function:**

```javascript
function calculateTotal(price, quantity) {
  return price * quantity;
}
```

**Custom Hook:**

```javascript
import { useState } from 'react';

function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  return { count, increment };
}
```

**Interview answer:** A Custom Hook is a reusable function that shares stateful React logic, whereas a normal JavaScript function shares general-purpose logic.

## **2. Do Custom Hooks share state between components?**

**No. Each component calling a Custom Hook gets its own independent Hook state.**

Example:

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  return { count, setCount };
}

function ComponentA() {
  const { count, setCount } = useCounter();

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Component A: {count}
    </button>
  );
}

function ComponentB() {
  const { count, setCount } = useCounter();

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Component B: {count}
    </button>
  );
}
```

Here:

- Component A has its own counter.
- Component B has its own counter.
- Updating A does not update B.

**How can we share state?**

- Context API
- Redux
- Zustand
- Lifting state to a common parent
- Another external store

**Interview scenario:** Two components need the same shopping cart data. A Custom Hook alone does not synchronize their state. Use Context or a shared state store.

## **3. Can a Custom Hook return JSX?**

Yes. A Custom Hook can technically return JSX because JSX is a JavaScript expression.

```javascript
import { useState } from 'react';

function useMessage() {
  const [message, setMessage] = useState('Hello');

  const MessageComponent = () => (
    <div>{message}</div>
  );

  return {
    message,
    setMessage,
    MessageComponent
  };
}

function App() {
  const { MessageComponent, setMessage } = useMessage();

  return (
    <>
      <MessageComponent />
      <button onClick={() => setMessage('Welcome')}>
        Update
      </button>
    </>
  );
}
```

However, this is generally not the recommended design.

**Better approach:** Return data, state, and functions from the Custom Hook. Keep UI rendering inside React components.

```javascript
function useMessage() {
  const [message, setMessage] = useState('Hello');

  return { message, setMessage };
}

function App() {
  const { message, setMessage } = useMessage();

  return (
    <>
      <p>{message}</p>
      <button onClick={() => setMessage('Welcome')}>
        Update
      </button>
    </>
  );
}
```

**Interview answer:** Yes, but Custom Hooks are primarily intended for sharing behavior and stateful logic, not rendering UI.

## **4. Can we call a Custom Hook conditionally?**

**No. Custom Hooks must follow the Rules of Hooks.**

Incorrect:

```javascript
function UserProfile({ isLoggedIn }) {
  if (isLoggedIn) {
    const user = useUser(); // Incorrect
  }

  return <div>Profile</div>;
}
```

Correct:

```javascript
function UserProfile({ isLoggedIn }) {
  const user = useUser();

  if (!isLoggedIn) {
    return <p>Please log in</p>;
  }

  return <p>{user.name}</p>;
}
```

You can conditionally execute ordinary logic *inside* a Custom Hook, but the Hook calls themselves must remain unconditional and at the top level.

**Interview explanation:** React relies on the order of Hook calls to associate state with the correct component. Conditional Hook calls can break that ordering.

## **5. Can one Custom Hook call another Custom Hook?**

**Yes.** This is one of the main benefits of Custom Hooks.

Example: A `useUserProfile` Hook can reuse `useFetch`.

```javascript
import { useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error('API request failed');
        }

        setData(await response.json());
      } catch (err) {
        if (err.name !== 'AbortError') {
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

function useUserProfile(userId) {
  return useFetch(
    userId ? `/api/users/${userId}` : null
  );
}
```

Usage:

```javascript
function UserProfile({ userId }) {
  const { data, loading, error } = useUserProfile(userId);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <h2>{data?.name}</h2>;
}
```

**Real-world use case:** Build smaller Hooks such as `useFetch`, `useDebounce`, and `usePagination`, then combine them into larger feature-specific Hooks.

## **6. How do you prevent memory leaks in a Custom Hook?**

Memory leaks or unwanted updates can occur when a Hook creates resources that continue running after the component no longer needs them.

Common examples:

- API requests.
- `setInterval` and `setTimeout`.
- Event listeners.
- WebSocket connections.
- Subscriptions.

Use the cleanup function returned from `useEffect`.

**Example: Prevent an event listener from remaining active.**

```javascript
import { useEffect, useState } from 'react';

function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    () => navigator.onLine
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
```

**Example: Clean up an interval.**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    console.log('Timer running');
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

**Interview answer:** I use `useEffect` cleanup to cancel requests, clear timers, remove event listeners, and unsubscribe from external resources when dependencies change or components unmount.

Note: React 18+ no longer uses the old warning about setting state on an unmounted component as a reliable memory-leak detector. Cleanup is still essential for resource management.

## **7. How do you prevent race conditions in an API-fetching Hook?**

**Scenario:** A user searches for products.

1. User searches for `React`.
2. Request A starts.
3. User quickly searches for `Angular`.
4. Request B starts.
5. Request B completes first.
6. Request A completes later.

Without protection, the older React response might overwrite the newer Angular results.

### **Solution 1: AbortController**

```javascript
import { useEffect, useState } from 'react';

function useSearch(searchTerm) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function search() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(searchTerm)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Search failed');
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [searchTerm]);

  return { results, loading };
}
```

### **Solution 2: Request ID**

Maintain a request sequence number and only allow the latest request to update state.

This is useful when an operation cannot actually be cancelled.

**Senior-level point:** AbortController cancels the browser-side request where supported, but cancellation does not guarantee that the server has stopped processing it. A request ID or stale-result check provides an additional correctness guard.

## **8. How would you create a reusable pagination Hook?**

**Scenario:** You have 100 products but want to display only 10 products per page.

A reusable pagination Hook can manage:

- Current page.
- Page size.
- Total pages.
- Next and previous navigation.
- Page reset.

### **Implementation**

```javascript
import { useMemo, useState } from 'react';

function usePagination(data, itemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(
    data.length / itemsPerPage
  );

  const safePage = Math.min(
    currentPage,
    Math.max(1, totalPages)
  );

  const currentData = useMemo(() => {
    const startIndex = (safePage - 1) * itemsPerPage;

    return data.slice(
      startIndex,
      startIndex + itemsPerPage
    );
  }, [data, safePage, itemsPerPage]);

  const nextPage = () => {
    setCurrentPage(page =>
      Math.min(page + 1, Math.max(1, totalPages))
    );
  };

  const previousPage = () => {
    setCurrentPage(page => Math.max(page - 1, 1));
  };

  const goToPage = page => {
    setCurrentPage(
      Math.max(1, Math.min(page, Math.max(1, totalPages)))
    );
  };

  return {
    currentData,
    currentPage: safePage,
    totalPages,
    nextPage,
    previousPage,
    goToPage
  };
}

export default usePagination;
```

### **Usage**

```javascript
function ProductList({ products }) {
  const {
    currentData,
    currentPage,
    totalPages,
    nextPage,
    previousPage
  } = usePagination(products, 10);

  return (
    <div>
      {currentData.map(product => (
        <p key={product.id}>{product.name}</p>
      ))}

      <button
        onClick={previousPage}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={nextPage}
        disabled={currentPage === totalPages || totalPages === 0}
      >
        Next
      </button>
    </div>
  );
}
```

**Senior-level considerations:**

- Reset pagination when filters change.
- Handle an empty dataset.
- Keep pagination state in URL query parameters when users need shareable links.
- Use server-side pagination for large datasets rather than loading every record into the browser.
- Validate page size and page number.

## **9. How would you create a reusable debounce Hook?**

**Scenario:** A search API is called every time the user types a character.

For example, typing `JavaScript` could trigger 10 API calls.

Debouncing waits until the user stops typing for a specified duration before updating the value used for searching.

### **Implementation**

```javascript
import { useEffect, useState } from 'react';

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
```

### **Usage**

```javascript
function SearchProducts() {
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    console.log('Call API:', debouncedSearch);

    // Fetch products using debouncedSearch
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={e => setSearch(e.target.value)}
      placeholder="Search products..."
    />
  );
}
```

**How it works:**

1. User types a character.
2. A 500 ms timer starts.
3. If another character is typed, the previous timer is cleared.
4. When typing stops for 500 ms, the debounced value updates.
5. The API-fetching Effect runs.

**Interview distinction:**

| Debounce                                               | Throttle                                  |
| ------------------------------------------------------ | ----------------------------------------- |
| Executes after activity stops for a specified duration | Limits execution to a specified frequency |
| Useful for search inputs                               | Useful for scroll and resize handlers     |
| Resets timer on each event                             | Controls execution intervals              |

## **10. When would you choose Context instead of a Custom Hook?**

They solve different problems.

- Custom Hook: Reuses React logic.
- Context: Shares data between components in a component tree.

### **Example scenario**

Suppose an application has:

- Header
- Sidebar
- User Profile
- Dashboard
- Shopping Cart

All these components need access to the logged-in user.

You can use Context to share the user information.

```javascript
import { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'John',
    role: 'admin'
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const context = useContext(UserContext);

  if (context === null) {
    throw new Error('useUser must be used within UserProvider');
  }

  return context;
}
```

Now any descendant component can access the shared user state.

```javascript
function Header() {
  const { user } = useUser();

  return <h2>Welcome {user.name}</h2>;
}
```

### **Comparison**

| Requirement                            | Recommended approach       |
| -------------------------------------- | -------------------------- |
| Reuse form validation logic            | Custom Hook                |
| Share logged-in user across components | Context + Custom Hook      |
| Reuse API-fetching behavior            | Custom Hook                |
| Share theme across application         | Context + Custom Hook      |
| Complex global state                   | Redux / Zustand            |
| API caching and synchronization        | TanStack Query / RTK Query |

**Interview answer:** I choose Context when multiple components need access to the same shared value. I choose Custom Hooks when I want to reuse behavior or stateful logic. They can also be combined.

## **11. How do you test Custom Hooks?**

You can test Custom Hooks using React Testing Library's `renderHook`, along with `act` and `waitFor`.

Install:

```bash
npm install -D @testing-library/react @testing-library/jest-dom
```

### **Example: Testing&#x20;**`useCounter`

Custom Hook:

```javascript
import { useState } from 'react';

export function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
  };

  return { count, increment, decrement };
}
```

Test:

```javascript
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('should initialize counter with zero', () => {
    const { result } = renderHook(() => useCounter());

    expect(result.current.count).toBe(0);
  });

  it('should increment counter', () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('should decrement counter', () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.decrement();
    });

    expect(result.current.count).toBe(-1);
  });
});
```

### **What should you test?**

| Test case         | Expected behavior                        |
| ----------------- | ---------------------------------------- |
| Initial state     | Correct initial value                    |
| State update      | Correct updated value                    |
| API success       | Correct response                         |
| API failure       | Correct error                            |
| Loading state     | Loading starts and stops                 |
| Dependency change | Effect runs with new dependency          |
| Cleanup           | Timers/listeners/requests are cleaned up |
| Race condition    | Old response cannot overwrite newer data |

For asynchronous Hooks, use `waitFor` to wait for expected state changes.

**Senior-level tip:** Test observable behavior rather than implementation details. You can also test a Hook through a component that consumes it when that better represents real application usage.

## **12. Can a Custom Hook use&#x20;**`useReducer`**&#x20;instead of&#x20;**`useState`**?**

**Yes.** A Custom Hook can use `useState`, `useReducer`, or any other applicable React Hook.

Use `useState` when state management is relatively simple.

Use `useReducer` when state transitions are more complex or multiple state fields change together.

### **Example: Custom Hook with useReducer**

```javascript
import { useReducer } from 'react';

const initialState = {
  count: 0
};

function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return {
        ...state,
        count: state.count + 1
      };

    case 'DECREMENT':
      return {
        ...state,
        count: state.count - 1
      };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

function useCounter() {
  const [state, dispatch] = useReducer(
    counterReducer,
    initialState
  );

  return {
    count: state.count,
    increment: () => dispatch({ type: 'INCREMENT' }),
    decrement: () => dispatch({ type: 'DECREMENT' }),
    reset: () => dispatch({ type: 'RESET' })
  };
}

export default useCounter;
```

Usage:

```javascript
function Counter() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

**Real-world use cases for&#x20;**`useReducer`**:**

- Multi-step forms.
- Shopping cart operations.
- Complex filters.
- Authentication state transitions.
- Workflow management.
- Multiple related UI state changes.

## **Final interview revision sheet**

| #   | Question                       | One-line answer                              |
| --- | ------------------------------ | -------------------------------------------- |
| 1   | Custom Hook vs normal function | Reuses React stateful logic                  |
| 2   | Do Hooks share state?          | No, each component has independent state     |
| 3   | Can Hook return JSX?           | Yes, but usually return data and behavior    |
| 4   | Conditional Hook calls?        | No, follow Rules of Hooks                    |
| 5   | Hook calling another Hook?     | Yes                                          |
| 6   | Prevent memory leaks?          | Effect cleanup                               |
| 7   | Prevent race conditions?       | AbortController and stale-request protection |
| 8   | Pagination Hook?               | Manage page, page size, and sliced data      |
| 9   | Debounce Hook?                 | `setTimeout` with cleanup                    |
| 10  | Context vs Custom Hook?        | Shared values vs reusable logic              |
| 11  | Test Custom Hooks?             | `renderHook`, `act`, and `waitFor`           |
| 12  | `useReducer` in Custom Hook?   | Yes, useful for complex state transitions    |

## **Bonus: Five challenging senior-level scenarios**

1. **Multiple components call&#x20;**`useFetch('/api/products')`**.** How would you avoid duplicate API requests and share cached results?\
   *Think about TanStack Query or a shared external store.*
2. **A component unmounts while a request is running.** How would you cancel the request and clean up resources?
3. **A search Hook receives 20 rapid input changes.** How would you combine debounce, cancellation, and stale-response protection?
4. **A Custom Hook contains 10 different state variables.** When would you refactor it using `useReducer`?
5. **A Context update causes 100 components to render.** How would you investigate and optimize the rendering behavior?

**My recommendation for senior interviews:** Focus especially on questions 2, 6, 7, 9, 10, and the five scenarios. These test whether you understand React architecture and performance, not just Hook syntax.
