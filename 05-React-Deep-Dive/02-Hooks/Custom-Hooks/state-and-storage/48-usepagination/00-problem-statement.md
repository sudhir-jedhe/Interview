# Implementation

Here is the complete implementation of `usePagination` matching your exact API specification, including safe 1-based index clamping, offset calculation, and auto-resetting on page size adjustments.

---

### Implementation

```js
import { useState, useMemo, useCallback } from 'react';

export interface UsePaginationProps {
  /** Total item count. */
  total: number;
  /** Items per page (initial). Defaults to 10. */
  pageSize?: number;
  /** Starting page (1-based). Defaults to 1. */
  initialPage?: number;
}

export interface UsePaginationReturn {
  /** Current page, always between 1 and pageCount. */
  page: number;
  /** Items per page. */
  pageSize: number;
  /** Total item count. */
  total: number;
  /** At least 1, even when total is 0. */
  pageCount: number;
  /** (page - 1) * pageSize */
  offset: number;
  /** Whether there is a subsequent page available. */
  canNext: boolean;
  /** Whether there is a preceding page available. */
  canPrev: boolean;
  /** Manually set target page (clamped within [1, pageCount]). */
  setPage: (page: number | ((prev: number) => number)) => void;
  /** Updates page size and resets to page 1. */
  setPageSize: (size: number) => void;
  /** Advances to the next page. */
  next: () => void;
  /** Moves back to the previous page. */
  prev: () => void;
}

export const usePagination = ({
  total,
  pageSize: initialPageSize = 10,
  initialPage = 1,
}: UsePaginationProps): UsePaginationReturn => {
  const [pageSize, setPageSizeState] = useState<number>(() => Math.max(1, initialPageSize));
  const [rawPage, setRawPage] = useState<number>(() => Math.max(1, initialPage));

  // pageCount is at least 1 even when total is 0
  const pageCount = useMemo(() => {
    return Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
  }, [total, pageSize]);

  // Derived clamped page: always stays within [1, pageCount]
  // Clamps automatically when filters reduce total without needing an effect
  const page = useMemo(() => {
    return Math.min(Math.max(1, rawPage), pageCount);
  }, [rawPage, pageCount]);

  const offset = (page - 1) * pageSize;
  const canPrev = page > 1;
  const canNext = page < pageCount;

  const setPage = useCallback(
    (updater: number | ((prev: number) => number)) => {
      setRawPage((prevRaw) => {
        const nextVal = typeof updater === 'function' ? updater(page) : updater;
        return Math.min(Math.max(1, nextVal), pageCount);
      });
    },
    [page, pageCount]
  );

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(Math.max(1, size));
    setRawPage(1); // Per spec: changing page size returns to page 1
  }, []);

  const next = useCallback(() => {
    setPage((p) => Math.min(p + 1, pageCount));
  }, [setPage, pageCount]);

  const prev = useCallback(() => {
    setPage((p) => Math.max(p - 1, 1));
  }, [setPage]);

  return {
    page,
    pageSize,
    total,
    pageCount,
    offset,
    canNext,
    canPrev,
    setPage,
    setPageSize,
    next,
    prev,
  };
};

```

---

### Usage Example

```js
import React, { useState } from "react";
import { usePagination } from "./usePagination";

const ALL_ITEMS = Array.from({ length: 95 }, (_, i) => `Item #${i + 1}`);

export const PaginatedList = () => {
  const [query, setQuery] = useState("");

  // Example filtering: list can shrink dynamically
  const filteredItems = ALL_ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );

  const pager = usePagination({
    total: filteredItems.length,
    pageSize: 10,
    initialPage: 1,
  });

  const visibleItems = filteredItems.slice(
    pager.offset,
    pager.offset + pager.pageSize,
  );

  return (
    <div className="max-w-md mx-auto p-4 border rounded-xl shadow-xs space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Filter items..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border rounded px-3 py-1.5 text-sm flex-1"
        />
        <select
          value={pager.pageSize}
          onChange={(e) => pager.setPageSize(Number(e.target.value))}
          className="border rounded px-2 py-1.5 text-sm"
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
        </select>
      </div>

      <ul className="divide-y border rounded-md">
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => (
            <li key={item} className="p-2 text-sm text-gray-700">
              {item}
            </li>
          ))
        ) : (
          <li className="p-4 text-sm text-gray-400 text-center">
            No matching items
          </li>
        )}
      </ul>

      <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
        <span>
          Page {pager.page} of {pager.pageCount} · offset {pager.offset} (Total{" "}
          {pager.total})
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={pager.prev}
            disabled={!pager.canPrev}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={pager.next}
            disabled={!pager.canNext}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
