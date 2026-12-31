𝟱. 𝗛𝗼𝘄 𝘄𝗼𝘂𝗹𝗱 𝘆𝗼𝘂 𝗯𝘂𝗶𝗹𝗱 𝗮 𝗳𝗶𝗹𝘁𝗲𝗿𝗮𝗯𝗹𝗲 𝗮𝗻𝗱 𝘀𝗼𝗿𝘁𝗮𝗯𝗹𝗲 𝗱𝗮𝘁𝗮 𝘁𝗮𝗯𝗹𝗲?

- How would you handle large data sets efficiently in a table with client- or server-side filtering?
- Discuss how to modularize the table headers, pagination, and rows.

Building a filterable, sortable, and paginated data table component is a core Frontend Low-Level Design (LLD) challenge. It tests your mastery over **data architecture, performance optimization at scale, component modularization, and URL-driven state synchronization**.

Below is a complete design and implementation guide.

---

# 1. Architectural Strategy: Client-Side vs. Server-Side

```text
                               ┌─────────────────────────┐
                               │       Data Volume       │
                               └────────────┬────────────┘
                                            │
                  ┌─────────────────────────┴─────────────────────────┐
                  ▼                                                   ▼
        Small/Medium (< 5,000 items)                         Large (> 5,000+ items)
      ┌──────────────────────────────┐                   ┌──────────────────────────────┐
      │     Client-Side Data Table   │                   │     Server-Side Data Table   │
      ├──────────────────────────────┤                   ├──────────────────────────────┤
      │ • Fetch entire dataset once  │                   │ • Fetch 1 page at a time     │
      │ • Filter/Sort in JS memory   │                   │ • Send search, sort & page   │
      │ • Instant zero-latency UI    │                   │   params in API query string │
      └──────────────────────────────┘                   └──────────────────────────────┘

```

| Feature               | Client-Side Engine                                                | Server-Side Engine                                                                             |
| --------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Data Fetching**     | Single fetch on mount or background refresh.                      | Re-fetch triggered on every page, filter, or sort change.                                      |
| **Filtering/Sorting** | Executed in-memory via JS array methods (`.filter()`, `.sort()`). | Executed by Database SQL/NoSQL engine (`WHERE`, `ORDER BY`, `LIMIT/OFFSET`).                   |
| **URL Sync**          | Optional.                                                         | **Essential.** Query params (`?page=2&sortBy=name&order=asc&search=john`) enable deep-linking. |
| **Best Used For**     | Dashboards, admin tools with finite records.                      | Enterprise search, analytics logs, e-commerce product catalogs.                                |

---

# 2. Modular Component Architecture

To prevent creating a massive monolithic `DataTable.tsx` component, divide the design into five single-responsibility sub-components:

```text
 <DataTableContainer /> (Handles State / API / URL Sync)
    ├── <TableSearchFilter /> (Debounced Search Input)
    └── <Table />
          ├── <TableHeader /> (Sort Icons & Column Headers)
          ├── <TableBody />
          │     └── <TableRow /> (Data Rendering & Custom Cell Renderers)
          └── <TablePagination /> (Page Controls & Items-Per-Page Selector)

```

---

# 3. Complete Production Implementation (TypeScript & React)

Here is a modular, performant implementation supporting **sorting, filtering, pagination, debouncing, and custom cell rendering**.

### A. Column Definition & Types (`table.types.ts`)

```typescript
export type SortDirection = 'asc' | 'desc' | null;

export interface ColumnDef<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  // Custom cell renderer function
  render?: (row: T) => React.ReactNode;
}

export interface TableState<T> {
  searchQuery: string;
  sortColumn: keyof T | string | null;
  sortDirection: SortDirection;
  currentPage: number;
  pageSize: number;
}

```

---

### B. Custom Hook: Client-Side Table Engine (`useDataTable.ts`)

This custom hook encapsulates all filtering, sorting, and pagination logic, memoizing results so heavy processing only runs when state actually changes.

