***3️⃣ Build a reusable Searchable Data Table with Pagination, Sorting, and Filtering.md***

Here is a complete, production-ready **Searchable Data Table** built with React and TypeScript. It includes client-side searching, column-based sorting, pagination, and status filtering without relying on external UI libraries.

---

### Implementation (`SearchableDataTable.tsx`)

```tsx
import React, { useState, useMemo } from 'react';

// --- Type Definitions ---
export interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchKeys: (keyof T)[];
  filterKey?: keyof T;
  filterOptions?: string[];
  initialPageSize?: number;
}

type SortOrder = 'asc' | 'desc';

export function SearchableDataTable<T extends Record<string, any>>({
  data,
  columns,
  searchKeys,
  filterKey,
  filterOptions = [],
  initialPageSize = 5,
}: TableProps<T>) {
  // --- States ---
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  // 1. FILTER & SEARCH
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // Status/Category Dropdown Filter
      if (filterKey && selectedFilter !== 'ALL') {
        if (String(item[filterKey]).toUpperCase() !== selectedFilter.toUpperCase()) {
          return false;
        }
      }

      // Multi-column Global Search
      if (searchTerm.trim() === '') return true;

      return searchKeys.some((key) => {
        const val = item[key];
        return val ? String(val).toLowerCase().includes(searchTerm.toLowerCase()) : false;
      });
    });
  }, [data, searchTerm, selectedFilter, filterKey, searchKeys]);

  // 2. SORT
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (aVal === bVal) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      let comparison = 0;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [filteredData, sortKey, sortOrder]);

  // 3. PAGINATION
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  // --- Handlers ---
  const handleSort = (key: keyof T, sortable?: boolean) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
    setCurrentPage(1); // Reset to page 1 on sort change
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to page 1 on search
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedFilter(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div style={{ width: '100%', maxWidth: '900px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      {/* Controls Header: Search, Filter & Page Size */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearch}
          style={{ padding: '8px 12px', minWidth: '220px', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <div style={{ display: 'flex', gap: '1rem' }}>
          {/* Category/Status Filter */}
          {filterKey && filterOptions.length > 0 && (
            <select value={selectedFilter} onChange={handleFilterChange} style={{ padding: '8px', borderRadius: '4px' }}>
              <option value="ALL">All Categories</option>
              {filterOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}

          {/* Rows per page */}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            style={{ padding: '8px', borderRadius: '4px' }}
          >
            {[5, 10, 20].map((size) => (
              <option key={size} value={size}>
                Show {size}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Data Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', border: '1px solid #ddd' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f5', borderBottom: '2px solid #ddd' }}>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                onClick={() => handleSort(col.key, col.sortable)}
                style={{
                  padding: '12px',
                  cursor: col.sortable ? 'pointer' : 'default',
                  userSelect: 'none',
                }}
              >
                {col.label}
                {col.sortable && (
                  <span style={{ marginLeft: '6px', fontSize: '12px', color: '#888' }}>
                    {sortKey === col.key ? (sortOrder === 'asc' ? '▲' : '▼') : '↕'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                {columns.map((col) => (
                  <td key={String(col.key)} style={{ padding: '12px' }}>
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: '24px', textAlign: 'center', color: '#666' }}>
                No records found matching your search criteria.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <span style={{ fontSize: '14px', color: '#555' }}>
          Showing {paginatedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to{' '}
          {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} entries
        </span>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            style={{ padding: '6px 12px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
            Previous
          </button>
          <span style={{ padding: '6px 12px', fontWeight: 'bold' }}>
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            style={{ padding: '6px 12px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

```

---

### Example Usage (`App.tsx`)

