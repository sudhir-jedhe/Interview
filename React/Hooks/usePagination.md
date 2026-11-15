Here is the complete implementation of `usePagination` matching your exact API specification, including safe 1-based index clamping, offset calculation, and auto-resetting on page size adjustments.

---

### Implementation

```tsx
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

```tsx
import React, { useState } from 'react';
import { usePagination } from './usePagination';

const ALL_ITEMS = Array.from({ length: 95 }, (_, i) => `Item #${i + 1}`);

export const PaginatedList = () => {
  const [query, setQuery] = useState('');

  // Example filtering: list can shrink dynamically
  const filteredItems = ALL_ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  const pager = usePagination({
    total: filteredItems.length,
    pageSize: 10,
    initialPage: 1,
  });

  const visibleItems = filteredItems.slice(
    pager.offset,
    pager.offset + pager.pageSize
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
          <li className="p-4 text-sm text-gray-400 text-center">No matching items</li>
        )}
      </ul>

      <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
        <span>
          Page {pager.page} of {pager.pageCount} · offset {pager.offset} (Total {pager.total})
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

* **Render-Time Clamping Without `useEffect`:** If an active search query slashes `total` from 100 to 10 while the user is on page 8, computing `page` during the render phase snaps it immediately to page 1 ($10 / 10 = 1$), avoiding a 1-frame flash of an empty table.
* **`total = 0` Boundary Safety:** `Math.max(1, Math.ceil(...))` ensures `pageCount` is always at least `1`, keeping `page = 1`, `offset = 0`, and disabling `canNext`/`canPrev` gracefully.
* **Page Size Reset:** Calling `setPageSize()` resets the position directly to `1` as specified, preventing out-of-bounds offsets when transitioning to larger page sizes.

Show me how to add a page range generator with ellipses to usePagination for rendering numeric pagination buttons.

To generate numeric pagination buttons with ellipses (e.g., `[1, '...', 4, 5, 6, '...', 10]`), configure a `siblingCount` parameter. This determines how many adjacent page numbers to display on each side of the active page while anchoring the first (`1`) and last (`pageCount`) pages.

---

### 1. Updated `usePagination.ts`

```tsx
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

```tsx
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

* **Fixed Slot Calculation:** The threshold `siblingCount * 2 + 5` prevents UI layout shifting—the button list maintains a consistent width rather than expanding and contracting as you click across pages.
* **No Redundant Dots:** When `page` is near the boundaries (e.g., page 2 of 10), it displays `[1, 2, 3, 4, 5, '...', 10]` rather than awkward patterns like `[1, 2, '...', 4, ...]`.
* **Zero or Single-Page Sets:** If `total = 0`, `pageCount` defaults safely to `1`, and `range` returns `[1]` with `canNext` and `canPrev` disabled.

Show me how to adapt usePagination to synchronize page and pageSize with URL search parameters using React Router or window.location.

Synchronizing pagination with URL search parameters (e.g., `?page=2&pageSize=20`) allows users to bookmark paginated views, share links with colleagues, and use browser forward/back buttons naturally.

To do this cleanly without infinite re-renders or layout jumps:

1. **Source of Truth:** The URL serves as the primary state.
2. **Safe Clamping:** Parse `page` and `pageSize` from URL parameters, validate that they are numbers $\ge 1$, and clamp `page` to `pageCount`.
3. **URL Cleanliness:** Remove default values (e.g. `page=1` or default `pageSize`) from search parameters so URLs stay clean (`/items` instead of `/items?page=1&pageSize=10`).
4. **History Management:** Use `replace` mode for pagination updates so users don't have to hit the back button 20 times to leave the page.

---

### Option 1: Using React Router (`useSearchParams`)

This implementation integrates with React Router (v6/v7).

```tsx
// useUrlPagination.ts
import { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export const ELLIPSIS = '...';
export type PageItem = number | typeof ELLIPSIS;

export interface UseUrlPaginationProps {
  /** Total count of items */
  total: number;
  /** Default items per page when not present in URL. Defaults to 10. */
  defaultPageSize?: number;
  /** Query param name for page. Defaults to 'page'. */
  pageParam?: string;
  /** Query param name for page size. Defaults to 'pageSize'. */
  pageSizeParam?: string;
  /** Sibling count for page range generation. Defaults to 1. */
  siblingCount?: number;
}

export interface UseUrlPaginationReturn {
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
  offset: number;
  canNext: boolean;
  canPrev: boolean;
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

export const useUrlPagination = ({
  total,
  defaultPageSize = 10,
  pageParam = 'page',
  pageSizeParam = 'pageSize',
  siblingCount = 1,
}: UseUrlPaginationProps): UseUrlPaginationReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Read & parse URL parameters
  const rawPageParam = searchParams.get(pageParam);
  const rawSizeParam = searchParams.get(pageSizeParam);

  const parsedPageSize = rawSizeParam ? parseInt(rawSizeParam, 10) : defaultPageSize;
  const pageSize = Number.isFinite(parsedPageSize) && parsedPageSize > 0 ? parsedPageSize : defaultPageSize;

  // 2. Compute total pages
  const pageCount = useMemo(() => {
    return Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
  }, [total, pageSize]);

  // 3. Derive valid clamped page
  const parsedPage = rawPageParam ? parseInt(rawPageParam, 10) : 1;
  const validParsedPage = Number.isFinite(parsedPage) ? parsedPage : 1;
  const page = Math.min(Math.max(1, validParsedPage), pageCount);

  const offset = (page - 1) * pageSize;
  const canPrev = page > 1;
  const canNext = page < pageCount;

  // 4. Helper to commit updates to URL params
  const updateUrlParams = useCallback(
    (nextPage: number, nextSize: number) => {
      setSearchParams(
        (prevParams) => {
          const params = new URLSearchParams(prevParams);

          // Page update: Omit ?page=1 to keep URL clean
          if (nextPage <= 1) {
            params.delete(pageParam);
          } else {
            params.set(pageParam, String(nextPage));
          }

          // PageSize update: Omit if equal to default
          if (nextSize === defaultPageSize) {
            params.delete(pageSizeParam);
          } else {
            params.set(pageSizeParam, String(nextSize));
          }

          return params;
        },
        { replace: true } // Avoid cluttering browser history with pagination steps
      );
    },
    [setSearchParams, pageParam, pageSizeParam, defaultPageSize]
  );

  const setPage = useCallback(
    (updater: number | ((prev: number) => number)) => {
      const targetPage = typeof updater === 'function' ? updater(page) : updater;
      const clamped = Math.min(Math.max(1, targetPage), pageCount);
      updateUrlParams(clamped, pageSize);
    },
    [page, pageCount, pageSize, updateUrlParams]
  );

  const setPageSize = useCallback(
    (size: number) => {
      const validSize = Math.max(1, size);
      // Reset to page 1 on page size alteration
      updateUrlParams(1, validSize);
    },
    [updateUrlParams]
  );

  const next = useCallback(() => {
    if (canNext) {
      setPage((p) => p + 1);
    }
  }, [canNext, setPage]);

  const prev = useCallback(() => {
    if (canPrev) {
      setPage((p) => p - 1);
    }
  }, [canPrev, setPage]);

  // 5. Generate numeric page array with ellipsis markers
  const range = useMemo<PageItem[]>(() => {
    const totalPivots = siblingCount * 2 + 5;

    if (pageCount <= totalPivots) {
      return rangeArray(1, pageCount);
    }

    const leftSiblingIndex = Math.max(page - siblingCount, 1);
    const rightSiblingIndex = Math.min(page + siblingCount, pageCount);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < pageCount - 1;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = rangeArray(1, leftItemCount);
      return [...leftRange, ELLIPSIS, pageCount];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = rangeArray(pageCount - rightItemCount + 1, pageCount);
      return [1, ELLIPSIS, ...rightRange];
    }

    const middleRange = rangeArray(leftSiblingIndex, rightSiblingIndex);
    return [1, ELLIPSIS, ...middleRange, ELLIPSIS, pageCount];
  }, [pageCount, page, siblingCount]);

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

### Option 2: Framework-Agnostic (`window.location` & `history.replaceState`)

If you are not using React Router (or are in standard React/Vite without routing libraries), use `window.history.replaceState` coupled with the `popstate` event:

```tsx
// useNativeUrlPagination.ts
import { useState, useEffect, useMemo, useCallback } from 'react';

export const useNativeUrlPagination = ({
  total,
  defaultPageSize = 10,
  pageParam = 'page',
  pageSizeParam = 'pageSize',
}: {
  total: number;
  defaultPageSize?: number;
  pageParam?: string;
  pageSizeParam?: string;
}) => {
  // Read current URL
  const getUrlState = () => {
    if (typeof window === 'undefined') return { page: 1, pageSize: defaultPageSize };
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get(pageParam) || '1', 10);
    const s = parseInt(params.get(pageSizeParam) || String(defaultPageSize), 10);
    return {
      page: Number.isFinite(p) && p > 0 ? p : 1,
      pageSize: Number.isFinite(s) && s > 0 ? s : defaultPageSize,
    };
  };

  const [{ page: urlPage, pageSize }, setParams] = useState(getUrlState);

  // Sync state if user clicks browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => setParams(getUrlState());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pageCount = Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
  const page = Math.min(Math.max(1, urlPage), pageCount);
  const offset = (page - 1) * pageSize;

  const updateUrl = useCallback(
    (nextPage: number, nextSize: number) => {
      const url = new URL(window.location.href);
      if (nextPage <= 1) url.searchParams.delete(pageParam);
      else url.searchParams.set(pageParam, String(nextPage));

      if (nextSize === defaultPageSize) url.searchParams.delete(pageSizeParam);
      else url.searchParams.set(pageSizeParam, String(nextSize));

      window.history.replaceState(null, '', url.toString());
      setParams({ page: nextPage, pageSize: nextSize });
    },
    [pageParam, pageSizeParam, defaultPageSize]
  );

  const setPage = useCallback(
    (updater: number | ((prev: number) => number)) => {
      const target = typeof updater === 'function' ? updater(page) : updater;
      updateUrl(Math.min(Math.max(1, target), pageCount), pageSize);
    },
    [page, pageCount, pageSize, updateUrl]
  );

  const setPageSize = useCallback(
    (size: number) => updateUrl(1, Math.max(1, size)),
    [updateUrl]
  );

  return {
    page,
    pageSize,
    total,
    pageCount,
    offset,
    canNext: page < pageCount,
    canPrev: page > 1,
    setPage,
    setPageSize,
    next: () => page < pageCount && setPage(page + 1),
    prev: () => page > 1 && setPage(page - 1),
  };
};

```

---

### Component Usage

```tsx
import React from 'react';
import { useUrlPagination, ELLIPSIS } from './useUrlPagination';

interface TableViewProps {
  totalCount: number;
}