```typescript
import { useState, useMemo } from 'react';
import { ColumnDef, TableState, SortDirection } from './table.types';

export function useDataTable<T extends Record<string, any>>(
  data: T[],
  columns: ColumnDef<T>[],
  initialPageSize = 10
) {
  const [state, setState] = useState<TableState<T>>({
    searchQuery: '',
    sortColumn: null,
    sortDirection: null,
    currentPage: 1,
    pageSize: initialPageSize,
  });

  // 1. Filter Data
  const filteredData = useMemo(() => {
    if (!state.searchQuery.trim()) return data;

    const query = state.searchQuery.toLowerCase();
    return data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query)
      )
    );
  }, [data, state.searchQuery]);

  // 2. Sort Data
  const sortedData = useMemo(() => {
    if (!state.sortColumn || !state.sortDirection) return filteredData;

    const { sortColumn, sortDirection } = state;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];

      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      const comparison = String(aVal).localeCompare(String(bVal), undefined, {
        numeric: true,
      });

      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredData, state.sortColumn, state.sortDirection]);

  // 3. Paginate Data
  const paginatedData = useMemo(() => {
    const startIndex = (state.currentPage - 1) * state.pageSize;
    return sortedData.slice(startIndex, startIndex + state.pageSize);
  }, [sortedData, state.currentPage, state.pageSize]);

  const totalPages = Math.ceil(sortedData.length / state.pageSize) || 1;

  // Actions
  const handleSearch = (query: string) => {
    setState((prev) => ({ ...prev, searchQuery: query, currentPage: 1 }));
  };

  const handleSort = (columnKey: keyof T | string) => {
    setState((prev) => {
      let newDirection: SortDirection = 'asc';

      if (prev.sortColumn === columnKey) {
        if (prev.sortDirection === 'asc') newDirection = 'desc';
        else if (prev.sortDirection === 'desc') newDirection = null;
      }

      return {
        ...prev,
        sortColumn: newDirection ? columnKey : null,
        sortDirection: newDirection,
        currentPage: 1,
      };
    });
  };

  const setPage = (page: number) => {
    setState((prev) => ({
      ...prev,
      currentPage: Math.max(1, Math.min(page, totalPages)),
    }));
  };

  const setPageSize = (size: number) => {
    setState((prev) => ({ ...prev, pageSize: size, currentPage: 1 }));
  };

  return {
    state,
    paginatedData,
    totalRecords: sortedData.length,
    totalPages,
    handleSearch,
    handleSort,
    setPage,
    setPageSize,
  };
}

```

---

### C. Sub-Components (Modular Headers, Pagination, Search)

#### 1. Search Bar with Debouncing (`TableSearchFilter.tsx`)

Prevents excessive re-renders on every keystroke.

```tsx
import React, { useState, useEffect } from 'react';

interface Props {
  onSearch: (query: string) => void;
  debounceMs?: number;
}

export const TableSearchFilter: React.FC<Props> = ({ onSearch, debounceMs = 300 }) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => onSearch(value), debounceMs);
    return () => clearTimeout(handler);
  }, [value, onSearch, debounceMs]);

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Search records..."
      style={{ padding: '8px 12px', width: '250px', marginBottom: '16px' }}
    />
  );
};

```

#### 2. Modular Table Header (`TableHeader.tsx`)

```tsx
import React from 'react';
import { ColumnDef, SortDirection } from './table.types';

interface HeaderProps<T> {
  columns: ColumnDef<T>[];
  sortColumn: keyof T | string | null;
  sortDirection: SortDirection;
  onSort: (key: keyof T | string) => void;
}

export function TableHeader<T>({
  columns,
  sortColumn,
  sortDirection,
  onSort,
}: HeaderProps<T>) {
  return (
    <thead>
      <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '2px solid #e2e8f0' }}>
        {columns.map((col) => {
          const isSorted = sortColumn === col.key;
          return (
            <th
              key={String(col.key)}
              onClick={() => col.sortable && onSort(col.key)}
              style={{
                padding: '12px',
                textAlign: 'left',
                cursor: col.sortable ? 'pointer' : 'default',
                userSelect: 'none',
              }}
            >
              {col.header}
              {col.sortable && (
                <span style={{ marginLeft: '6px', fontSize: '12px' }}>
                  {isSorted ? (sortDirection === 'asc' ? '▲' : '▼') : '↕'}
                </span>
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}

```

#### 3. Modular Table Pagination (`TablePagination.tsx`)

```tsx
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const TablePagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange,
  onPageSizeChange,
}) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
      <span style={{ fontSize: '14px', color: '#64748b' }}>
        Showing {totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1} to{' '}
        {Math.min(currentPage * pageSize, totalRecords)} of {totalRecords} records
      </span>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          style={{ padding: '6px' }}
        >
          {[10, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </select>

        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>
        <span style={{ fontSize: '14px' }}>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

```

