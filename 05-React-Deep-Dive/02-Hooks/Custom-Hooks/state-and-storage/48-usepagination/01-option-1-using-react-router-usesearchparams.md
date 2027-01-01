# Option 1: Using React Router (useSearchParams)

### Option 1: Using React Router (`useSearchParams`)

This implementation integrates with React Router (v6/v7).

```js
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