```tsx
import React from 'react';
import { SearchableDataTable, Column } from './SearchableDataTable';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
}

const USERS_DATA: User[] = [
  { id: 1, name: 'Sudhir Jedhe', email: 'sudhir@example.com', role: 'UI Lead', status: 'Active' },
  { id: 2, name: 'Alice Smith', email: 'alice@example.com', role: 'Developer', status: 'Active' },
  { id: 3, name: 'Bob Jones', email: 'bob@example.com', role: 'Designer', status: 'Inactive' },
  { id: 4, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Product Manager', status: 'Active' },
  { id: 5, name: 'David Miller', email: 'david@example.com', role: 'Developer', status: 'Inactive' },
  { id: 6, name: 'Eva Green', email: 'eva@example.com', role: 'QA Lead', status: 'Active' },
];

const columns: Column<User>[] = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: false },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (value) => (
      <span
        style={{
          padding: '4px 8px',
          borderRadius: '12px',
          backgroundColor: value === 'Active' ? '#dcfce7' : '#fee2e2',
          color: value === 'Active' ? '#15803d' : '#b91c1c',
          fontWeight: 'bold',
          fontSize: '12px',
        }}
      >
        {String(value)}
      </span>
    ),
  },
];

export default function App() {
  return (
    <div>
      <SearchableDataTable
        data={USERS_DATA}
        columns={columns}
        searchKeys={['name', 'email', 'role']}
        filterKey="status"
        filterOptions={['Active', 'Inactive']}
        initialPageSize={5}
      />
    </div>
  );
}

```

Your implementation is a good starting point for a **Senior React Developer machine-coding round**. It covers the four essential operations:

1. Global search across multiple columns.
2. Column-based sorting.
3. Status/category filtering.
4. Client-side pagination.

The component is reusable because it uses TypeScript generics and accepts configurable columns, search keys, and filter keys.

However, I would not call the current implementation fully production-ready yet. There are several important edge cases, TypeScript improvements, accessibility concerns, and performance considerations to address.

# **1. Architecture and execution flow**

Your table follows the correct data-processing sequence:

**Original data**

API response / props

**Search + Filtering**

filteredData

**Sorting**

sortedData

**Pagination**

paginatedData

**Render table**

Visible rows

This order matters.

For example, if you paginate before filtering, matching records on later pages might never appear in the results.

**Remember this interview rule:**

Search → Filter → Sort → Paginate.

# **2. Important issues in your implementation**

| Area          | Current issue                                         | Recommended improvement                                 |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------- |
| TypeScript    | `any` in generic constraint                           | Use `Record<string, unknown>` or a more precise generic |
| Search        | Falsy values like `0` are ignored                     | Check for `null` and `undefined`                        |
| Search        | `searchKeys` may be recreated on every parent render  | Stabilize configuration or account for its identity     |
| Sorting       | Null values move to the beginning in descending order | Keep nulls consistently at the end                      |
| Sorting       | Dates and mixed value types aren't handled            | Add custom column comparators                           |
| Pagination    | Page can become invalid when data shrinks             | Clamp the page to the available range                   |
| Row keys      | Uses array index                                      | Use a stable unique row ID                              |
| Accessibility | Sortable headers use clickable `<th>`                 | Use actual buttons and `aria-sort`                      |
| Search UX     | Search executes on every keystroke                    | Consider debouncing for large datasets                  |
| Empty state   | Doesn't distinguish no data from no matches           | Provide appropriate messages                            |

## **Issue 1: Search incorrectly ignores zero**

Your current code:

```typescript
return val
  ? String(val).toLowerCase().includes(searchTerm.toLowerCase())
  : false;
```

If the value is `0`, it returns `false` without searching.

Better:

```typescript
return val != null &&
  String(val)
    .toLowerCase()
    .includes(searchTerm.trim().toLowerCase());
```

## **Issue 2: Null sorting is inconsistent**

Your current comparator handles null values before applying the sort direction.

However, when sorting descending, the final multiplication by `-1` reverses the null ordering too.

A better approach is:

```typescript
function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }

  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}
```

Then apply the sort direction only to non-null comparisons:

```typescript
const comparison = compareValues(a[sortKey], b[sortKey]);

if (a[sortKey] == null || b[sortKey] == null) {
  return comparison;
}

return sortOrder === "asc" ? comparison : -comparison;
```