---

### D. Assembling the Main Data Table Container Component (`DataTable.tsx`)

```tsx
import React from 'react';
import { ColumnDef } from './table.types';
import { useDataTable } from './useDataTable';
import { TableSearchFilter } from './TableSearchFilter';
import { TableHeader } from './TableHeader';
import { TablePagination } from './TablePagination';

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  initialPageSize?: number;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  initialPageSize = 10,
}: DataTableProps<T>) {
  const {
    state,
    paginatedData,
    totalRecords,
    totalPages,
    handleSearch,
    handleSort,
    setPage,
    setPageSize,
  } = useDataTable(data, columns, initialPageSize);

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <TableSearchFilter onSearch={handleSearch} />

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <TableHeader
          columns={columns}
          sortColumn={state.sortColumn}
          sortDirection={state.sortDirection}
          onSort={handleSort}
        />
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ padding: '24px', textAlign: 'center' }}>
                No records found.
              </td>
            </tr>
          ) : (
            paginatedData.map((row, rowIndex) => (
              <tr key={row.id || rowIndex} style={{ borderBottom: '1px solid #e2e8f0' }}>
                {columns.map((col) => (
                  <td key={String(col.key)} style={{ padding: '12px' }}>
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      <TablePagination
        currentPage={state.currentPage}
        totalPages={totalPages}
        pageSize={state.pageSize}
        totalRecords={totalRecords}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}

```

---

# 4. Usage Example with Custom Cell Renderers

```tsx
import React from 'react';
import { DataTable } from './DataTable';
import { ColumnDef } from './table.types';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

const usersData: User[] = [
  { id: '1', name: 'Sudhir Jedhe', email: 'sudhir@example.com', role: 'UI Lead', status: 'Active' },
  { id: '2', name: 'Kishori Jedhe', email: 'kishori@example.com', role: 'Developer', status: 'Active' },
  { id: '3', name: 'Arvind Jedhe', email: 'arvind@example.com', role: 'Manager', status: 'Inactive' },
];

const columns: ColumnDef<User>[] = [
  { key: 'name', header: 'User Name', sortable: true },
  { key: 'email', header: 'Email Address', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    // Custom cell renderer badge
    render: (user) => (
      <span
        style={{
          padding: '4px 8px',
          borderRadius: '12px',
          fontSize: '12px',
          backgroundColor: user.status === 'Active' ? '#dcfce7' : '#fee2e2',
          color: user.status === 'Active' ? '#15803d' : '#b91c1c',
        }}
      >
        {user.status}
      </span>
    ),
  },
];

export const UserManagementPage = () => {
  return (
    <div style={{ padding: '32px' }}>
      <h2>User Directory</h2>
      <DataTable data={usersData} columns={columns} initialPageSize={10} />
    </div>
  );
};

```

---

# Key Performance & LLD Optimization Checklist

1. **Memoization:** Wrap row data transformations in `useMemo()` inside custom hooks so sorting or filtering 10,000 records doesn't re-run unless relevant state variables change.
2. **Debounced Search Input:** Debouncing search input prevents state updates on every keypress, saving CPU cycles.
3. **DOM Virtualization for Extreme Datasets:** If client-side rendering exceeds $1,000+$ DOM rows simultaneously without pagination, integrate `react-window` or `TanStack Table` to virtualize table body rows.

***********************

Your implementation is a good starting point for a **Senior React Developer LLD interview**. However, there are some important production-level improvements and edge cases an interviewer may expect you to explain.

Let's review it from a senior developer's perspective.

# **1. Important improvements in your implementation**

\| Area | Current implementation | Recommended improvement |\
\|---|---|---|\
\| Search | Searches all object values | Search only configured searchable columns |\
\| Sorting | Converts everything to string | Support number, date and string sorting |\
\| Pagination | Client-side slicing | Server-side pagination for large datasets |\
\| API calls | Not implemented | Add loading, error and cancellation handling |\
\| Debouncing | `setTimeout` | Ensure stable callback references |\
\| Row keys | `row.id || rowIndex` | Require a unique row ID |\
\| URL sync | Not implemented | Sync filters, sorting and pagination with URL |\
\| Performance | `useMemo` | Add virtualization for large visible datasets |\
\| Filters | Global search only | Add column-specific filters |

# **2. Real-world senior-level architecture**

Consider an enterprise User Management application with:

- 100,000 user records.
- Search by username and email.
- Filter by role and status.
- Sort by username, joining date and status.
- Pagination with 10, 25 and 50 records.
- API-based data fetching.

I would choose server-side processing.

**Component architecture**

**UserManagementPage**

Owns URL state and table configuration

**DataTableContainer**

API integration and state management

**TableToolbar**

Search and filters

**TableHeader**

Column sorting

**TableBody**

Rows and cells

**TablePagination**

Page navigation

**Custom useDataTable hook**

Query state, API requests, loading and error handling

**Backend API → Database**

Filtering, sorting and pagination

# **3. Server-side API implementation**

Example API request:

```http
GET /api/users?page=1&limit=10&search=john&sortBy=name&sortOrder=asc&status=Active
```

Example response:

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Smith",
      "email": "john@example.com",
      "role": "Developer",
      "status": "Active"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "pageSize": 10,
    "totalRecords": 100000,
    "totalPages": 10000
  }
}
```

### **Custom hook with API cancellation**

This is an important improvement over the original client-side hook.

```typescript
import { useEffect, useState } from "react";

function useUsers(params: {
  page: number;
  pageSize: number;
  search: string;
  sortBy: string;
  sortOrder: string;
}) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      setLoading(true);
      setError(null);

      try {
        const query = new URLSearchParams({
          page: String(params.page),
          limit: String(params.pageSize),
          search: params.search,
          sortBy: params.sortBy,
          sortOrder: params.sortOrder,
        });

        const response = await fetch(
          `/api/users?${query}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const result = await response.json();

        setUsers(result.data ?? []);
      } catch (err) {
        if (
          err instanceof Error &&
          err.name !== "AbortError"
        ) {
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

  }, [
    params.page,
    params.pageSize,
    params.search,
    params.sortBy,
    params.sortOrder,
  ]);

  return { users, loading, error };
}
```

**Why AbortController?**

Imagine this scenario:

1. User searches for `John`.
2. API request starts.
3. User quickly changes search to `John Smith`.
4. Another API request starts.
5. The first request might finish after the second request.

Without cancellation or stale-response protection, an older response could overwrite newer results.

`AbortController` helps prevent this problem.

# **4. Important performance optimization techniques**

| Technique              | Why do we need it?                               |
| ---------------------- | ------------------------------------------------ |
| Debouncing             | Avoid unnecessary API calls during typing        |
| AbortController        | Cancel outdated API requests                     |
| useMemo                | Avoid unnecessary expensive calculations         |
| React.memo             | Reduce unnecessary child component renders       |
| useCallback            | Stabilize callback references where useful       |
| Virtualization         | Render only visible rows                         |
| Server-side pagination | Avoid downloading the entire dataset             |
| URL synchronization    | Preserve filters when refreshing or sharing URLs |

For virtualization, you can consider TanStack Virtual or react-window.

# **5. Interview questions you should prepare**

These are common follow-up questions for this LLD problem.

1. What happens if the user changes the search while an API request is already running?
2. How would you prevent unnecessary API calls while typing?
3. How would you implement multi-column sorting?
4. How would you preserve filters after browser refresh?
5. What happens if the current page becomes invalid after filtering?
6. How would you implement select-all across multiple pages?
7. How would you handle 1 million records?
8. How would you implement dynamic columns?
9. How would you support custom cell rendering?
10. How would you prevent unnecessary re-renders in table rows?

# **6. Test your understanding**

Let's approach this like a senior React interview.

**Senior React LLD quiz**

4/4 answered

**1. You have 100,000 records. Where should filtering and sorting happen?**

React component only

Backend/database

CSS

**Incorrect**

Server-side filtering and sorting avoid transferring and processing the entire dataset in the browser.

**2. A user types John and immediately types Johnson. What should you implement?**

setInterval

Debouncing and request cancellation

Force component re-render

**Correct**

Debouncing reduces requests, while cancellation prevents outdated requests from updating the UI.

**3. The user is on page 5 and applies a filter that returns only 2 pages. What should happen?**

Keep page 5

Reset to page 1

Show blank records

**Correct**

Reset pagination when search or filters change, or clamp the page to a valid range.

**4. What is the purpose of virtualization?**

Reduce API response size

Render only visible rows

Replace pagination

**Incorrect**

Virtualization reduces DOM nodes and rendering work for large lists.

**Your score: 2/4**

Try again

**My senior-level recommendation:** In an interview, don't start by writing JSX. First explain client-side versus server-side processing, define the state architecture, explain API handling and performance, and then implement modular components. This demonstrates design thinking rather than just React coding.

# **Senior React Developer Interview – Data Table LLD**

These 10 questions are important for a senior React developer interview. I'll explain each with:

1. Real-world scenario.
2. Technical approach.
3. React implementation.
4. Interview-ready answer.

Let's use an enterprise User Management application as our example.

## **1. What happens if the user changes the search while an API request is already running?**

**Scenario:**

A user searches for `John`. An API request starts. Before it completes, the user changes the search to `Johnson`.

The problem is that the first API response might arrive after the second response and overwrite the latest results.

**Solution: AbortController**

```typescript
import { useEffect, useState } from "react";

function useUserSearch(search: string) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `/api/users?search=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const result = await response.json();

        setUsers(result.data ?? []);

      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error(error);
        }
      }
    };

    fetchUsers();

    return () => controller.abort();

  }, [search]);

  return users;
}
```

**Execution flow:**

User searches `John`

API Request 1 starts

User changes search to `Johnson`

Request 1 cancelled

API Request 2 starts

Latest results displayed

**Interview answer:** I would use AbortController to cancel outdated requests when the search dependency changes. This prevents stale responses from updating the UI.

## **2. How would you prevent unnecessary API calls while typing?**

**Scenario:**

A user types `Johnson`.

Without optimization:

- J → API call
- Jo → API call
- Joh → API call
- John → API call
- Johns → API call
- Johnson → API call

Six API calls!

**Solution: Debouncing**

Wait until the user stops typing for 300 milliseconds before making the API request.

```typescript
import { useEffect, useState } from "react";