```

---

### Key Architectural Behaviors

- **Render-Time Clamping Without `useEffect`:** If an active search query slashes `total` from 100 to 10 while the user is on page 8, computing `page` during the render phase snaps it immediately to page 1 ($10 / 10 = 1$), avoiding a 1-frame flash of an empty table.
- **`total = 0` Boundary Safety:** `Math.max(1, Math.ceil(...))` ensures `pageCount` is always at least `1`, keeping `page = 1`, `offset = 0`, and disabling `canNext`/`canPrev` gracefully.
- **Page Size Reset:** Calling `setPageSize()` resets the position directly to `1` as specified, preventing out-of-bounds offsets when transitioning to larger page sizes.

Show me how to add a page range generator with ellipses to usePagination for rendering numeric pagination buttons.

To generate numeric pagination buttons with ellipses (e.g., `[1, '...', 4, 5, 6, '...', 10]`), configure a `siblingCount` parameter. This determines how many adjacent page numbers to display on each side of the active page while anchoring the first (`1`) and last (`pageCount`) pages.

---

### 1. Updated `usePagination.ts`

```js
import { useState, useMemo, useCallback } from 'react';

export const ELLIPSIS = '...';
export type PageItem = number | typeof ELLIPSIS;

export interface UsePaginationProps {
  /** Total item count. */
  total: number;
  /** Items per page (initial). Defaults to 10. */
  pageSize?: number;
  /** Starting page (1-based). Defaults to 1. */
  initialPage?: number;
  /** Number of siblings shown on each side of the active page. Defaults to 1. */
  siblingCount?: number;
}

export interface UsePaginationReturn {
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
  offset: number;
  canNext: boolean;
  canPrev: boolean;
  /** Array of page numbers and ellipsis markers, e.g. [1, '...', 4, 5, 6, '...', 20] */
  range: PageItem[];
  setPage: (page: number | ((prev: number) => number)) => void;
  setPageSize: (size: number) => void;
  next: () => void;
  prev: () => void;
}

function rangeArray(start: number, end: number): number[] {
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => start + i);
}

export const usePagination = ({
  total,
  pageSize: initialPageSize = 10,
  initialPage = 1,
  siblingCount = 1,
}: UsePaginationProps): UsePaginationReturn => {
  const [pageSize, setPageSizeState] = useState<number>(() => Math.max(1, initialPageSize));
  const [rawPage, setRawPage] = useState<number>(() => Math.max(1, initialPage));

  const pageCount = useMemo(() => {
    return Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
  }, [total, pageSize]);

  // Derived clamped page: always stays within [1, pageCount]
  const page = useMemo(() => {
    return Math.min(Math.max(1, rawPage), pageCount);
  }, [rawPage, pageCount]);

  const offset = (page - 1) * pageSize;
  const canPrev = page > 1;
  const canNext = page < pageCount;

  // Generate the windowed page array with ellipsis markers
  const range = useMemo<PageItem[]>(() => {
    // Total numbers to display without ellipsis:
    // firstPage(1) + lastPage(1) + currentPage(1) + 2 * siblings + 2 * ellipsis markers
    const totalPivots = siblingCount * 2 + 5;

    // Case 1: If total pages are fewer than the slots required, show all numbers
    if (pageCount <= totalPivots) {
      return rangeArray(1, pageCount);
    }

    const leftSiblingIndex = Math.max(page - siblingCount, 1);
    const rightSiblingIndex = Math.min(page + siblingCount, pageCount);

    // Only show ellipsis if there's at least 1 number between border and siblings
    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < pageCount - 1;

    // Case 2: Only right dots needed (e.g. [1, 2, 3, 4, 5, '...', 20])
    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = rangeArray(1, leftItemCount);
      return [...leftRange, ELLIPSIS, pageCount];
    }

    // Case 3: Only left dots needed (e.g. [1, '...', 16, 17, 18, 19, 20])
    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = rangeArray(pageCount - rightItemCount + 1, pageCount);
      return [1, ELLIPSIS, ...rightRange];
    }

    // Case 4: Both left and right dots needed (e.g. [1, '...', 8, 9, 10, '...', 20])
    const middleRange = rangeArray(leftSiblingIndex, rightSiblingIndex);
    return [1, ELLIPSIS, ...middleRange, ELLIPSIS, pageCount];
  }, [pageCount, page, siblingCount]);

  const setPage = useCallback(
    (updater: number | ((prev: number) => number)) => {
      setRawPage((prevRaw) => {
        const nextVal = typeof updater === 'function' ? updater(page) : updater;
        return Math.min(Math.max(1, nextVal), pageCount);
      });
    },
    [page, pageCount]
  );

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(Math.max(1, size));
    setRawPage(1);
  }, []);

  const next = useCallback(() => {
    setPage((p) => Math.min(p + 1, pageCount));
  }, [setPage, pageCount]);

  const prev = useCallback(() => {
    setPage((p) => Math.max(p - 1, 1));
  }, [setPage]);

  return {
    page,
    pageSize,
    total,
    pageCount,
    offset,
    canNext,
    canPrev,
    range,
    setPage,
    setPageSize,
    next,
    prev,
  };
};