## **Issue 3: Pagination can display an invalid page**

Imagine:

- Current page = 5.
- Page size = 5.
- Dataset initially contains 25 records.
- A search reduces the results to 3 records.

Your current code resets the page when search changes, which helps. But other changes to the dataset, such as an API refresh or deletion, can still make the current page invalid.

Use a derived safe page:

```typescript
const totalPages = Math.max(
  1,
  Math.ceil(sortedData.length / pageSize)
);

const safePage = Math.min(currentPage, totalPages);

const startIndex = (safePage - 1) * pageSize;

const paginatedData = sortedData.slice(
  startIndex,
  startIndex + pageSize
);
```

This prevents the table from rendering an empty page just because the underlying data changed.

# **3. Improve the TypeScript design**

Your current column definition is:

```typescript
export interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
}
```

The limitation is that `T[keyof T]` represents the union of all property value types.

For example, if `User` has `id: number` and `name: string`, the render callback receives `number | string | ...`, rather than the exact value type associated with the column.

A more precise design is:

```typescript
export type Column<T> = {
  [K in keyof T]: {
    key: K;
    label: string;
    sortable?: boolean;
    render?: (value: T[K], item: T) => React.ReactNode;
  };
}[keyof T];
```

Now TypeScript can associate each column's key with its corresponding value type.

For the table props:

```typescript
interface TableProps<T extends object> {
  data: T[];
  columns: Column<T>[];
  searchKeys: (keyof T)[];
  getRowId: (item: T) => string | number;
  initialPageSize?: number;
}
```

This also removes the need for `any` in your generic constraint.

# **4. Important production improvements**

### **A. Use stable row identifiers**

Current implementation:

```typescript
paginatedData.map((row, idx) => (
  <tr key={idx}>
```

Better:

```typescript
paginatedData.map((row) => (
  <tr key={getRowId(row)}>
```

Usage:

```typescript
<SearchableDataTable
  data={USERS_DATA}
  columns={columns}
  searchKeys={["name", "email", "role"]}
  getRowId={(user) => user.id}
/>
```

Why?

Suppose a user sorts the table or deletes a record. Index-based keys can cause React to associate existing DOM/component state with the wrong row.

Stable IDs avoid this problem.

### **B. Make sorting accessible**

A clickable `<th>` is not automatically keyboard-accessible.

Use a button inside the header:

```typescript
<th aria-sort={
  sortKey === col.key
    ? sortOrder === "asc"
      ? "ascending"
      : "descending"
    : "none"
}>
  <button
    type="button"
    onClick={() => handleSort(col.key, col.sortable)}
    disabled={!col.sortable}
  >
    {col.label}
  </button>
</th>
```

This improves keyboard navigation and screen-reader support.

### **C. Handle page-size validation**

Your component accepts `initialPageSize` from its parent.

Protect against invalid values:

```typescript
const [pageSize, setPageSize] = useState(() =>
  Math.max(1, initialPageSize)
);
```

Also ensure the page-size selector only accepts valid positive numbers.

### **D. Add debounced searching**

For a small dataset, immediate searching is perfectly fine.

For a table containing thousands of records, you may want to debounce search input.

Example custom hook:

```typescript
import { useEffect, useState } from "react";

function useDebouncedValue<T>(value: T, delay = 300) {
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

```typescript
const debouncedSearch = useDebouncedValue(searchTerm, 300);
```

Use `debouncedSearch` in the filtering logic.

Note: Debouncing reduces how frequently filtering executes; it does not make each filtering operation faster.

# **5. Performance considerations**

Consider these approaches depending on the dataset size.

| Dataset                   | Recommended approach                                          |
| ------------------------- | ------------------------------------------------------------- |
| 100–500 records           | Client-side filtering, sorting and pagination                 |
| 1,000–10,000 records      | Client-side processing with profiling and possible debouncing |
| Very large datasets       | Server-side filtering, sorting and pagination                 |
| Thousands of visible rows | Consider row virtualization                                   |
| Frequently changing data  | Consider caching and avoiding unnecessary recalculations      |

Also remember:

- `useMemo` caches calculated values; it does not automatically make calculations faster.
- Avoid mutating the original `data` array with `.sort()`. Your spread operation correctly avoids this.
- `React.memo` can help memoize expensive row components when their props remain stable.
- Virtualization reduces the number of DOM rows, but does not automatically reduce the cost of sorting or filtering the entire dataset.

# **6. Client-side vs server-side table**

This is a particularly common senior-level interview question.

**Client-side table**

Smaller datasets

- API returns the complete dataset.
- React handles search, filtering and sorting.
- Pagination uses JavaScript `slice()`.
- Simple implementation and fewer API calls.

**Server-side table**

Large datasets

- API returns only the requested page.
- Search and filters are sent as query parameters.
- Sorting is handled by the backend.
- Pagination is controlled by API metadata.

Example server-side API request:

```http
GET /api/users?page=2&limit=10&search=alice&status=Active&sortBy=name&order=asc
```

Example response:

```json
{
  "data": [
    {
      "id": 1,
      "name": "Alice Smith",
      "status": "Active"
    }
  ],
  "pagination": {
    "currentPage": 2,
    "pageSize": 10,
    "totalRecords": 45,
    "totalPages": 5
  }
}
```

In a server-side implementation, do not apply local pagination again to the returned page. That would paginate an already paginated dataset.

# **7. Senior React interview questions**

Try answering these without looking at the explanations.

**Interview practice**

8/8 answered

**Q1. Why should filtering happen before pagination?**

**EXPECTED ANSWER**

Because pagination must operate on the complete matching dataset. Otherwise, matching records on other pages can be missed.

**Q2. Why should we avoid using array indexes as React keys in a sortable table?**

**EXPECTED ANSWER**

Sorting and deletion change row positions. Index keys can cause React to reuse component state or DOM for the wrong record.

**Q3. What happens if we call sort() directly on the original data prop?**

**EXPECTED ANSWER**

Array.sort() mutates the original array. This violates immutability expectations and can lead to unexpected behavior. Copy the array first.

**Q4. When would you choose server-side pagination?**

**EXPECTED ANSWER**

When the complete dataset is too large or expensive to transfer and process in the browser. The backend performs filtering, sorting and pagination.

**Q5. Does useMemo prevent the table from re-rendering?**

**EXPECTED ANSWER**

No. It caches a calculation while its dependencies remain equal. The component can still re-render for state, props or Context changes.

**Q6. How would you support sorting dates and null values?**

**EXPECTED ANSWER**

Use a type-aware comparator or a custom comparator per column. Handle nulls explicitly and keep their ordering consistent in ascending and descending modes.

**Q7. How would you prevent unnecessary API calls while searching?**

**EXPECTED ANSWER**

Debounce the search input, cancel obsolete requests with AbortController, and consider caching repeated queries.

**Q8. How would you handle data changing while the user is on page five?**

**EXPECTED ANSWER**

Recalculate total pages and clamp the current page to the new valid range, or reset pagination when appropriate.

Reset practice

# **8. Final interview-ready explanation**

If the interviewer asks you to build a reusable searchable table, explain:

> I would create a generic, reusable React table using TypeScript. I would separate the column configuration from the table implementation so that the same component can display different datasets.
>
> I would maintain search text, filter selection, sorting configuration, current page and page size as state.
>
> I would derive the visible records through a predictable pipeline: search, filter, sort and pagination. I would use `useMemo` for expensive derived calculations, immutable data operations and stable row identifiers.
>
> For large datasets, I would move searching, filtering, sorting and pagination to the backend. I would also consider debouncing, request cancellation, caching, accessibility and virtualization depending on the requirements.

**One important senior-level takeaway:** A reusable table is not just about implementing four features. It is about designing a generic API, preserving data immutability, handling edge cases, maintaining accessibility and choosing the right client-side or server-side architecture.