function useDebounce(value: string, delay = 300) {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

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

```typescript
function UserSearch() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const users = useUserSearch(debouncedSearch);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search users..."
    />
  );
}
```

**Important distinction:**

| Technique       | Purpose                       |
| --------------- | ----------------------------- |
| Debouncing      | Reduces unnecessary API calls |
| Throttling      | Limits execution frequency    |
| AbortController | Cancels outdated requests     |

**Interview answer:** I would implement a reusable `useDebounce` custom hook and trigger API requests only when the debounced search value changes.

## **3. How would you implement multi-column sorting?**

**Scenario:**

An employee table has:

- Department
- Employee Name
- Joining Date
- Salary

The requirement is:

1. Sort by department ascending.
2. Within each department, sort by salary descending.
3. If salary is equal, sort by employee name ascending.

This is called multi-column sorting.

**Solution: Maintain an array of sorting configurations.**

```typescript
type SortConfig = {
  key: string;
  direction: "asc" | "desc";
};

const [sorting, setSorting] = useState<SortConfig[]>([
  { key: "department", direction: "asc" },
  { key: "salary", direction: "desc" },
  { key: "name", direction: "asc" },
]);
```

Sorting function:

```typescript
function multiSort<T extends Record<string, any>>(
  data: T[],
  sorting: SortConfig[]
) {
  return [...data].sort((a, b) => {
    for (const sort of sorting) {
      const aValue = a[sort.key];
      const bValue = b[sort.key];

      let result = 0;

      if (aValue == null && bValue == null) {
        result = 0;
      } else if (aValue == null) {
        result = 1;
      } else if (bValue == null) {
        result = -1;
      } else if (
        typeof aValue === "number" &&
        typeof bValue === "number"
      ) {
        result = aValue - bValue;
      } else {
        result = String(aValue).localeCompare(
          String(bValue),
          undefined,
          { numeric: true }
        );
      }

      if (result !== 0) {
        return sort.direction === "asc"
          ? result
          : -result;
      }
    }

    return 0;
  });
}
```

Usage:

```typescript
const sortedEmployees = useMemo(
  () => multiSort(employees, sorting),
  [employees, sorting]
);
```

For server-side sorting, send the sorting configuration to the backend instead.

**Interview answer:** I would maintain sorting as an ordered array of column keys and directions. The sorting algorithm compares each configured column until it finds a difference.

## **4. How would you preserve filters after browser refresh?**

**Scenario:**

A user applies these filters:

- Search: John
- Status: Active
- Department: IT
- Page: 3
- Sort: Joining Date descending

The user refreshes the browser. All filters should remain applied.

**Solution: Store table state in URL query parameters.**

Example URL:

```plaintext
/users?search=john&status=active&department=IT&page=3&sortBy=joiningDate&sortOrder=desc
```

### **Implementation using React Router**

```typescript
import { useSearchParams } from "react-router-dom";

function UserTable() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const search = searchParams.get("search") ?? "";
  const status = searchParams.get("status") ?? "all";
  const page = Number(searchParams.get("page") ?? 1);

  const updateFilters = (key: string, value: string) => {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      if (key !== "page") {
        params.set("page", "1");
      }

      return params;
    });
  };

  return (
    <>
      <input
        value={search}
        onChange={e =>
          updateFilters("search", e.target.value)
        }
      />

      <button
        onClick={() =>
          updateFilters("status", "active")
        }
      >
        Active Users
      </button>
    </>
  );
}
```

**Why URL instead of localStorage?**

| URL query params                | localStorage                    |
| ------------------------------- | ------------------------------- |
| Survives refresh                | Survives refresh                |
| Shareable URL                   | Not shareable                   |
| Browser back/forward support    | No automatic history            |
| Good for filters and pagination | Good for persistent preferences |

**Interview answer:** I prefer URL query parameters for table filters, sorting and pagination because they support browser refresh, deep linking, bookmarking and browser navigation.

## **5. What happens if the current page becomes invalid after filtering?**

**Scenario:**

Suppose:

- Total records = 100
- Page size = 10
- Current page = 10
- User applies a filter.
- Filtered records = 15.

Now only two pages exist, but the user is still on page 10.

The table displays no records even though matching records exist.

**Solution: Reset pagination when filters change.**

```typescript
const handleSearch = (value: string) => {
  setSearch(value);
  setCurrentPage(1);
};

const handleStatusFilter = (status: string) => {
  setStatus(status);
  setCurrentPage(1);
};
```

Additionally, validate the current page whenever the total page count changes.

```typescript
useEffect(() => {
  setCurrentPage(prev =>
    Math.min(prev, totalPages)
  );
}, [totalPages]);
```

Calculate total pages:

```typescript
const totalPages = Math.max(
  1,
  Math.ceil(totalRecords / pageSize)
);
```

**Interview answer:** I would reset the page to 1 whenever search or filter criteria change. I would also validate the current page against the updated total page count to prevent invalid pagination states.

## **6. How would you implement select-all across multiple pages?**

**Scenario:**

An employee management application contains 1,000 employees.

- Page 1 displays 10 employees.
- User selects all 10.
- User moves to page 2.
- User selects another 10.
- User clicks Delete Selected.

The application should remember all 20 selected employees.

**Common mistake:** Maintaining selection only inside the current page component.

**Solution: Maintain selected IDs in parent state.**

```typescript
const [selectedIds, setSelectedIds] =
  useState<Set<string>>(new Set());
```

### **Toggle individual selection**

```typescript
const toggleSelection = (id: string) => {
  setSelectedIds(prev => {
    const updated = new Set(prev);

    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }

    return updated;
  });
};
```

### **Select all records on current page**

```typescript
const toggleSelectAll = (pageIds: string[]) => {
  setSelectedIds(prev => {
    const updated = new Set(prev);

    const allSelected = pageIds.every(
      id => updated.has(id)
    );

    pageIds.forEach(id => {
      if (allSelected) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
    });

    return updated;
  });
};
```

### **Delete selected records**

```typescript
const deleteSelected = async () => {
  const ids = Array.from(selectedIds);

  await fetch("/api/users/bulk-delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ids }),
  });

  setSelectedIds(new Set());
};
```

### **Important: Two different select-all requirements**

| Requirement                                  | Implementation              |
| -------------------------------------------- | --------------------------- |
| Select all on current page                   | Store selected IDs in Set   |
| Select all matching records across all pages | Server-side selection model |

For selecting millions of matching records, don't download every ID.

Instead, maintain a selection model:

```typescript
const selection = {
  mode: "allMatching",
  excludedIds: ["101", "105"]
};
```

The backend understands that all records matching the current filters are selected except the excluded IDs.

**Interview answer:** I would maintain selected record IDs in a parent-level Set so selection persists across pagination. For selecting all matching records across a large dataset, I would use a server-side selection model with excluded IDs.

## **7. How would you handle 1 million records?**

**Scenario:**

An analytics application needs to display one million transaction records.

Fetching all records and rendering them directly in React would create performance and memory problems.

**Solution: Use server-side processing and virtualization.**

**Recommended architecture**

**React Data Table**

Search, sorting and filters

**API layer**

Fetch only requested records

**Backend database**

Indexed queries, filtering and sorting

**Frontend rendering optimization**

Server-side pagination or cursor-based loading

Virtualized table rows

Debounced search and request cancellation

Database indexes on frequently filtered columns

### **Pagination example**

```typescript
const fetchTransactions = async (page: number) => {
  const response = await fetch(
    `/api/transactions?page=${page}&limit=50`
  );

  return response.json();
};
```

### **Virtualization example**

Using `@tanstack/react-virtual`:

```typescript
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

function VirtualTable({ rows }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 45,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{ height: 400, overflow: "auto" }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map(item => (
          <div
            key={rows[item.index].id}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: item.size,
              transform: `translateY(${item.start}px)`,
            }}
          >
            {rows[item.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

This example virtualizes the rows already supplied to the component. It does not fetch one million records.

**Important distinction:**

- Server-side pagination reduces data transferred to the browser.
- Virtualization reduces the number of DOM elements rendered.
- Database indexing improves query performance.
- Cursor pagination can be more efficient than large OFFSET queries.

**Interview answer:** I would never load one million records into React state. I would implement backend filtering, sorting and pagination, then use virtualization to render only visible rows.

## **8. How would you implement dynamic columns?**

**Scenario:**

An enterprise application has different user roles:

- Admin can see Name, Email, Role, Salary and Status.
- Manager can see Name, Email, Department and Status.
- Employee can see Name, Email and Department.

Instead of creating separate tables, we should configure columns dynamically.

**Solution: Use column configuration.**

```typescript
interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  visible?: boolean;
  render?: (row: T) => React.ReactNode;
}

