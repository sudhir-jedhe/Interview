# **6. Refactoring Enterprise React Applications**

## **What is Refactoring?**

Refactoring means improving the internal structure of existing code without changing its externally observable behavior.

The objective is to improve:

- Readability.
- Maintainability.
- Reusability.
- Testability.
- Performance where needed.
- Separation of concerns.

### **Real-world scenario**

Imagine you are working on an existing React application that has been developed over several years.

You notice:

- Large components containing hundreds of lines.
- Repeated API calls.
- Duplicated business calculations.
- Deeply nested conditions.
- Unnecessary state variables.
- Complex prop drilling.
- Difficult unit testing.

You should not rewrite the entire application immediately.

Instead, refactor incrementally.

## **Step 1: Identify code smells**

| Code smell                  | Possible improvement                       |
| --------------------------- | ------------------------------------------ |
| Duplicate business logic    | Extract reusable functions                 |
| Large React component       | Split into smaller components              |
| Repeated API logic          | Create service modules or hooks            |
| Deep conditional rendering  | Use early returns or component composition |
| Too many state variables    | Group related state or use a reducer       |
| Unnecessary useEffect       | Derive values during rendering             |
| Complex function parameters | Use a configuration object                 |
| Tight service coupling      | Apply dependency injection                 |
| Large switch statements     | Consider a strategy registry               |
| Difficult testing           | Separate business logic from UI            |

## **Step 2: Refactor a large React component**

### **Before refactoring**

```jsx
function EmployeeDashboard() {
  const [employees, setEmployees] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    setLoading(true);

    fetch("/api/employees")
      .then(response => response.json())
      .then(data => {
        setEmployees(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Employee Dashboard</h2>

      <input
        value={search}
        onChange={event => setSearch(event.target.value)}
        placeholder="Search employees"
      />

      {loading && <p>Loading...</p>}

      {filteredEmployees.map(employee => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.department}</p>
        </div>
      ))}
    </div>
  );
}
```

### **After refactoring**

**1. API service**

```js
// services/employeeService.js

export async function getEmployees(signal) {
  const response = await fetch("/api/employees", {
    signal
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}
```

**2. Custom hook**

```js
// hooks/useEmployees.js

import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEmployees() {
      try {
        const data = await getEmployees(controller.signal);
        setEmployees(data);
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

    loadEmployees();

    return () => controller.abort();
  }, []);

  return { employees, loading, error };
}
```

**3. Employee search component**

```jsx
function EmployeeSearch({ search, onSearchChange }) {
  return (
    <input
      value={search}
      onChange={event => onSearchChange(event.target.value)}
      placeholder="Search employees"
    />
  );
}
```

**4. Employee list component**

```js
function EmployeeList({ employees }) {
  if (employees.length === 0) {
    return <p>No employees found</p>;
  }

  return (
    <ul>
      {employees.map(employee => (
        <li key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.department}</p>
        </li>
      ))}
    </ul>
  );
}
```

**5. Refactored dashboard**

```jsx
import { useMemo, useState } from "react";
import { useEmployees } from "../hooks/useEmployees";

function EmployeeDashboard() {
  const { employees, loading, error } = useEmployees();
  const [search, setSearch] = useState("");

  const filteredEmployees = useMemo(() => {
    return employees.filter(employee =>
      employee.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [employees, search]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Employee Dashboard</h2>

      <EmployeeSearch
        search={search}
        onSearchChange={setSearch}
      />

      <EmployeeList employees={filteredEmployees} />
    </div>
  );
}

export default EmployeeDashboard;
```

Here, `useMemo` is optional and should be retained when profiling shows that the calculation is expensive or memoization provides a meaningful benefit. For a small employee list, a direct `filter()` may be simpler.

## **7. A practical enterprise refactoring workflow**

When refactoring an existing React application, follow this approach:

## **Incremental refactoring workflow**

1. **Understand existing behavior**

   Review requirements, user flows, API contracts, and dependencies.
2. **Identify code smells**

   Find duplication, large components, coupling, and complex conditions.
3. **Write or improve tests**

   Protect current behavior before changing implementation.
4. **Refactor incrementally**

   Extract utilities, hooks, components, and services one responsibility at a time.
5. **Validate behavior**

   Run unit, integration, and end-to-end tests.
6. **Measure performance**

   Use React Profiler and browser performance tools where relevant.
7. **Review and release**

   Perform code review and deploy incrementally with monitoring.

### **Important refactoring techniques**

| Technique                         | Purpose                                        |
| --------------------------------- | ---------------------------------------------- |
| Extract Function                  | Move repeated or complex logic into a function |
| Extract Component                 | Move UI into a reusable component              |
| Extract Custom Hook               | Reuse stateful React logic                     |
| Replace Conditional with Strategy | Simplify complex behavior selection            |
| Remove Duplicate Code             | Centralize shared business rules               |
| Replace Magic Numbers             | Use named constants                            |
| Simplify Conditions               | Improve readability                            |
| Introduce Dependency Injection    | Reduce tight coupling                          |

