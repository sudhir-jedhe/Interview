# **9. Custom Hooks in React**

A Custom Hook is a reusable JavaScript function that uses React Hooks to share stateful logic between components.

Custom Hooks allow developers to extract reusable behavior without creating additional wrapper components.

## **9.1 Why do we need Custom Hooks?**

Imagine three components need employee data:

- Employee Dashboard
- Employee Profile
- Employee Reports

Without custom hooks, you may repeat API fetching, loading, and error-handling logic in all three components.

Instead, create one reusable hook.

### **Example: **`useEmployees`

```js
import { useEffect, useState } from "react";

function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        const response = await fetch("/api/employees", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();

        setEmployees(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEmployees();

    return () => controller.abort();
  }, []);

  return {
    employees,
    loading,
    error
  };
}

export default useEmployees;
```

### **Using the Custom Hook**

```js
function EmployeeDashboard() {
  const {
    employees,
    loading,
    error
  } = useEmployees();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div>
      {employees.map(employee => (
        <p key={employee.id}>
          {employee.name}
        </p>
      ))}
    </div>
  );
}
```

Another component can reuse the same hook:

```js
function EmployeeReport() {
  const {
    employees,
    loading
  } = useEmployees();

  if (loading) return <p>Loading...</p>;

  return (
    <h2>
      Total Employees: {employees.length}
    </h2>
  );
}
```

**Important:** Calling the same custom hook in two components does not automatically share one state instance. Each component gets its own hook state and its own effect execution. For shared server data, use a shared cache or data-fetching solution such as TanStack Query, or a shared state architecture when appropriate.

## **9.2 Common Custom Hooks in Enterprise React**

| Hook                | Purpose                                   |
| ------------------- | ----------------------------------------- |
| `useAuth()`         | Authentication state and user information |
| `usePermissions()`  | UI-level permission information           |
| `useFetch()`        | API request behavior                      |
| `useDebounce()`     | Delay rapidly changing values             |
| `useLocalStorage()` | Synchronize state with local storage      |
| `usePagination()`   | Pagination logic                          |
| `useForm()`         | Form state and validation                 |
| `useMediaQuery()`   | Responsive UI behavior                    |
| `useClickOutside()` | Detect outside clicks                     |
| `usePrevious()`     | Access a previous rendered value          |

## **9.3 Example: useDebounce**

```js
import { useEffect, useState } from "react";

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
```

Usage:

```jsx
function EmployeeSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    console.log("Search API:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={event => setSearch(event.target.value)}
      placeholder="Search employees"
    />
  );
}
```

This reduces unnecessary API requests when users type quickly.

## **9.4 Rules of Custom Hooks**

1. Custom Hook names should start with `use`.
2. Call Hooks only at the top level.
3. Call Hooks only inside React function components or custom Hooks.
4. Do not call Hooks conditionally.
5. A custom Hook can return values, objects, functions, or other data.
6. A custom Hook does not need to return JSX.

**Senior interview point:** Custom Hooks share logic, not automatically shared state. Use context, a state store, or a server-state cache when multiple components need the same state instance.