const columns: ColumnDef<User>[] = [
  {
    key: "name",
    header: "Name",
    sortable: true,
    visible: true,
  },
  {
    key: "email",
    header: "Email",
    sortable: true,
    visible: true,
  },
  {
    key: "department",
    header: "Department",
    visible: true,
  },
  {
    key: "salary",
    header: "Salary",
    visible: true,
  },
  {
    key: "status",
    header: "Status",
    visible: true,
  },
];
```

### **Filter columns based on user role**

```typescript
const roleColumns = {
  admin: [
    "name", "email", "department", "salary", "status"
  ],
  manager: [
    "name", "email", "department", "status"
  ],
  employee: [
    "name", "email", "department"
  ],
};

const visibleColumns = columns.filter(column =>
  roleColumns[userRole].includes(String(column.key))
);
```

### **Render dynamically**

```typescript
<table>
  <thead>
    <tr>
      {visibleColumns.map(column => (
        <th key={String(column.key)}>
          {column.header}
        </th>
      ))}
    </tr>
  </thead>

  <tbody>
    {users.map(user => (
      <tr key={user.id}>
        {visibleColumns.map(column => (
          <td key={String(column.key)}>
            {String(user[column.key] ?? "")}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
</table>
```

**Real-world considerations:**

- Allow users to show/hide columns.
- Support column reordering.
- Persist column preferences.
- Support different column widths.
- Enforce permissions on the backend too.

Important: Hiding a salary column in React is not sufficient security. The backend must not expose unauthorized salary data.

**Interview answer:** I would use a configuration-driven column architecture. This makes the table reusable and allows columns to change based on permissions, user preferences and business requirements.

## **9. How would you support custom cell rendering?**

**Scenario:**

An employee table has a Status column.

Instead of displaying plain text:

```plaintext
Active
Inactive
Pending
```

The requirement is to display colored status badges.

Similarly:

- Email should be clickable.
- Salary should have currency formatting.
- Joining date should have date formatting.
- Actions should display Edit and Delete buttons.

**Solution: Use a render function in column configuration.**

### **Column configuration**

```typescript
interface ColumnDef<T> {
  key: keyof T;
  header: string;
  render?: (row: T) => React.ReactNode;
}

const columns: ColumnDef<User>[] = [
  {
    key: "name",
    header: "Employee Name",
  },
  {
    key: "email",
    header: "Email",
    render: user => (
      <a href={`mailto:${user.email}`}>
        {user.email}
      </a>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: user => (
      <span className={`status-${user.status.toLowerCase()}`}>
        {user.status}
      </span>
    ),
  },
  {
    key: "salary",
    header: "Salary",
    render: user =>
      new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(user.salary),
  },
  {
    key: "actions",
    header: "Actions",
    render: user => (
      <>
        <button onClick={() => handleEdit(user.id)}>
          Edit
        </button>

        <button onClick={() => handleDelete(user.id)}>
          Delete
        </button>
      </>
    ),
  },
];
```

### **Generic cell component**

```typescript
function TableCell<T>({
  column,
  row,
}: {
  column: ColumnDef<T>;
  row: T;
}) {
  return (
    <td>
      {column.render
        ? column.render(row)
        : String(row[column.key] ?? "")}
    </td>
  );
}
```

**Why is this useful?**

We separate table structure from business-specific presentation.

The same DataTable component can be reused for:

- Employee management.
- Banking transactions.
- Insurance policies.
- E-commerce orders.
- Investment portfolios.

**Interview answer:** I would support a custom render callback in the column definition. This allows consumers to customize individual cells without modifying the core table implementation.

## **10. How would you prevent unnecessary re-renders in table rows?**

**Scenario:**

A table displays 1,000 employee rows.

The user updates one employee's status.

Ideally, only the affected row should re-render instead of all 1,000 rows.

**Solution: React.memo + stable props + immutable updates.**

### **Step 1: Create a memoized row component**

```typescript
import React from "react";

const TableRow = React.memo(function TableRow({
  user,
  onEdit,
}: {
  user: User;
  onEdit: (id: string) => void;
}) {
  console.log("Rendering:", user.name);

  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.status}</td>
      <td>
        <button onClick={() => onEdit(user.id)}>
          Edit
        </button>
      </td>
    </tr>
  );
});
```

### **Step 2: Use useCallback for stable functions**

```typescript
const handleEdit = useCallback((id: string) => {
  console.log("Editing user:", id);
}, []);
```

### **Step 3: Update only the modified record**

```typescript
const updateUserStatus = (id: string) => {
  setUsers(prev =>
    prev.map(user =>
      user.id === id
        ? { ...user, status: "Inactive" }
        : user
    )
  );
};
```

### **Step 4: Render rows**

```typescript
<tbody>
  {users.map(user => (
    <TableRow
      key={user.id}
      user={user}
      onEdit={handleEdit}
    />
  ))}
</tbody>
```

### **How does React.memo help?**

React.memo performs a shallow comparison of props.

| Scenario                        | Re-render?                     |
| ------------------------------- | ------------------------------ |
| Same user object reference      | No                             |
| Different user object reference | Yes                            |
| Same callback reference         | No additional reason to render |
| New callback reference          | Yes                            |

When we update one user immutably, the updated user gets a new object reference. Other user objects retain their references.

Therefore, unchanged rows can skip rendering.

**Important senior-level points:**

- Avoid creating unnecessary objects and callbacks inside the parent render.
- Use stable keys.
- Don't use array indexes as keys for dynamic data.
- Use virtualization for very large tables.
- Don't blindly wrap every component in React.memo. Measure performance first.

**Interview answer:** I would use React.memo for row components, useCallback for callbacks passed to rows, and immutable state updates. This allows React to skip rendering rows whose props haven't changed.

# **Final interview revision sheet**

| Question                 | Main React concept                      |
| ------------------------ | --------------------------------------- |
| 1. Running API request   | AbortController                         |
| 2. Unnecessary API calls | Debouncing                              |
| 3. Multi-column sorting  | Sorting configuration                   |
| 4. Preserve filters      | URLSearchParams                         |
| 5. Invalid page          | Pagination state validation             |
| 6. Select across pages   | Set and selection model                 |
| 7. One million records   | Server-side pagination + virtualization |
| 8. Dynamic columns       | Configuration-driven architecture       |
| 9. Custom cell rendering | Render props / render callback          |
| 10. Prevent re-renders   | React.memo + useCallback                |

## **Bonus: What would I expect from a senior React developer?**

When designing a reusable data table, I would evaluate these five areas:

1. **Architecture:** Separation of concerns and reusable components.
2. **State management:** Search, sorting, filtering, pagination and selection.
3. **Performance:** Memoization, virtualization and API optimization.
4. **Scalability:** Server-side processing and configurable columns.
5. **Maintainability:** TypeScript generics, custom renderers and testability.

**One important interview tip:** Don't just explain which React hook you would use. Explain the problem, why the solution works, and what happens in edge cases. That is what differentiates a senior-level answer from a basic React answer.