export const TableView = ({ totalCount }: TableViewProps) => {
  const {
    page,
    pageSize,
    pageCount,
    offset,
    range,
    canNext,
    canPrev,
    setPage,
    setPageSize,
    next,
    prev,
  } = useUrlPagination({
    total: totalCount,
    defaultPageSize: 10,
  });

  return (
    <div className="space-y-4">
      {/* Controls: Page Size */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-500">
          Showing offset {offset} to {Math.min(offset + pageSize, totalCount)} of {totalCount} items
        </span>

        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="rounded border border-gray-300 px-2 py-1 text-sm bg-white"
        >
          <option value={10}>10 per page</option>
          <option value={25}>25 per page</option>
          <option value={50}>50 per page</option>
        </select>
      </div>

      {/* Pagination Bar */}
      <nav aria-label="Pagination" className="flex items-center justify-between border-t pt-4">
        <button
          type="button"
          onClick={prev}
          disabled={!canPrev}
          className="rounded border px-3 py-1.5 text-sm font-medium disabled:opacity-40"
        >
          Previous
        </button>

        <div className="flex items-center gap-1">
          {range.map((item, idx) => {
            if (item === ELLIPSIS) {
              return (
                <span key={`dots-${idx}`} className="px-2 text-gray-400">
                  &hellip;
                </span>
              );
            }

            const isCurrent = item === page;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setPage(item)}
                className={`min-w-8 rounded px-2.5 py-1 text-sm font-medium ${
                  isCurrent
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 border'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={!canNext}
          className="rounded border px-3 py-1.5 text-sm font-medium disabled:opacity-40"
        >
          Next
        </button>
      </nav>
    </div>
  );
};

```

---

### Notable Edge Case Protections

* **Filter/Search Shrinking:** If a filter reduces total matches from 200 to 5 while the URL still reads `?page=8`, `page` clamps to `1` during render, preventing a blank page. The next user click will re-sync the URL.
* **History Stack Politeness:** Passing `{ replace: true }` ensures moving between pages updates the URL without forcing the user to press the browser's back button dozens of times to return to the previous site.
* **Preserving Other Query Params:** Reading from and updating existing `searchParams` ensures filters, search terms (`?q=react&sort=desc`), or view modes already on the page are maintained.

Show me how to build a complete reusable PaginatedTable component that combines this pagination hook with sortable column headers.

Here is a complete, production-ready, and type-safe `PaginatedTable` component. It integrates the `usePagination` hook (including range generation with ellipses) with column-level sorting, directional indicator icons, custom cell renderers, and responsive table controls.

---

### 1. Table Types & Column Definition (`tableTypes.ts`)

```tsx
import React from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<T> {
  key: keyof T;
  direction: SortDirection;
}

export interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  /** Custom sort comparison logic for complex data structures */
  comparator?: (a: T, b: T) => number;
  /** Custom cell formatting or custom element rendering */
  render?: (value: T[keyof T], item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

```

---

### 2. The `PaginatedTable` Component

```tsx
import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { usePagination, ELLIPSIS } from './usePagination';
import { ColumnDef, SortState } from './tableTypes';

export interface PaginatedTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T>[];
  initialPageSize?: number;
  pageSizeOptions?: number[];
  initialSort?: SortState<T>;
  rowKey: keyof T | ((item: T) => string | number);
  emptyMessage?: string;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50],
  initialSort,
  rowKey,
  emptyMessage = 'No matching records found.',
}: PaginatedTableProps<T>) {
  const [sort, setSort] = useState<SortState<T> | undefined>(initialSort);

  // 1. Sort data
  const sortedData = useMemo(() => {
    if (!sort) return data;

    const column = columns.find((col) => col.key === sort.key);
    const sorted = [...data];

    sorted.sort((a, b) => {
      // Use custom comparator if provided
      if (column?.comparator) {
        const res = column.comparator(a, b);
        return sort.direction === 'asc' ? res : -res;
      }

      // Default primitive comparison
      const valA = a[sort.key];
      const valB = b[sort.key];

      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      let comparison = 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      } else {
        comparison = String(valA).localeCompare(String(valB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [data, sort, columns]);

  // 2. Pagination calculation
  const pager = usePagination({
    total: sortedData.length,
    pageSize: initialPageSize,
    siblingCount: 1,
  });

  // 3. Slice sorted items for the current page
  const pageRows = useMemo(() => {
    return sortedData.slice(pager.offset, pager.offset + pager.pageSize);
  }, [sortedData, pager.offset, pager.pageSize]);

  // Handle column header clicks
  const handleSort = (column: ColumnDef<T>) => {
    if (!column.sortable) return;

    setSort((prev) => {
      if (prev?.key === column.key) {
        if (prev.direction === 'asc') {
          return { key: column.key, direction: 'desc' };
        }
        // Reset sort on 3rd click
        return undefined;
      }
      return { key: column.key, direction: 'asc' };
    });
  };

  const getRowKey = (item: T, index: number): string | number => {
    if (typeof rowKey === 'function') return rowKey(item);
    return item[rowKey] ?? index;
  };

  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
      {/* Table Controls (Size & Info) */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
        <div>
          Showing{' '}
          <span className="font-semibold text-gray-900">
            {pager.total > 0 ? pager.offset + 1 : 0}
          </span>{' '}
          to{' '}
          <span className="font-semibold text-gray-900">
            {Math.min(pager.offset + pager.pageSize, pager.total)}
          </span>{' '}
          of <span className="font-semibold text-gray-900">{pager.total}</span> entries
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="pageSizeSelect" className="text-xs font-medium text-gray-500">
            Rows per page:
          </label>
          <select
            id="pageSizeSelect"
            value={pager.pageSize}
            onChange={(e) => pager.setPageSize(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 font-medium text-gray-700">
            <tr>
              {columns.map((col) => {
                const isSorted = sort?.key === col.key;
                const alignClass =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                    ? 'text-center'
                    : 'text-left';

                return (
                  <th
                    key={String(col.key)}
                    style={{ width: col.width }}
                    onClick={() => handleSort(col)}
                    className={`px-4 py-3 select-none ${alignClass} ${
                      col.sortable
                        ? 'cursor-pointer hover:bg-gray-100 transition-colors'
                        : ''
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        col.align === 'right' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{col.header}</span>
                      {col.sortable && (
                        <span className="text-gray-400">
                          {isSorted ? (
                            sort.direction === 'asc' ? (
                              <ChevronUp className="h-4 w-4 text-indigo-600" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-indigo-600" />
                            )
                          ) : (
                            <ChevronsUpDown className="h-3.5 w-3.5" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {pageRows.length > 0 ? (
              pageRows.map((row, idx) => (
                <tr key={getRowKey(row, idx)} className="hover:bg-gray-50/80 transition-colors">
                  {columns.map((col) => {
                    const value = row[col.key];
                    const alignClass =
                      col.align === 'right'
                        ? 'text-right'
                        : col.align === 'center'
                        ? 'text-center'
                        : 'text-left';

                    return (
                      <td
                        key={String(col.key)}
                        className={`px-4 py-3 text-gray-700 ${alignClass}`}
                      >
                        {col.render ? col.render(value, row) : String(value ?? '—')}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-sm text-gray-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <nav
        aria-label="Table pagination"
        className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2"
      >
        <div className="text-xs text-gray-500">
          Page <span className="font-medium text-gray-800">{pager.page}</span> of{' '}
          <span className="font-medium text-gray-800">{pager.pageCount}</span>
        </div>

        <div className="flex items-center gap-1">
          {/* Previous Button */}
          <button
            type="button"
            onClick={pager.prev}
            disabled={!pager.canPrev}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          {/* Page Numbers & Ellipses */}
          <div className="flex items-center gap-1">
            {pager.range.map((item, index) => {
              if (item === ELLIPSIS) {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="px-2 text-xs text-gray-400 select-none"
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
                  className={`min-w-8 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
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
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </nav>
    </div>
  );
}

```

---

### 3. Usage Example

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface Employee {
  id: string;
  name: string;
  department: string;
  salary: number;
  status: 'active' | 'on_leave' | 'terminated';
  joinedDate: string;
}

const EMPLOYEES: Employee[] = [
  { id: '101', name: 'Aarav Sharma', department: 'Engineering', salary: 145000, status: 'active', joinedDate: '2022-03-15' },
  { id: '102', name: 'Priya Patel', department: 'Product', salary: 130000, status: 'active', joinedDate: '2021-08-20' },
  { id: '103', name: 'Rohan Deshmukh', department: 'Design', salary: 110000, status: 'on_leave', joinedDate: '2023-01-10' },
  { id: '104', name: 'Sneha Kulkarni', department: 'Engineering', salary: 160000, status: 'active', joinedDate: '2020-11-01' },
  { id: '105', name: 'Vikram Joshi', department: 'Marketing', salary: 95000, status: 'terminated', joinedDate: '2024-02-18' },
  { id: '106', name: 'Ananya Iyer', department: 'Engineering', salary: 150000, status: 'active', joinedDate: '2022-07-22' },
  { id: '107', name: 'Kunal Verma', department: 'Sales', salary: 105000, status: 'active', joinedDate: '2023-09-05' },
];

export const EmployeeDirectory = () => {
  const columns: ColumnDef<Employee>[] = [
    {
      key: 'name',
      header: 'Employee Name',
      sortable: true,
      render: (val, item) => (
        <div>
          <div className="font-medium text-gray-900">{val}</div>
          <div className="text-xs text-gray-400">ID: {item.id}</div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      sortable: true,
    },
    {
      key: 'salary',
      header: 'Salary',
      sortable: true,
      align: 'right',
      render: (val) =>
        new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0,
        }).format(Number(val)),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      align: 'center',
      render: (val) => {
        const styles = {
          active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          on_leave: 'bg-amber-50 text-amber-700 border-amber-200',
          terminated: 'bg-red-50 text-red-700 border-red-200',
        }[val as string] || 'bg-gray-50 text-gray-700';

        return (
          <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${styles}`}>
            {String(val).replace('_', ' ')}
          </span>
        );
      },
    },
    {
      key: 'joinedDate',
      header: 'Joined Date',
      sortable: true,
      comparator: (a, b) => new Date(a.joinedDate).getTime() - new Date(b.joinedDate).getTime(),
    },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-xl font-bold text-gray-900 mb-4">Team Directory</h1>
      <PaginatedTable<Employee>
        data={EMPLOYEES}
        columns={columns}
        rowKey="id"
        initialPageSize={5}
        pageSizeOptions={[5, 10, 20]}
        initialSort={{ key: 'name', direction: 'asc' }}
      />
    </div>
  );
};

```

---

### Key Architectural Behaviors

* **Three-State Sort Toggle:** Clicking a header cycles from **Ascending ($\uparrow$)** $\to$ **Descending ($\downarrow$)** $\to$ **Unsorted**, cleanly restoring the original natural order of the data array.
* **Natural String & Number Sorting:** Uses `localeCompare` with `{ numeric: true }` so alphanumeric IDs like `"Item 2"` precede `"Item 10"` correctly, while numbers sort mathematically.
* **Responsive Column Alignment:** Setting `align: 'right'` adjusts both cell text and header icons (`flex-row-reverse`), keeping monetary/numeric columns aligned with standard tabular layouts.
* **Clamping Synchronization:** If a filter is applied to the incoming `data` prop, `usePagination` recalculates `pageCount` and clamps `offset` during render, preventing empty table slices.

Show me how to add multi-select row checkboxes with select-all and shift-click range selection to PaginatedTable.

To support multi-row selection with Shift-click range selection and a "Select All" checkbox, manage selection as a `Set<string | number>` of row keys and track the `lastSelectedKey` index on the current visible page slice.

Key behaviors to handle:

1. **Three-State Header Checkbox:** Renders checked when all rows on the current page are selected, unchecked when none are, and indeterminate (`indeterminate = true`) when only some rows on the current page are selected.
2. **Shift-Click Range Selection:** When Shift is held while clicking a checkbox, determine the range between the last clicked row and the newly clicked row on `pageRows` and apply the selection state across that entire span.
3. **Controlled or Uncontrolled Selection State:** Expose selected keys and callbacks so parent components can perform bulk actions (e.g., bulk delete, batch export).

---

### 1. Updated `tableTypes.ts`

```tsx
import React from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<T> {
  key: keyof T;
  direction: SortDirection;
}

export interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  comparator?: (a: T, b: T) => number;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

```

---

### 2. The `IndeterminateCheckbox` Helper

Native HTML checkboxes require the `indeterminate` DOM property to be set via JavaScript rather than an HTML attribute:

```tsx
// IndeterminateCheckbox.tsx
import React, { useEffect, useRef } from 'react';

interface IndeterminateCheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  indeterminate?: boolean;
}

export const IndeterminateCheckbox = ({
  indeterminate = false,
  className = '',
  ...rest
}: IndeterminateCheckboxProps) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      type="checkbox"
      ref={ref}
      className={`h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer ${className}`}
      {...rest}
    />
  );
};

```

---

### 3. The `PaginatedTable` Component with Selection

```tsx
// PaginatedTable.tsx
import React, { useState, useMemo, useRef, useCallback } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { usePagination, ELLIPSIS } from './usePagination';
import { ColumnDef, SortState } from './tableTypes';
import { IndeterminateCheckbox } from './IndeterminateCheckbox';

export interface PaginatedTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T>[];
  rowKey: keyof T | ((item: T) => string | number);
  initialPageSize?: number;
  pageSizeOptions?: number[];
  initialSort?: SortState<T>;
  emptyMessage?: string;
  /** Enables multi-row checkbox selection */
  selectable?: boolean;
  /** Controlled selected row keys (optional) */
  selectedKeys?: Set<string | number>;
  /** Callback fired whenever row selection changes */
  onSelectionChange?: (selectedKeys: Set<string | number>, selectedRows: T[]) => void;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50],
  initialSort,
  emptyMessage = 'No matching records found.',
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  onSelectionChange,
}: PaginatedTableProps<T>) {
  const [sort, setSort] = useState<SortState<T> | undefined>(initialSort);

  // Uncontrolled selection fallback
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<Set<string | number>>(
    new Set()
  );
  const selectedKeys = controlledSelectedKeys ?? internalSelectedKeys;

  // Track the last clicked row key to calculate Shift-click bounds
  const lastClickedKeyRef = useRef<string | number | null>(null);

  const getRowKey = useCallback(
    (item: T, index?: number): string | number => {
      if (typeof rowKey === 'function') return rowKey(item);
      return item[rowKey] ?? (index as number);
    },
    [rowKey]
  );

  // 1. Sort records
  const sortedData = useMemo(() => {
    if (!sort) return data;

    const column = columns.find((col) => col.key === sort.key);
    const sorted = [...data];

    sorted.sort((a, b) => {
      if (column?.comparator) {
        const res = column.comparator(a, b);
        return sort.direction === 'asc' ? res : -res;
      }

      const valA = a[sort.key];
      const valB = b[sort.key];

      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      let comparison = 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      } else {
        comparison = String(valA).localeCompare(String(valB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [data, sort, columns]);

  // 2. Pagination
  const pager = usePagination({
    total: sortedData.length,
    pageSize: initialPageSize,
    siblingCount: 1,
  });

  // Current page row slice
  const pageRows = useMemo(() => {
    return sortedData.slice(pager.offset, pager.offset + pager.pageSize);
  }, [sortedData, pager.offset, pager.pageSize]);

  // Keys visible on the active page
  const pageKeys = useMemo(() => {
    return pageRows.map((row, idx) => getRowKey(row, idx));
  }, [pageRows, getRowKey]);

  // Determine state of the "Select All on Page" checkbox
  const { allOnPageSelected, someOnPageSelected } = useMemo(() => {
    if (pageKeys.length === 0) {
      return { allOnPageSelected: false, someOnPageSelected: false };
    }
    const selectedCount = pageKeys.filter((k) => selectedKeys.has(k)).length;
    return {
      allOnPageSelected: selectedCount === pageKeys.length,
      someOnPageSelected: selectedCount > 0 && selectedCount < pageKeys.length,
    };
  }, [pageKeys, selectedKeys]);

  const updateSelection = (newSet: Set<string | number>) => {
    if (!controlledSelectedKeys) {
      setInternalSelectedKeys(newSet);
    }
    if (onSelectionChange) {
      const selectedRows = sortedData.filter((item, idx) => newSet.has(getRowKey(item, idx)));
      onSelectionChange(newSet, selectedRows);
    }
  };

  // 3. Selection Handlers
  const handleSelectAllOnPage = () => {
    const nextSet = new Set(selectedKeys);
    if (allOnPageSelected) {
      // Uncheck all rows on the active page
      pageKeys.forEach((key) => nextSet.delete(key));
    } else {
      // Check all rows on the active page
      pageKeys.forEach((key) => nextSet.add(key));
    }
    lastClickedKeyRef.current = null;
    updateSelection(nextSet);
  };

  const handleRowCheckboxClick = (
    key: string | number,
    rowIndexOnPage: number,
    event: React.MouseEvent<HTMLInputElement>
  ) => {
    const nextSet = new Set(selectedKeys);
    const isCurrentlyChecked = selectedKeys.has(key);
    const targetState = !isCurrentlyChecked;

    // Shift-click range selection
    if (event.shiftKey && lastClickedKeyRef.current !== null) {
      const lastIndex = pageKeys.indexOf(lastClickedKeyRef.current);

      if (lastIndex !== -1) {
        const start = Math.min(lastIndex, rowIndexOnPage);
        const end = Math.max(lastIndex, rowIndexOnPage);

        for (let i = start; i <= end; i++) {
          const k = pageKeys[i];
          if (targetState) {
            nextSet.add(k);
          } else {
            nextSet.delete(k);
          }
        }

        lastClickedKeyRef.current = key;
        updateSelection(nextSet);
        return;
      }
    }

    // Standard single checkbox click
    if (targetState) {
      nextSet.add(key);
    } else {
      nextSet.delete(key);
    }

    lastClickedKeyRef.current = key;
    updateSelection(nextSet);
  };

  const handleSort = (column: ColumnDef<T>) => {
    if (!column.sortable) return;

    setSort((prev) => {
      if (prev?.key === column.key) {
        if (prev.direction === 'asc') {
          return { key: column.key, direction: 'desc' };
        }
        return undefined;
      }
      return { key: column.key, direction: 'asc' };
    });
  };

  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
      {/* Header Info & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <div>
            Showing{' '}
            <span className="font-semibold text-gray-900">
              {pager.total > 0 ? pager.offset + 1 : 0}
            </span>{' '}
            to{' '}
            <span className="font-semibold text-gray-900">
              {Math.min(pager.offset + pager.pageSize, pager.total)}
            </span>{' '}
            of <span className="font-semibold text-gray-900">{pager.total}</span> entries
          </div>

          {selectable && selectedKeys.size > 0 && (
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
              {selectedKeys.size} selected
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="pageSizeSelect" className="text-xs font-medium text-gray-500">
            Rows per page:
          </label>
          <select
            id="pageSizeSelect"
            value={pager.pageSize}
            onChange={(e) => pager.setPageSize(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 font-medium text-gray-700">
            <tr>
              {/* Select All Checkbox Column */}
              {selectable && (
                <th className="w-12 px-4 py-3 text-center select-none">
                  <IndeterminateCheckbox
                    aria-label="Select all rows on this page"
                    checked={allOnPageSelected}
                    indeterminate={someOnPageSelected}
                    onChange={handleSelectAllOnPage}
                  />
                </th>
              )}

              {columns.map((col) => {
                const isSorted = sort?.key === col.key;
                const alignClass =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                    ? 'text-center'
                    : 'text-left';

                return (
                  <th
                    key={String(col.key)}
                    style={{ width: col.width }}
                    onClick={() => handleSort(col)}
                    className={`px-4 py-3 select-none ${alignClass} ${
                      col.sortable ? 'cursor-pointer hover:bg-gray-100 transition-colors' : ''
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        col.align === 'right' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{col.header}</span>
                      {col.sortable && (
                        <span className="text-gray-400">
                          {isSorted ? (
                            sort.direction === 'asc' ? (
                              <ChevronUp className="h-4 w-4 text-indigo-600" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-indigo-600" />
                            )
                          ) : (
                            <ChevronsUpDown className="h-3.5 w-3.5" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {pageRows.length > 0 ? (
              pageRows.map((row, idx) => {
                const key = getRowKey(row, idx);
                const isSelected = selectedKeys.has(key);

                return (
                  <tr
                    key={key}
                    className={`transition-colors ${
                      isSelected ? 'bg-indigo-50/60' : 'hover:bg-gray-50/80'
                    }`}
                  >
                    {/* Row Select Checkbox */}
                    {selectable && (
                      <td className="w-12 px-4 py-3 text-center">
                        <IndeterminateCheckbox
                          aria-label={`Select row ${key}`}
                          checked={isSelected}
                          onClick={(e) => handleRowCheckboxClick(key, idx, e)}
                          onChange={() => {}} // Controlled by onClick for Shift-key event detection
                        />
                      </td>
                    )}

                    {columns.map((col) => {
                      const value = row[col.key];
                      const alignClass =
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left';

                      return (
                        <td
                          key={String(col.key)}
                          className={`px-4 py-3 text-gray-700 ${alignClass}`}
                        >
                          {col.render ? col.render(value, row) : String(value ?? '—')}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-8 text-center text-sm text-gray-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <nav
        aria-label="Table pagination"
        className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2"
      >
        <div className="text-xs text-gray-500">
          Page <span className="font-medium text-gray-800">{pager.page}</span> of{' '}
          <span className="font-medium text-gray-800">{pager.pageCount}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={pager.prev}
            disabled={!pager.canPrev}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <div className="flex items-center gap-1">
            {pager.range.map((item, index) => {
              if (item === ELLIPSIS) {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="px-2 text-xs text-gray-400 select-none"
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
                  className={`min-w-8 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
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

          <button
            type="button"
            onClick={pager.next}
            disabled={!pager.canNext}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </nav>
    </div>
  );
}

```

---

### 4. Usage Example with Bulk Actions

```tsx
import React, { useState } from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';
import { Trash2, Mail } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  ordersCount: number;
  totalSpend: number;
}

const CUSTOMERS: Customer[] = Array.from({ length: 45 }, (_, i) => ({
  id: `cust-${i + 1}`,
  name: `Customer ${i + 1}`,
  email: `customer${i + 1}@example.com`,
  ordersCount: Math.floor(Math.random() * 20) + 1,
  totalSpend: Math.floor(Math.random() * 5000) + 100,
}));

export const CustomerManagement = () => {
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());
  const [selectedRows, setSelectedRows] = useState<Customer[]>([]);

  const columns: ColumnDef<Customer>[] = [
    { key: 'name', header: 'Customer', sortable: true },
    { key: 'email', header: 'Email' },
    { key: 'ordersCount', header: 'Orders', sortable: true, align: 'right' },
    {
      key: 'totalSpend',
      header: 'Total Spend',
      sortable: true,
      align: 'right',
      render: (val) => `$${Number(val).toLocaleString()}`,
    },
  ];

  const handleBulkDelete = () => {
    alert(`Deleting ${selectedIds.size} customers:\n${Array.from(selectedIds).join(', ')}`);
    setSelectedIds(new Set());
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">Customers</h1>

        {/* Floating Bulk Action Bar */}
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => alert(`Sending email to ${selectedRows.map((r) => r.email).join(', ')}`)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-xs hover:bg-gray-50"
            >
              <Mail className="h-3.5 w-3.5" />
              Email ({selectedIds.size})
            </button>

            <button
              type="button"
              onClick={handleBulkDelete}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-red-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Selected
            </button>
          </div>
        )}
      </div>

      <PaginatedTable<Customer>
        data={CUSTOMERS}
        columns={columns}
        rowKey="id"
        selectable={true}
        selectedKeys={selectedIds}
        onSelectionChange={(keys, rows) => {
          setSelectedIds(keys);
          setSelectedRows(rows);
        }}
        initialPageSize={10}
      />
    </div>
  );
};

```

---

### How Shift-Click and Checkbox State Operate

* **DOM Indeterminate Binding:** The `IndeterminateCheckbox` uses a `useRef` and `useEffect` to set `input.indeterminate = true` when some (but not all) items on the visible slice are selected, providing visual feedback compliant with WCAG accessibility guidelines.
* **Shift-Click Event Interception:** The checkbox attaches `onClick` rather than `onChange` because standard mouse click events carry `event.shiftKey`. When detected, it finds the index difference in `pageKeys` and bulk inserts or deletes that range in a single state update.
* **Cross-Page Selection Preservation:** Selecting items on page 1, navigating to page 2, and selecting items there preserves the page 1 selections in `selectedKeys`. When returning to page 1, the rows re-render with active highlight backgrounds and their checkboxes checked.

Show me how to add debounced global text filtering and per-column dropdown filters to this PaginatedTable.

To add debounced global search and per-column dropdown filters to `PaginatedTable`, apply filters in this exact pipeline:

$$\text{Raw Data} \longrightarrow \text{Filtered Data (Global + Column)} \longrightarrow \text{Sorted Data} \longrightarrow \text{Paginated Slice}$$

By feeding the filtered data into `usePagination`, `pageCount` and `offset` clamp during render when rows shrink, avoiding layout shifts or empty views.

---

### 1. Debounced Hook (`useDebounce.ts`)

```tsx
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

```

---

### 2. Updated Column Definition (`tableTypes.ts`)

Add configuration for filterable columns:

```tsx
import React from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<T> {
  key: keyof T;
  direction: SortDirection;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  comparator?: (a: T, b: T) => number;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
  /** Enables a dropdown filter in the column header */
  filterable?: boolean;
  /** Explicit options or automatically derived from data if omitted */
  filterOptions?: FilterOption[];
  /** Custom filter matching rule */
  filterFn?: (itemValue: T[keyof T], filterValue: string, item: T) => boolean;
}

```

---

### 3. Updated `PaginatedTable` Component

```tsx
import React, { useState, useMemo, useRef, useCallback } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, Search, Filter, X } from 'lucide-react';
import { usePagination, ELLIPSIS } from './usePagination';
import { ColumnDef, SortState } from './tableTypes';
import { IndeterminateCheckbox } from './IndeterminateCheckbox';
import { useDebounce } from './useDebounce';

export interface PaginatedTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T>[];
  rowKey: keyof T | ((item: T) => string | number);
  initialPageSize?: number;
  pageSizeOptions?: number[];
  initialSort?: SortState<T>;
  emptyMessage?: string;
  selectable?: boolean;
  selectedKeys?: Set<string | number>;
  onSelectionChange?: (selectedKeys: Set<string | number>, selectedRows: T[]) => void;
  /** Shows the top global search input */
  enableGlobalSearch?: boolean;
  globalSearchPlaceholder?: string;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50],
  initialSort,
  emptyMessage = 'No matching records found.',
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  onSelectionChange,
  enableGlobalSearch = true,
  globalSearchPlaceholder = 'Search across all columns...',
}: PaginatedTableProps<T>) {
  const [sort, setSort] = useState<SortState<T> | undefined>(initialSort);

  // Global search & debounced value
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim().toLowerCase(), 300);

  // Column dropdown filter selections: { [columnKey]: selectedFilterValue }
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});

  // Selection state
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<Set<string | number>>(new Set());
  const selectedKeys = controlledSelectedKeys ?? internalSelectedKeys;
  const lastClickedKeyRef = useRef<string | number | null>(null);

  const getRowKey = useCallback(
    (item: T, index?: number): string | number => {
      if (typeof rowKey === 'function') return rowKey(item);
      return item[rowKey] ?? (index as number);
    },
    [rowKey]
  );

  // 1. FILTERING PIPELINE (Global search + Column dropdowns)
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // A. Global Search Match
      if (debouncedSearch) {
        const matchesGlobal = columns.some((col) => {
          const val = item[col.key];
          if (val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(debouncedSearch);
        });
        if (!matchesGlobal) return false;
      }

      // B. Column Dropdown Filter Matches
      for (const [colKey, filterVal] of Object.entries(columnFilters)) {
        if (!filterVal) continue;

        const col = columns.find((c) => String(c.key) === colKey);
        const itemVal = item[colKey as keyof T];

        if (col?.filterFn) {
          if (!col.filterFn(itemVal, filterVal, item)) return false;
        } else {
          if (String(itemVal ?? '') !== filterVal) return false;
        }
      }

      return true;
    });
  }, [data, debouncedSearch, columnFilters, columns]);

  // 2. SORTING PIPELINE
  const sortedData = useMemo(() => {
    if (!sort) return filteredData;

    const column = columns.find((col) => col.key === sort.key);
    const sorted = [...filteredData];

    sorted.sort((a, b) => {
      if (column?.comparator) {
        const res = column.comparator(a, b);
        return sort.direction === 'asc' ? res : -res;
      }

      const valA = a[sort.key];
      const valB = b[sort.key];

      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      let comparison = 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      } else {
        comparison = String(valA).localeCompare(String(valB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [filteredData, sort, columns]);

  // 3. PAGINATION PIPELINE (clamped against filtered/sorted count)
  const pager = usePagination({
    total: sortedData.length,
    pageSize: initialPageSize,
    siblingCount: 1,
  });

  const pageRows = useMemo(() => {
    return sortedData.slice(pager.offset, pager.offset + pager.pageSize);
  }, [sortedData, pager.offset, pager.pageSize]);

  const pageKeys = useMemo(() => {
    return pageRows.map((row, idx) => getRowKey(row, idx));
  }, [pageRows, getRowKey]);

  // Selection Checkbox State on current page
  const { allOnPageSelected, someOnPageSelected } = useMemo(() => {
    if (pageKeys.length === 0) return { allOnPageSelected: false, someOnPageSelected: false };
    const count = pageKeys.filter((k) => selectedKeys.has(k)).length;
    return {
      allOnPageSelected: count === pageKeys.length,
      someOnPageSelected: count > 0 && count < pageKeys.length,
    };
  }, [pageKeys, selectedKeys]);

  const updateSelection = (newSet: Set<string | number>) => {
    if (!controlledSelectedKeys) setInternalSelectedKeys(newSet);
    if (onSelectionChange) {
      const selectedRows = sortedData.filter((item, idx) => newSet.has(getRowKey(item, idx)));
      onSelectionChange(newSet, selectedRows);
    }
  };

  const handleSelectAllOnPage = () => {
    const nextSet = new Set(selectedKeys);
    if (allOnPageSelected) {
      pageKeys.forEach((key) => nextSet.delete(key));
    } else {
      pageKeys.forEach((key) => nextSet.add(key));
    }
    lastClickedKeyRef.current = null;
    updateSelection(nextSet);
  };

  const handleRowCheckboxClick = (
    key: string | number,
    rowIndexOnPage: number,
    event: React.MouseEvent<HTMLInputElement>
  ) => {
    const nextSet = new Set(selectedKeys);
    const targetState = !selectedKeys.has(key);

    if (event.shiftKey && lastClickedKeyRef.current !== null) {
      const lastIndex = pageKeys.indexOf(lastClickedKeyRef.current);
      if (lastIndex !== -1) {
        const start = Math.min(lastIndex, rowIndexOnPage);
        const end = Math.max(lastIndex, rowIndexOnPage);

        for (let i = start; i <= end; i++) {
          const k = pageKeys[i];
          if (targetState) nextSet.add(k);
          else nextSet.delete(k);
        }

        lastClickedKeyRef.current = key;
        updateSelection(nextSet);
        return;
      }
    }

    if (targetState) nextSet.add(key);
    else nextSet.delete(key);

    lastClickedKeyRef.current = key;
    updateSelection(nextSet);
  };

  const handleSort = (column: ColumnDef<T>) => {
    if (!column.sortable) return;
    setSort((prev) => {
      if (prev?.key === column.key) {
        return prev.direction === 'asc' ? { key: column.key, direction: 'desc' } : undefined;
      }
      return { key: column.key, direction: 'asc' };
    });
  };

  const handleColumnFilterChange = (colKey: string, value: string) => {
    setColumnFilters((prev) => {
      const next = { ...prev };
      if (!value) delete next[colKey];
      else next[colKey] = value;
      return next;
    });
  };

  const activeFilterCount = Object.keys(columnFilters).length + (debouncedSearch ? 1 : 0);

  const clearAllFilters = () => {
    setSearchInput('');
    setColumnFilters({});
  };

  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
      {/* Top Filter & Size Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {enableGlobalSearch && (
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={globalSearchPlaceholder}
              className="w-full rounded-lg border border-gray-300 bg-white py-1.5 pl-9 pr-8 text-sm focus:border-indigo-500 focus:outline-hidden"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100"
            >
              <X className="h-3.5 w-3.5" />
              Reset filters ({activeFilterCount})
            </button>
          )}

          <div className="flex items-center gap-2">
            <label htmlFor="pageSizeSelect" className="text-xs font-medium text-gray-500">
              Per page:
            </label>
            <select
              id="pageSizeSelect"
              value={pager.pageSize}
              onChange={(e) => pager.setPageSize(Number(e.target.value))}
              className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 font-medium text-gray-700">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3 text-center select-none">
                  <IndeterminateCheckbox
                    aria-label="Select all rows on this page"
                    checked={allOnPageSelected}
                    indeterminate={someOnPageSelected}
                    onChange={handleSelectAllOnPage}
                  />
                </th>
              )}

              {columns.map((col) => {
                const colKeyStr = String(col.key);
                const isSorted = sort?.key === col.key;
                const isFiltered = Boolean(columnFilters[colKeyStr]);

                // Auto-derive dropdown options if not explicitly provided
                const options = useMemo(() => {
                  if (col.filterOptions) return col.filterOptions;
                  if (!col.filterable) return [];
                  const distinct = Array.from(
                    new Set(data.map((d) => String(d[col.key] ?? '')).filter(Boolean))
                  );
                  return distinct.sort().map((v) => ({ label: v, value: v }));
                }, [col.filterOptions, col.filterable, data, col.key]);

                const alignClass =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                    ? 'text-center'
                    : 'text-left';

                return (
                  <th
                    key={colKeyStr}
                    style={{ width: col.width }}
                    className={`px-4 py-3 select-none ${alignClass}`}
                  >
                    <div className="flex flex-col gap-1.5">
                      {/* Sortable Header Label */}
                      <div
                        onClick={() => handleSort(col)}
                        className={`inline-flex items-center gap-1.5 ${
                          col.align === 'right' ? 'flex-row-reverse' : ''
                        } ${col.sortable ? 'cursor-pointer hover:text-gray-900' : ''}`}
                      >
                        <span>{col.header}</span>
                        {col.sortable && (
                          <span className="text-gray-400">
                            {isSorted ? (
                              sort.direction === 'asc' ? (
                                <ChevronUp className="h-4 w-4 text-indigo-600" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-indigo-600" />
                              )
                            ) : (
                              <ChevronsUpDown className="h-3.5 w-3.5" />
                            )}
                          </span>
                        )}
                      </div>

                      {/* Column Dropdown Filter */}
                      {col.filterable && (
                        <div
                          className="relative"
                          onClick={(e) => e.stopPropagation()} // Prevent trigger sorting on dropdown click
                        >
                          <select
                            value={columnFilters[colKeyStr] || ''}
                            onChange={(e) => handleColumnFilterChange(colKeyStr, e.target.value)}
                            className={`w-full rounded border py-1 px-1.5 text-xs font-normal focus:outline-hidden ${
                              isFiltered
                                ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900 font-medium'
                                : 'border-gray-200 bg-white text-gray-600'
                            }`}
                          >
                            <option value="">All {col.header}</option>
                            {options.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {pageRows.length > 0 ? (
              pageRows.map((row, idx) => {
                const key = getRowKey(row, idx);
                const isSelected = selectedKeys.has(key);

                return (
                  <tr
                    key={key}
                    className={`transition-colors ${
                      isSelected ? 'bg-indigo-50/60' : 'hover:bg-gray-50/80'
                    }`}
                  >
                    {selectable && (
                      <td className="w-12 px-4 py-3 text-center">
                        <IndeterminateCheckbox
                          aria-label={`Select row ${key}`}
                          checked={isSelected}
                          onClick={(e) => handleRowCheckboxClick(key, idx, e)}
                          onChange={() => {}}
                        />
                      </td>
                    )}

                    {columns.map((col) => {
                      const value = row[col.key];
                      const alignClass =
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left';

                      return (
                        <td
                          key={String(col.key)}
                          className={`px-4 py-3 text-gray-700 ${alignClass}`}
                        >
                          {col.render ? col.render(value, row) : String(value ?? '—')}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-10 text-center text-sm text-gray-500"
                >
                  <p>{emptyMessage}</p>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="mt-2 text-xs text-indigo-600 font-medium underline"
                    >
                      Clear active filters
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <nav aria-label="Table pagination" className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <div className="text-xs text-gray-500">
          Showing <span className="font-medium text-gray-800">{pager.total > 0 ? pager.offset + 1 : 0}</span> to{' '}
          <span className="font-medium text-gray-800">
            {Math.min(pager.offset + pager.pageSize, pager.total)}
          </span>{' '}
          of <span className="font-medium text-gray-800">{pager.total}</span> items
          {data.length !== pager.total && (
            <span className="text-gray-400"> (filtered from {data.length} total)</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={pager.prev}
            disabled={!pager.canPrev}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <div className="flex items-center gap-1">
            {pager.range.map((item, index) => {
              if (item === ELLIPSIS) {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="px-2 text-xs text-gray-400 select-none"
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
                  className={`min-w-8 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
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

          <button
            type="button"
            onClick={pager.next}
            disabled={!pager.canNext}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </nav>
    </div>
  );
}

```

---

### 4. Usage Example

Enable `filterable: true` on columns like **Department** or **Status** to generate header dropdowns:

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface Project {
  id: string;
  name: string;
  client: string;
  department: string;
  status: 'In Progress' | 'Completed' | 'On Hold';
  budget: number;
}

const PROJECTS: Project[] = [
  { id: 'PRJ-1', name: 'Design System', client: 'Acme Corp', department: 'Design', status: 'In Progress', budget: 45000 },
  { id: 'PRJ-2', name: 'API Migration', client: 'Stripe', department: 'Engineering', status: 'Completed', budget: 82000 },
  { id: 'PRJ-3', name: 'Growth Campaign', client: 'Vercel', department: 'Marketing', status: 'In Progress', budget: 28000 },
  { id: 'PRJ-4', name: 'Mobile App Refactor', client: 'Acme Corp', department: 'Engineering', status: 'On Hold', budget: 64000 },
  { id: 'PRJ-5', name: 'Brand Refresh', client: 'Linear', department: 'Design', status: 'Completed', budget: 35000 },
];

export const ProjectsView = () => {
  const columns: ColumnDef<Project>[] = [
    {
      key: 'name',
      header: 'Project Name',
      sortable: true,
      render: (val, row) => (
        <div>
          <span className="font-semibold text-gray-900">{val}</span>
          <span className="block text-xs text-gray-400">{row.id}</span>
        </div>
      ),
    },
    {
      key: 'client',
      header: 'Client',
      sortable: true,
    },
    {
      key: 'department',
      header: 'Department',
      sortable: true,
      filterable: true, // Automatically derives unique options: Design, Engineering, Marketing
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      filterable: true,
      filterOptions: [
        { label: 'In Progress', value: 'In Progress' },
        { label: 'Completed', value: 'Completed' },
        { label: 'On Hold', value: 'On Hold' },
      ],
      render: (val) => {
        const styles = {
          'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
          Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          'On Hold': 'bg-amber-50 text-amber-700 border-amber-200',
        }[val as string] || 'bg-gray-50 text-gray-700';

        return (
          <span className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${styles}`}>
            {val}
          </span>
        );
      },
    },
    {
      key: 'budget',
      header: 'Budget',
      sortable: true,
      align: 'right',
      render: (val) => `$${Number(val).toLocaleString()}`,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-bold text-gray-900 mb-4">Project Directory</h1>
      <PaginatedTable<Project>
        data={PROJECTS}
        columns={columns}
        rowKey="id"
        selectable={true}
        enableGlobalSearch={true}
        initialPageSize={5}
      />
    </div>
  );
};

```

---

### Highlights

* **Debounced Keystrokes:** `useDebounce` postpones filter updates for 300ms while typing, preventing unneeded calculations on huge lists.
* **Header Event Isolation:** `e.stopPropagation()` on the dropdown container ensures selecting an option never inadvertently triggers header sort toggles.
* **Automatic Clamping:** When a filter narrows matching records from 100 to 2, `usePagination` snaps `page` to `1` during the render phase without leaving the user stranded on an empty page.

How can I add a button to export only the selected table rows or all filtered rows into a CSV file?

To export either the selected rows or all filtered rows to CSV, you need an RFC 4180-compliant serialisation utility that escapes delimiters, quotes, and newlines, plus a trigger button integrated directly into the `PaginatedTable` control bar.

---

### 1. CSV Serialisation & Download Utility (`exportCsv.ts`)

```ts
import { ColumnDef } from './tableTypes';

interface ExportCsvOptions<T> {
  filename?: string;
  columns: ColumnDef<T>[];
  data: T[];
}

/** Escapes special CSV characters per RFC 4180 */
function formatCsvCell(val: unknown): string {
  if (val === null || val === undefined) return '';
  const stringVal = String(val);

  // If cell contains commas, quotes, or line breaks, enclose in quotes and escape internal quotes
  if (/[",\n\r]/.test(stringVal)) {
    return `"${stringVal.replace(/"/g, '""')}"`;
  }
  return stringVal;
}

export function exportToCsv<T extends Record<string, any>>({
  filename = 'export.csv',
  columns,
  data,
}: ExportCsvOptions<T>): void {
  if (data.length === 0) return;

  // 1. Build Header Row
  const headers = columns.map((col) => formatCsvCell(col.header)).join(',');

  // 2. Build Data Rows
  const rows = data.map((item) =>
    columns
      .map((col) => {
        const rawValue = item[col.key];
        return formatCsvCell(rawValue);
      })
      .join(',')
  );

  // 3. Assemble full document with UTF-8 BOM so Excel opens non-ASCII characters cleanly
  const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // 4. Trigger browser download
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

```

---

### 2. Adding the Export Action to `PaginatedTable`

Add `enableExport` and `exportFilename` to your table props, and render an export dropdown button in the top control bar alongside search and page size controls.

```tsx
// Inside PaginatedTable.tsx
import { Download } from 'lucide-react';
import { exportToCsv } from './exportCsv';

export interface PaginatedTableProps<T extends Record<string, any>> {
  // ...existing props
  enableExport?: boolean;
  exportFilename?: string;
}

// Inside the PaginatedTable component body:
const handleExport = (exportType: 'selected' | 'filtered') => {
  const exportColumns = columns.filter((col) => Boolean(col.key)); // Exclude action-only columns

  let recordsToExport: T[] = [];

  if (exportType === 'selected') {
    recordsToExport = sortedData.filter((item, idx) => selectedKeys.has(getRowKey(item, idx)));
  } else {
    // Exports all rows matching current active search/filters (not just the active page)
    recordsToExport = sortedData;
  }

  exportToCsv({
    filename: exportFilename || 'table_export',
    columns: exportColumns,
    data: recordsToExport,
  });
};

```

#### Toolbar JSX Integration

Place this export menu in the table's toolbar next to the filter reset and page size selector:

```tsx
{/* Top Toolbar Actions */}
<div className="flex items-center gap-2">
  {enableExport && (
    <div className="inline-flex rounded-md shadow-xs">
      <button
        type="button"
        onClick={() => handleExport(selectedKeys.size > 0 ? 'selected' : 'filtered')}
        disabled={sortedData.length === 0}
        className="inline-flex items-center gap-1.5 rounded-l-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
      >
        <Download className="h-3.5 w-3.5 text-gray-500" />
        {selectedKeys.size > 0
          ? `Export Selected (${selectedKeys.size})`
          : `Export Filtered (${sortedData.length})`}
      </button>

      {/* Optional dropdown toggle to switch explicitly */}
      {selectedKeys.size > 0 && (
        <button
          type="button"
          onClick={() => handleExport('filtered')}
          title="Export all filtered rows instead"
          className="rounded-r-md border-y border-r border-gray-300 bg-white px-2 py-1.5 text-xs text-gray-500 hover:bg-gray-50 hover:text-gray-700"
        >
          All ({sortedData.length})
        </button>
      )}
    </div>
  )}

  {/* Page Size Selector */}
  <select
    id="pageSizeSelect"
    value={pager.pageSize}
    onChange={(e) => pager.setPageSize(Number(e.target.value))}
    className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
  >
    {pageSizeOptions.map((opt) => (
      <option key={opt} value={opt}>
        {opt} / page
      </option>
    ))}
  </select>
</div>

```

---

### 3. Usage Example

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface Order {
  id: string;
  customer: string;
  itemCount: number;
  total: number;
  status: 'Shipped' | 'Processing' | 'Cancelled';
}

const ORDERS: Order[] = [
  { id: 'ORD-101', customer: 'John Doe', itemCount: 3, total: 129.5, status: 'Shipped' },
  { id: 'ORD-102', customer: 'Jane Smith, Jr.', itemCount: 1, total: 45.0, status: 'Processing' },
  { id: 'ORD-103', customer: 'Acme "Tools" Corp', itemCount: 12, total: 840.0, status: 'Shipped' },
  { id: 'ORD-104', customer: 'Bob Wilson', itemCount: 2, total: 89.99, status: 'Cancelled' },
];

export const OrdersTable = () => {
  const columns: ColumnDef<Order>[] = [
    { key: 'id', header: 'Order ID', sortable: true },
    { key: 'customer', header: 'Customer Name', sortable: true },
    { key: 'itemCount', header: 'Items', sortable: true, align: 'right' },
    {
      key: 'total',
      header: 'Total ($)',
      sortable: true,
      align: 'right',
      render: (val) => `$${Number(val).toFixed(2)}`,
    },
    { key: 'status', header: 'Status', sortable: true, filterable: true },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Orders</h1>
      <PaginatedTable<Order>
        data={ORDERS}
        columns={columns}
        rowKey="id"
        selectable={true}
        enableGlobalSearch={true}
        enableExport={true}
        exportFilename="orders_report"
        initialPageSize={10}
      />
    </div>
  );
};

```

---

### Key Operational Safeguards

* **Byte Order Mark (`\uFEFF`):** Prepending the UTF-8 BOM ensures Microsoft Excel parses UTF-8 characters (accents, symbols, emojis, rupee/euro signs) correctly instead of garbling them.
* **Escaping Special Characters:** Any field containing quotes (`"`), commas (`,`), or carriage returns (`\r\n`) is enclosed in double quotes, with internal quotes escaped as `""` to prevent CSV injection and structural row misalignment.
* **Exporting Across Pages:** Triggering `handleExport('filtered')` exports the entire search result across all pages rather than limiting the download to the 10 rows currently displayed on the DOM table slice.

Show me how to add a column visibility toggle dropdown to show and hide specific table columns dynamically.

To add dynamic column visibility, you need:

1. **Visibility State:** Track which column keys are currently visible using a `Set<string>` or `Record<string, boolean>`.
2. **Column Metadata:** Allow certain columns to be locked/mandatory (`hideable: false`) so vital identifiers (like ID or primary name) cannot be hidden by mistake.
3. **Accessible Dropdown Menu:** Use a dropdown (or Radix UI Popover / Dropdown Menu) with checkboxes to toggle each column's visibility in real time.
4. **Integration with CSV Export & Layout:** Ensure hidden columns are excluded from both table rendering and CSV exports unless specifically requested.

---

### 1. Updated `tableTypes.ts`

Add `hideable` and `defaultHidden` to the column definition:

```tsx
// tableTypes.ts
import React from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<T> {
  key: keyof T;
  direction: SortDirection;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  comparator?: (a: T, b: T) => number;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
  filterable?: boolean;
  filterOptions?: FilterOption[];
  filterFn?: (itemValue: T[keyof T], filterValue: string, item: T) => boolean;

  /** Whether this column can be hidden by the user. Defaults to true. */
  hideable?: boolean;
  /** Whether the column starts hidden on initial render. Defaults to false. */
  defaultHidden?: boolean;
}

```

---

### 2. Column Visibility Dropdown Component (`ColumnVisibilityMenu.tsx`)

A click-outside-aware dropdown menu (or built with Radix Popover) to toggle columns:

```tsx
// ColumnVisibilityMenu.tsx
import React, { useState, useRef, useEffect } from 'react';
import { Columns3, Check, RotateCcw } from 'lucide-react';
import { ColumnDef } from './tableTypes';

interface ColumnVisibilityMenuProps<T> {
  columns: ColumnDef<T>[];
  visibleColumnKeys: Set<string>;
  onToggleColumn: (key: string) => void;
  onReset: () => void;
}

export function ColumnVisibilityMenu<T>({
  columns,
  visibleColumnKeys,
  onToggleColumn,
  onReset,
}: ColumnVisibilityMenuProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const hideableColumns = columns.filter((col) => col.hideable !== false);

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-xs hover:bg-gray-50 focus:outline-hidden"
      >
        <Columns3 className="h-3.5 w-3.5 text-gray-500" />
        Columns
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <div className="absolute right-0 z-30 mt-1.5 w-56 rounded-lg border border-gray-200 bg-white p-2 shadow-lg animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Toggle Columns</span>
            <button
              type="button"
              onClick={onReset}
              title="Reset to default columns"
              className="text-gray-400 hover:text-indigo-600 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>

          <div className="mt-1.5 max-h-60 overflow-y-auto space-y-0.5">
            {hideableColumns.map((col) => {
              const keyStr = String(col.key);
              const isVisible = visibleColumnKeys.has(keyStr);

              return (
                <label
                  key={keyStr}
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-gray-700 hover:bg-gray-50 cursor-pointer select-none transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={isVisible}
                    onChange={() => onToggleColumn(keyStr)}
                    className="h-3.5 w-3.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <span className="flex-1 truncate">{col.header}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

```

---

### 3. Integrating into `PaginatedTable.tsx`

Filter the active rendering and CSV export pipelines based on `visibleColumns`:

```tsx
// Inside PaginatedTable.tsx
import { ColumnVisibilityMenu } from './ColumnVisibilityMenu';
import { exportToCsv } from './exportCsv';

export interface PaginatedTableProps<T extends Record<string, any>> {
  // ...previous props
  enableColumnVisibility?: boolean;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50],
  initialSort,
  emptyMessage = 'No matching records found.',
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  onSelectionChange,
  enableGlobalSearch = true,
  globalSearchPlaceholder = 'Search across all columns...',
  enableExport = true,
  exportFilename = 'table_export',
  enableColumnVisibility = true,
}: PaginatedTableProps<T>) {
  // 1. Initialize Visible Column Keys
  const defaultVisibleKeys = useMemo(() => {
    return new Set(
      columns
        .filter((col) => !col.defaultHidden)
        .map((col) => String(col.key))
    );
  }, [columns]);

  const [visibleColumnKeys, setVisibleColumnKeys] = useState<Set<string>>(defaultVisibleKeys);

  const toggleColumnVisibility = (key: string) => {
    setVisibleColumnKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        // Prevent hiding every single column (keep at least 1 visible)
        if (next.size <= 1) return prev;
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const resetColumnVisibility = () => {
    setVisibleColumnKeys(new Set(defaultVisibleKeys));
  };

  // 2. Active Visible Columns (only rendered columns)
  const visibleColumns = useMemo(() => {
    return columns.filter((col) => {
      // If column is locked (hideable: false), always show it
      if (col.hideable === false) return true;
      return visibleColumnKeys.has(String(col.key));
    });
  }, [columns, visibleColumnKeys]);

  // 3. Update CSV export to only export currently visible columns
  const handleExport = (exportType: 'selected' | 'filtered') => {
    let recordsToExport: T[] = [];

    if (exportType === 'selected') {
      recordsToExport = sortedData.filter((item, idx) => selectedKeys.has(getRowKey(item, idx)));
    } else {
      recordsToExport = sortedData;
    }

    exportToCsv({
      filename: exportFilename,
      columns: visibleColumns, // Excludes hidden columns from CSV
      data: recordsToExport,
    });
  };

  // ... [Keep Search, Filter, Sort, and usePagination hooks here] ...

```

#### Toolbar and Table JSX Rendering

Use `visibleColumns` instead of `columns` for the `<thead>` and `<tbody>` mapping, and add `<ColumnVisibilityMenu/>` next to your export buttons:

```tsx
      {/* Top Toolbar Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input (same as before) */}

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Column Visibility Menu */}
          {enableColumnVisibility && (
            <ColumnVisibilityMenu
              columns={columns}
              visibleColumnKeys={visibleColumnKeys}
              onToggleColumn={toggleColumnVisibility}
              onReset={resetColumnVisibility}
            />
          )}

          {/* Export Action Button */}
          {enableExport && (
            <div className="inline-flex rounded-md shadow-xs">
              <button
                type="button"
                onClick={() => handleExport(selectedKeys.size > 0 ? 'selected' : 'filtered')}
                disabled={sortedData.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5 text-gray-500" />
                Export
              </button>
            </div>
          )}

          {/* Page Size Selector */}
          <select
            value={pager.pageSize}
            onChange={(e) => pager.setPageSize(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} / page
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table using `visibleColumns` */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 font-medium text-gray-700">
            <tr>
              {selectable && (
                <th className="w-12 px-4 py-3 text-center select-none">
                  <IndeterminateCheckbox
                    checked={allOnPageSelected}
                    indeterminate={someOnPageSelected}
                    onChange={handleSelectAllOnPage}
                  />
                </th>
              )}

              {visibleColumns.map((col) => (
                <th key={String(col.key)} className="px-4 py-3">
                  {/* Sortable Header & Dropdown filter logic */}
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {pageRows.map((row, idx) => (
              <tr key={getRowKey(row, idx)}>
                {selectable && <td className="w-12 px-4 py-3 text-center">{/* Checkbox */}</td>}
                {visibleColumns.map((col) => (
                  <td key={String(col.key)} className="px-4 py-3 text-gray-700">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

```

---

### 4. Usage Example

Demonstrating locked columns (`hideable: false`) and default hidden columns (`defaultHidden: true`):

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  lastLoginIp: string;
  totalLogins: number;
}

const USERS: UserRecord[] = [
  { id: 'USR-01', name: 'Devon Lane', email: 'devon@acme.com', role: 'Admin', createdAt: '2023-01-12', lastLoginIp: '192.168.1.1', totalLogins: 142 },
  { id: 'USR-02', name: 'Jane Cooper', email: 'jane@acme.com', role: 'Editor', createdAt: '2023-04-18', lastLoginIp: '10.0.0.15', totalLogins: 48 },
  { id: 'USR-03', name: 'Wade Warren', email: 'wade@acme.com', role: 'Viewer', createdAt: '2023-07-22', lastLoginIp: '172.16.0.4', totalLogins: 9 },
];

export const UserTableExample = () => {
  const columns: ColumnDef<UserRecord>[] = [
    {
      key: 'name',
      header: 'Full Name',
      sortable: true,
      hideable: false, // Core identifier: Cannot be unchecked in the menu
    },
    {
      key: 'email',
      header: 'Email Address',
      sortable: true,
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      filterable: true,
    },
    {
      key: 'createdAt',
      header: 'Created Date',
      sortable: true,
    },
    {
      key: 'lastLoginIp',
      header: 'Last IP Address',
      defaultHidden: true, // Starts hidden by default to keep table clean
    },
    {
      key: 'totalLogins',
      header: 'Total Logins',
      sortable: true,
      align: 'right',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">User Accounts</h1>
      <PaginatedTable<UserRecord>
        data={USERS}
        columns={columns}
        rowKey="id"
        enableColumnVisibility={true}
        enableExport={true}
        exportFilename="users_list"
      />
    </div>
  );
};

```

---

### Key Safeguards

* **Zero-Column Lockout Prevention:** The `toggleColumnVisibility` function enforces `next.size <= 1` so users cannot accidentally uncheck every column and collapse the table into empty space.
* **Locked Critical Columns:** Setting `hideable: false` automatically excludes columns from the toggle menu, ensuring identifiers like `name` or `id` remain locked in place.
* **Clean CSV Synchronization:** Feeding `visibleColumns` into `exportToCsv()` guarantees that when a user hides dense diagnostic columns (like `lastLoginIp`), their exported CSV file matches what they see on screen.

Show me how to save column visibility preferences to localStorage so columns remain hidden across page reloads.

Persisting column visibility in `localStorage` requires handling three edge cases:

1. **Schema drift protection:** If code updates remove an old column or add a new one, reading stale keys from storage should neither crash the table nor hide newly introduced mandatory columns.
2. **SSR / Hydration safety:** Reading storage inside lazy `useState` initializers avoids client layout flashes while checking `typeof window !== 'undefined'`.
3. **Minimum column safeguard:** Ensuring users cannot manipulate storage to hide every column (leaving at least one column visible at all times).

---

### 1. The Storage Hook (`useColumnVisibilityStorage.ts`)

```tsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import { ColumnDef } from './tableTypes';

interface UseColumnVisibilityStorageProps<T> {
  columns: ColumnDef<T>[];
  storageKey?: string;
}

export function useColumnVisibilityStorage<T>({
  columns,
  storageKey,
}: UseColumnVisibilityStorageProps<T>) {
  // Default visible keys computed from ColumnDef
  const defaultKeys = useMemo(() => {
    return new Set(
      columns
        .filter((col) => !col.defaultHidden)
        .map((col) => String(col.key))
    );
  }, [columns]);

  // Valid known keys to clean up obsolete storage keys
  const validColumnKeys = useMemo(
    () => new Set(columns.map((col) => String(col.key))),
    [columns]
  );

  // Lazy initializer reads from localStorage synchronously on initial mount
  const [visibleColumnKeys, setVisibleColumnKeys] = useState<Set<string>>(() => {
    if (!storageKey || typeof window === 'undefined') {
      return defaultKeys;
    }

    try {
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) return defaultKeys;

      const parsed: string[] = JSON.parse(stored);
      if (!Array.isArray(parsed)) return defaultKeys;

      // Filter against valid keys to drop stale/renamed columns
      const filteredKeys = parsed.filter((key) => validColumnKeys.has(key));

      // Always force mandatory columns (hideable: false) to remain visible
      columns.forEach((col) => {
        if (col.hideable === false) {
          filteredKeys.push(String(col.key));
        }
      });

      const restoredSet = new Set(filteredKeys);
      return restoredSet.size > 0 ? restoredSet : defaultKeys;
    } catch (err) {
      console.warn(`[useColumnVisibilityStorage] Failed to parse key "${storageKey}":`, err);
      return defaultKeys;
    }
  });

  // Sync state mutations to localStorage
  const persistKeys = useCallback(
    (keys: Set<string>) => {
      if (!storageKey || typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(Array.from(keys)));
      } catch (err) {
        console.warn(`[useColumnVisibilityStorage] Failed to write key "${storageKey}":`, err);
      }
    },
    [storageKey]
  );

  const toggleColumn = useCallback(
    (key: string) => {
      setVisibleColumnKeys((prev) => {
        const next = new Set(prev);

        if (next.has(key)) {
          // Do not hide if it's the last visible column
          if (next.size <= 1) return prev;
          next.delete(key);
        } else {
          next.add(key);
        }

        persistKeys(next);
        return next;
      });
    },
    [persistKeys]
  );

  const resetVisibility = useCallback(() => {
    setVisibleColumnKeys(defaultKeys);
    if (storageKey && typeof window !== 'undefined') {
      window.localStorage.removeItem(storageKey);
    }
  }, [defaultKeys, storageKey]);

  return {
    visibleColumnKeys,
    toggleColumn,
    resetVisibility,
  };
}

```

---

### 2. Updating `PaginatedTable.tsx`

Add `columnVisibilityStorageKey` to the props and swap the local state for the persistence hook:

```tsx
import React, { useMemo } from 'react';
import { ColumnDef } from './tableTypes';
import { ColumnVisibilityMenu } from './ColumnVisibilityMenu';
import { useColumnVisibilityStorage } from './useColumnVisibilityStorage';
// ...other imports (usePagination, IndeterminateCheckbox, Lucide icons)

export interface PaginatedTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T>[];
  rowKey: keyof T | ((item: T) => string | number);
  // ...other existing props (selectable, pageSizeOptions, initialSort)
  enableColumnVisibility?: boolean;
  /** Unique key to persist column preferences across reloads */
  columnVisibilityStorageKey?: string;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  enableColumnVisibility = true,
  columnVisibilityStorageKey,
  // ...rest of props
}: PaginatedTableProps<T>) {
  // Use persistent hook
  const {
    visibleColumnKeys,
    toggleColumn,
    resetVisibility,
  } = useColumnVisibilityStorage({
    columns,
    storageKey: columnVisibilityStorageKey,
  });

  // Filter columns rendered in table DOM and CSV exports
  const visibleColumns = useMemo(() => {
    return columns.filter((col) => {
      if (col.hideable === false) return true; // Mandatory locked columns
      return visibleColumnKeys.has(String(col.key));
    });
  }, [columns, visibleColumnKeys]);

  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search input ... */}

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {enableColumnVisibility && (
            <ColumnVisibilityMenu
              columns={columns}
              visibleColumnKeys={visibleColumnKeys}
              onToggleColumn={toggleColumn}
              onReset={resetVisibility}
            />
          )}

          {/* Export button, Page size selector ... */}
        </div>
      </div>

      {/* Render <table> using `visibleColumns` */}
      {/* ... */}
    </div>
  );
}

```

---

### 3. Usage Example

Assign a distinct `columnVisibilityStorageKey` per table instance:

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface AssetRecord {
  id: string;
  serialNumber: string;
  assetName: string;
  category: string;
  assignedTo: string;
  purchaseDate: string;
  cost: number;
}

const ASSETS: AssetRecord[] = [
  { id: '1', serialNumber: 'SN-4819', assetName: 'MacBook Pro 16"', category: 'Hardware', assignedTo: 'Rohan D.', purchaseDate: '2025-01-15', cost: 2499 },
  { id: '2', serialNumber: 'SN-9021', assetName: 'Dell 32" 4K Monitor', category: 'Peripherals', assignedTo: 'Priya P.', purchaseDate: '2025-04-10', cost: 680 },
  { id: '3', serialNumber: 'SN-1104', assetName: 'Standing Desk Pro', category: 'Furniture', assignedTo: 'Unassigned', purchaseDate: '2024-11-20', cost: 520 },
];

export const AssetTracker = () => {
  const columns: ColumnDef<AssetRecord>[] = [
    { key: 'assetName', header: 'Asset Name', sortable: true, hideable: false }, // Never hideable
    { key: 'serialNumber', header: 'Serial #', sortable: true },
    { key: 'category', header: 'Category', sortable: true, filterable: true },
    { key: 'assignedTo', header: 'Assigned User', sortable: true },
    { key: 'purchaseDate', header: 'Purchased On', sortable: true, defaultHidden: true }, // Starts hidden
    {
      key: 'cost',
      header: 'Cost ($)',
      sortable: true,
      align: 'right',
      render: (val) => `$${Number(val).toLocaleString()}`,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-bold text-gray-900 mb-4">Company Assets</h1>
      <PaginatedTable<AssetRecord>
        data={ASSETS}
        columns={columns}
        rowKey="id"
        selectable={true}
        enableColumnVisibility={true}
        columnVisibilityStorageKey="assets_table_columns_v1"
        initialPageSize={10}
      />
    </div>
  );
};

```

---

### Resilience Safeguards

* **Schema Evolution:** When you add a new column to `columns`, comparing the stored array against `validColumnKeys` ensures the table displays the new column rather than permanently hiding it due to an outdated cache.
* **Storage Wipe on Reset:** Clicking the reset icon in `ColumnVisibilityMenu` calls `window.localStorage.removeItem(storageKey)`, clearing user overrides and restoring original `defaultHidden` defaults.
* **Corrupt JSON Handling:** `try...catch` blocks catch malformed strings or private browsing storage quota exceptions and fall back to `defaultKeys` without crashing the application.

How can I implement drag-and-drop column header reordering in this PaginatedTable with localStorage persistence?

To implement drag-and-drop column reordering with `localStorage` persistence, you can use the browser's native **HTML5 Drag and Drop API**—avoiding extra third-party bundle weight while maintaining clean state separation.

Key requirements to handle:

1. **Schema Reconciliation:** If code changes introduce new columns or drop old ones, reconcile the stored column key array against active `columns` without breaking layout or dropping new columns.
2. **Locked / Non-draggable Columns:** Allow key columns (like `name` or `id`) to optionally declare `reorderable: false` to lock them to their designated positions.
3. **Event Isolation:** Distinguish dragging from clicking so dragging a header doesn't inadvertently trigger column sorting.
4. **Visual Drop Indicators:** Render left/right insertion guidelines to clearly signal where the column will land before dropping.

---

### 1. Updated `tableTypes.ts`

Add `reorderable` to `ColumnDef`:

```tsx
import React from 'react';

export type SortDirection = 'asc' | 'desc';

export interface SortState<T> {
  key: keyof T;
  direction: SortDirection;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface ColumnDef<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  comparator?: (a: T, b: T) => number;
  render?: (value: T[keyof T], item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
  filterable?: boolean;
  filterOptions?: FilterOption[];
  filterFn?: (itemValue: T[keyof T], filterValue: string, item: T) => boolean;
  hideable?: boolean;
  defaultHidden?: boolean;

  /** Whether the column can be dragged and reordered. Defaults to true. */
  reorderable?: boolean;
}

```

---

### 2. The Persistent Column Order Hook (`useColumnOrderStorage.ts`)

```tsx
import { useState, useCallback, useMemo } from 'react';
import { ColumnDef } from './tableTypes';

interface UseColumnOrderStorageProps<T> {
  columns: ColumnDef<T>[];
  storageKey?: string;
}

export function useColumnOrderStorage<T>({
  columns,
  storageKey,
}: UseColumnOrderStorageProps<T>) {
  const defaultOrder = useMemo(
    () => columns.map((col) => String(col.key)),
    [columns]
  );

  const validKeySet = useMemo(
    () => new Set(columns.map((col) => String(col.key))),
    [columns]
  );

  // Lazy initializer reads from localStorage synchronously on initial mount
  const [columnOrder, setColumnOrder] = useState<string[]>(() => {
    if (!storageKey || typeof window === 'undefined') {
      return defaultOrder;
    }

    try {
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) return defaultOrder;

      const parsed: string[] = JSON.parse(stored);
      if (!Array.isArray(parsed)) return defaultOrder;

      // Retain stored keys that still exist in active column definitions
      const sanitized = parsed.filter((key) => validKeySet.has(key));

      // Append any newly added columns not present in cached storage
      defaultOrder.forEach((key) => {
        if (!sanitized.includes(key)) {
          sanitized.push(key);
        }
      });

      return sanitized.length > 0 ? sanitized : defaultOrder;
    } catch (err) {
      console.warn(`[useColumnOrderStorage] Error reading key "${storageKey}":`, err);
      return defaultOrder;
    }
  });

  const persistOrder = useCallback(
    (newOrder: string[]) => {
      if (!storageKey || typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(newOrder));
      } catch (err) {
        console.warn(`[useColumnOrderStorage] Error writing key "${storageKey}":`, err);
      }
    },
    [storageKey]
  );

  const reorderColumns = useCallback(
    (draggedKey: string, targetKey: string, position: 'before' | 'after') => {
      if (draggedKey === targetKey) return;

      setColumnOrder((prevOrder) => {
        const nextOrder = prevOrder.filter((k) => k !== draggedKey);
        const targetIndex = nextOrder.indexOf(targetKey);

        if (targetIndex === -1) return prevOrder;

        const insertIndex = position === 'after' ? targetIndex + 1 : targetIndex;
        nextOrder.splice(insertIndex, 0, draggedKey);

        persistOrder(nextOrder);
        return nextOrder;
      });
    },
    [persistOrder]
  );

  const resetOrder = useCallback(() => {
    setColumnOrder(defaultOrder);
    if (storageKey && typeof window !== 'undefined') {
      window.localStorage.removeItem(storageKey);
    }
  }, [defaultOrder, storageKey]);

  return {
    columnOrder,
    reorderColumns,
    resetOrder,
  };
}

```

---

### 3. Updating `PaginatedTable.tsx` with Drag Handlers

We attach drag attributes (`draggable`, `onDragStart`, `onDragOver`, `onDragLeave`, `onDrop`, `onDragEnd`) to the `<th>` elements and render dynamic drop guide borders:

```tsx
import React, { useState, useMemo, useRef, useCallback } from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  X,
  Download,
  GripVertical,
} from 'lucide-react';
import { usePagination, ELLIPSIS } from './usePagination';
import { ColumnDef, SortState } from './tableTypes';
import { IndeterminateCheckbox } from './IndeterminateCheckbox';
import { useDebounce } from './useDebounce';
import { useColumnVisibilityStorage } from './useColumnVisibilityStorage';
import { useColumnOrderStorage } from './useColumnOrderStorage';
import { ColumnVisibilityMenu } from './ColumnVisibilityMenu';
import { exportToCsv } from './exportCsv';

export interface PaginatedTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T>[];
  rowKey: keyof T | ((item: T) => string | number);
  initialPageSize?: number;
  pageSizeOptions?: number[];
  initialSort?: SortState<T>;
  emptyMessage?: string;
  selectable?: boolean;
  selectedKeys?: Set<string | number>;
  onSelectionChange?: (selectedKeys: Set<string | number>, selectedRows: T[]) => void;
  enableGlobalSearch?: boolean;
  globalSearchPlaceholder?: string;
  enableExport?: boolean;
  exportFilename?: string;
  enableColumnVisibility?: boolean;
  columnVisibilityStorageKey?: string;

  /** Enables drag-and-drop header reordering */
  enableColumnReordering?: boolean;
  /** Storage key to persist column sequence */
  columnOrderStorageKey?: string;
}

export function PaginatedTable<T extends Record<string, any>>({
  data,
  columns,
  rowKey,
  initialPageSize = 10,
  pageSizeOptions = [10, 20, 50],
  initialSort,
  emptyMessage = 'No matching records found.',
  selectable = false,
  selectedKeys: controlledSelectedKeys,
  onSelectionChange,
  enableGlobalSearch = true,
  globalSearchPlaceholder = 'Search across all columns...',
  enableExport = true,
  exportFilename = 'table_export',
  enableColumnVisibility = true,
  columnVisibilityStorageKey,
  enableColumnReordering = true,
  columnOrderStorageKey,
}: PaginatedTableProps<T>) {
  const [sort, setSort] = useState<SortState<T> | undefined>(initialSort);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim().toLowerCase(), 300);
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});

  // 1. Column Visibility Hook
  const { visibleColumnKeys, toggleColumn, resetVisibility } = useColumnVisibilityStorage({
    columns,
    storageKey: columnVisibilityStorageKey,
  });

  // 2. Column Order Hook
  const { columnOrder, reorderColumns, resetOrder } = useColumnOrderStorage({
    columns,
    storageKey: columnOrderStorageKey,
  });

  // 3. Drag State Tracking
  const [draggedColumnKey, setDraggedColumnKey] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ key: string; position: 'before' | 'after' } | null>(null);

  // Map columns by key for $O(1)$ re-ordering lookups
  const columnMap = useMemo(() => {
    const map = new Map<string, ColumnDef<T>>();
    columns.forEach((col) => map.set(String(col.key), col));
    return map;
  }, [columns]);

  // Ordered & visible columns combined
  const activeColumns = useMemo(() => {
    return columnOrder
      .map((key) => columnMap.get(key))
      .filter((col): col is ColumnDef<T> => {
        if (!col) return false;
        if (col.hideable === false) return true;
        return visibleColumnKeys.has(String(col.key));
      });
  }, [columnOrder, columnMap, visibleColumnKeys]);

  // Filtering pipeline
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      if (debouncedSearch) {
        const matchesGlobal = columns.some((col) => {
          const val = item[col.key];
          if (val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(debouncedSearch);
        });
        if (!matchesGlobal) return false;
      }

      for (const [colKey, filterVal] of Object.entries(columnFilters)) {
        if (!filterVal) continue;
        const col = columnMap.get(colKey);
        const itemVal = item[colKey as keyof T];

        if (col?.filterFn) {
          if (!col.filterFn(itemVal, filterVal, item)) return false;
        } else if (String(itemVal ?? '') !== filterVal) {
          return false;
        }
      }
      return true;
    });
  }, [data, debouncedSearch, columnFilters, columns, columnMap]);

  // Sorting pipeline
  const sortedData = useMemo(() => {
    if (!sort) return filteredData;
    const col = columnMap.get(String(sort.key));
    const sorted = [...filteredData];

    sorted.sort((a, b) => {
      if (col?.comparator) {
        const res = col.comparator(a, b);
        return sort.direction === 'asc' ? res : -res;
      }
      const valA = a[sort.key];
      const valB = b[sort.key];
      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      let comparison = 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        comparison = valA - valB;
      } else {
        comparison = String(valA).localeCompare(String(valB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }
      return sort.direction === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [filteredData, sort, columnMap]);

  // Pagination pipeline
  const pager = usePagination({
    total: sortedData.length,
    pageSize: initialPageSize,
    siblingCount: 1,
  });

  const pageRows = useMemo(() => {
    return sortedData.slice(pager.offset, pager.offset + pager.pageSize);
  }, [sortedData, pager.offset, pager.pageSize]);

  // Drag and Drop Event Handlers
  const handleDragStart = (e: React.DragEvent, colKey: string) => {
    setDraggedColumnKey(colKey);
    e.dataTransfer.setData('text/plain', colKey);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, targetKey: string) => {
    if (!draggedColumnKey || draggedColumnKey === targetKey) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const thElement = e.currentTarget as HTMLElement;
    const rect = thElement.getBoundingClientRect();
    const midX = rect.left + rect.width / 2;
    const position = e.clientX < midX ? 'before' : 'after';

    setDropTarget({ key: targetKey, position });
  };

  const handleDragLeave = (e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as Node | null;
    if (!e.currentTarget.contains(relatedTarget)) {
      setDropTarget(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetKey: string) => {
    e.preventDefault();
    if (!draggedColumnKey || !dropTarget) return;

    reorderColumns(draggedColumnKey, targetKey, dropTarget.position);
    setDraggedColumnKey(null);
    setDropTarget(null);
  };

  const handleDragEnd = () => {
    setDraggedColumnKey(null);
    setDropTarget(null);
  };

  const handleSort = (column: ColumnDef<T>) => {
    // If just finished dragging, prevent triggering sort
    if (draggedColumnKey) return;
    if (!column.sortable) return;

    setSort((prev) => {
      if (prev?.key === column.key) {
        return prev.direction === 'asc' ? { key: column.key, direction: 'desc' } : undefined;
      }
      return { key: column.key, direction: 'asc' };
    });
  };

  const handleExport = (exportType: 'selected' | 'filtered') => {
    const records = exportType === 'selected'
      ? sortedData.filter((item) => (controlledSelectedKeys ?? new Set()).has(item[rowKey]))
      : sortedData;

    exportToCsv({
      filename: exportFilename,
      columns: activeColumns, // Respects reordered sequence
      data: records,
    });
  };

  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {enableGlobalSearch && (
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={globalSearchPlaceholder}
              className="w-full rounded-lg border border-gray-300 bg-white py-1.5 pl-9 pr-8 text-sm focus:border-indigo-500 focus:outline-hidden"
            />
          </div>
        )}

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {enableColumnVisibility && (
            <ColumnVisibilityMenu
              columns={columns}
              visibleColumnKeys={visibleColumnKeys}
              onToggleColumn={toggleColumn}
              onReset={() => {
                resetVisibility();
                resetOrder();
              }}
            />
          )}

          {enableExport && (
            <button
              type="button"
              onClick={() => handleExport('filtered')}
              disabled={sortedData.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5 text-gray-500" />
              Export
            </button>
          )}

          <select
            value={pager.pageSize}
            onChange={(e) => pager.setPageSize(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-hidden"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} / page
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 font-medium text-gray-700 select-none">
            <tr>
              {selectable && <th className="w-12 px-4 py-3 text-center" />}

              {activeColumns.map((col) => {
                const colKeyStr = String(col.key);
                const isDraggable = enableColumnReordering && col.reorderable !== false;
                const isDragging = draggedColumnKey === colKeyStr;
                const isDropTarget = dropTarget?.key === colKeyStr;
                const isSorted = sort?.key === col.key;

                return (
                  <th
                    key={colKeyStr}
                    style={{ width: col.width }}
                    draggable={isDraggable}
                    onDragStart={(e) => isDraggable && handleDragStart(e, colKeyStr)}
                    onDragOver={(e) => isDraggable && handleDragOver(e, colKeyStr)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => isDraggable && handleDrop(e, colKeyStr)}
                    onDragEnd={handleDragEnd}
                    className={`relative px-4 py-3 transition-colors ${
                      isDragging ? 'opacity-30 bg-gray-100' : ''
                    } ${isDraggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
                  >
                    {/* Visual Drop Guideline */}
                    {isDropTarget && (
                      <div
                        className={`absolute top-0 bottom-0 w-1 bg-indigo-600 z-20 ${
                          dropTarget.position === 'before' ? 'left-0' : 'right-0'
                        }`}
                      />
                    )}

                    <div className="flex flex-col gap-1.5">
                      <div
                        onClick={() => handleSort(col)}
                        className="inline-flex items-center gap-1.5 hover:text-gray-900 cursor-pointer"
                      >
                        {isDraggable && (
                          <GripVertical className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                        )}
                        <span className="truncate">{col.header}</span>

                        {col.sortable && (
                          <span className="text-gray-400">
                            {isSorted ? (
                              sort.direction === 'asc' ? (
                                <ChevronUp className="h-4 w-4 text-indigo-600" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-indigo-600" />
                              )
                            ) : (
                              <ChevronsUpDown className="h-3.5 w-3.5" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {pageRows.map((row, idx) => (
              <tr key={String(row[rowKey] ?? idx)} className="hover:bg-gray-50/80 transition-colors">
                {selectable && <td className="w-12 px-4 py-3 text-center" />}
                {activeColumns.map((col) => (
                  <td key={String(col.key)} className="px-4 py-3 text-gray-700">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <nav aria-label="Table pagination" className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <div className="text-xs text-gray-500">
          Page {pager.page} of {pager.pageCount} ({pager.total} entries)
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={pager.prev}
            disabled={!pager.canPrev}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={pager.next}
            disabled={!pager.canNext}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </nav>
    </div>
  );
}

```

---

### 4. Usage Example

Lock columns like `assetName` with `reorderable: false` so they stay fixed on the left, while other headers can be freely rearranged:

```tsx
import React from 'react';
import { PaginatedTable } from './PaginatedTable';
import { ColumnDef } from './tableTypes';

interface DeviceAsset {
  id: string;
  assetName: string;
  serialNumber: string;
  category: string;
  assignedTo: string;
  cost: number;
}

const DEVICES: DeviceAsset[] = [
  { id: '1', assetName: 'MacBook Pro 16"', serialNumber: 'SN-4819', category: 'Hardware', assignedTo: 'Rohan D.', cost: 2499 },
  { id: '2', assetName: 'Dell 32" 4K Monitor', serialNumber: 'SN-9021', category: 'Peripherals', assignedTo: 'Priya P.', cost: 680 },
  { id: '3', assetName: 'Standing Desk Pro', serialNumber: 'SN-1104', category: 'Furniture', assignedTo: 'Unassigned', cost: 520 },
];

export const HardwareInventory = () => {
  const columns: ColumnDef<DeviceAsset>[] = [
    {
      key: 'assetName',
      header: 'Device Name',
      sortable: true,
      reorderable: false, // Locked: cannot be dragged
      hideable: false,
    },
    { key: 'serialNumber', header: 'Serial #', sortable: true },
    { key: 'category', header: 'Category', sortable: true, filterable: true },
    { key: 'assignedTo', header: 'Assigned User', sortable: true },
    {
      key: 'cost',
      header: 'Value ($)',
      sortable: true,
      align: 'right',
      render: (val) => `$${Number(val).toLocaleString()}`,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-bold mb-4">Hardware Inventory</h1>
      <PaginatedTable<DeviceAsset>
        data={DEVICES}
        columns={columns}
        rowKey="id"
        enableColumnReordering={true}
        columnOrderStorageKey="device_inventory_column_order_v1"
        enableColumnVisibility={true}
        columnVisibilityStorageKey="device_inventory_visibility_v1"
      />
    </div>
  );
};

```

---

### Key Operational Safeguards

* **Bidirectional Drop Guides:** Calculating `midX = rect.left + rect.width / 2` determines whether the user is hovering over the left or right half of the destination header, snapping the drop line (`left-0` vs `right-0`) accurately before releasing the mouse.
* **Auto-Reconciliation with Code Updates:** If engineers push new columns into the `columns` prop, `useColumnOrderStorage` detects unmapped keys and appends them to the end of the order array rather than ignoring them.
* **Synchronized CSV Export:** Calling `exportToCsv` with `activeColumns` ensures that when a user swaps "Category" and "Assigned User", the downloaded spreadsheet reflects their custom column ordering.
