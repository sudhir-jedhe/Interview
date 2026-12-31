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

### **Example: Testing **`useCounter`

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

## **12. Can a Custom Hook use **`useReducer`** instead of **`useState`**?**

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

**Real-world use cases for **`useReducer`**:**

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

1. **Multiple components call **`useFetch('/api/products')`**.** How would you avoid duplicate API requests and share cached results?\
   *Think about TanStack Query or a shared external store.*
2. **A component unmounts while a request is running.** How would you cancel the request and clean up resources?
3. **A search Hook receives 20 rapid input changes.** How would you combine debounce, cancellation, and stale-response protection?
4. **A Custom Hook contains 10 different state variables.** When would you refactor it using `useReducer`?
5. **A Context update causes 100 components to render.** How would you investigate and optimize the rendering behavior?

**My recommendation for senior interviews:** Focus especially on questions 2, 6, 7, 9, 10, and the five scenarios. These test whether you understand React architecture and performance, not just Hook syntax.