```

---

### 2. Rendering Numeric Buttons with Ellipses

Render `range` by checking whether each item is a number or the ellipsis string:

```js
import React from 'react';
import { usePagination, ELLIPSIS } from './usePagination';

interface PaginationBarProps {
  total: number;
  pageSize?: number;
}

export const PaginationBar = ({ total, pageSize = 10 }: PaginationBarProps) => {
  const pager = usePagination({
    total,
    pageSize,
    siblingCount: 1,
  });

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1 text-sm">
      {/* Previous Button */}
      <button
        type="button"
        onClick={pager.prev}
        disabled={!pager.canPrev}
        className="rounded border border-gray-300 px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      {/* Number Buttons & Ellipses */}
      <div className="flex items-center gap-1">
        {pager.range.map((item, index) => {
          if (item === ELLIPSIS) {
            return (
              <span
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="px-2 text-gray-400 select-none"
              >
                &hellip;
              </span>
            );
          }

          const isCurrent = item === pager.page;

          return (
            <button
              key={item}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => pager.setPage(item)}
              className={`min-w-9 rounded px-3 py-1.5 font-medium transition ${
                isCurrent
                  ? 'bg-indigo-600 text-white'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={pager.next}
        disabled={!pager.canNext}
        className="rounded border border-gray-300 px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
};

```

---

### Edge Cases Handled

- **Fixed Slot Calculation:** The threshold `siblingCount * 2 + 5` prevents UI layout shifting—the button list maintains a consistent width rather than expanding and contracting as you click across pages.
- **No Redundant Dots:** When `page` is near the boundaries (e.g., page 2 of 10), it displays `[1, 2, 3, 4, 5, '...', 10]` rather than awkward patterns like `[1, 2, '...', 4, ...]`.
- **Zero or Single-Page Sets:** If `total = 0`, `pageCount` defaults safely to `1`, and `range` returns `[1]` with `canNext` and `canPrev` disabled.

Show me how to adapt usePagination to synchronize page and pageSize with URL search parameters using React Router or window.location.

Synchronizing pagination with URL search parameters (e.g., `?page=2&pageSize=20`) allows users to bookmark paginated views, share links with colleagues, and use browser forward/back buttons naturally.

To do this cleanly without infinite re-renders or layout jumps:

1. **Source of Truth:** The URL serves as the primary state.
2. **Safe Clamping:** Parse `page` and `pageSize` from URL parameters, validate that they are numbers $\ge 1$, and clamp `page` to `pageCount`.
3. **URL Cleanliness:** Remove default values (e.g. `page=1` or default `pageSize`) from search parameters so URLs stay clean (`/items` instead of `/items?page=1&pageSize=10`).
4. **History Management:** Use `replace` mode for pagination updates so users don't have to hit the back button 20 times to leave the page.

---
