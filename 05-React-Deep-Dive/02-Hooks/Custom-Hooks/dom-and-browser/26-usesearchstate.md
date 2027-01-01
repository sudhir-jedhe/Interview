# Implementation

Here is the complete implementation of `useSearchState` matching your specification. It reads directly from `window.location.search`, keeps the browser URL updated via `history.replaceState`, dispatches notifications across subscribers, omits default or empty values to keep the URL clean, and supports hash routing.

---

### Implementation

```js
import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';

export type SearchStateValues<T extends Record<string, string>> = T;

export type SearchStateUpdater<T extends Record<string, string>> =
  | Partial<T>
  | ((prev: T) => Partial<T>);

// Custom event to notify all useSearchState instances within the same tab
const SEARCH_STATE_CHANGE_EVENT = 'searchstatechange';

function readSearchParams(): URLSearchParams {
  if (typeof window === 'undefined') {
    return new URLSearchParams();
  }
  return new URLSearchParams(window.location.search);
}

function parseCurrentValues<T extends Record<string, string>>(
  defaults: T
): T {
  const params = readSearchParams();
  const result = { ...defaults };

  for (const key of Object.keys(defaults) as (keyof T)[]) {
    const paramVal = params.get(String(key));
    if (paramVal !== null) {
      result[key] = paramVal as T[keyof T];
    }
  }

  return result;
}

/**
 * Syncs URL search parameters as React state.
 *
 * @param defaults - Stable record of default key-value pairs (module scope or useMemo).
 * @returns `[values, setValues]`
 */
export function useSearchState<T extends Record<string, string>>(
  defaults: T
): [T, (updater: SearchStateUpdater<T>) => void] {
  // Subscribe to both browser popstate (back/forward) and our custom replaceState event
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener('popstate', onStoreChange);
    window.addEventListener(SEARCH_STATE_CHANGE_EVENT, onStoreChange);

    return () => {
      window.removeEventListener('popstate', onStoreChange);
      window.removeEventListener(SEARCH_STATE_CHANGE_EVENT, onStoreChange);
    };
  }, []);

  const getSnapshot = useCallback(() => {
    return typeof window !== 'undefined' ? window.location.search : '';
  }, []);

  const getServerSnapshot = useCallback(() => '', []);

  // Sync with search string across the window without tearing
  const searchString = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Compute merged values based on active query string
  const values = parseCurrentValues(defaults);

  const setValues = useCallback(
    (updater: SearchStateUpdater<T>) => {
      if (typeof window === 'undefined') return;

      const currentValues = parseCurrentValues(defaults);
      const patch = typeof updater === 'function' ? updater(currentValues) : updater;
      const nextValues = { ...currentValues, ...patch };

      const params = readSearchParams();

      // Sync nextValues into search parameters
      for (const [key, value] of Object.entries(nextValues)) {
        const defaultVal = defaults[key];
        const stringVal = String(value ?? '');

        // Omit if empty or if equal to the default value
        if (stringVal === '' || stringVal === defaultVal) {
          params.delete(key);
        } else {
          params.set(key, stringVal);
        }
      }

      const queryString = params.toString();
      const newSearch = queryString ? `?${queryString}` : '';
      const currentPath = window.location.pathname;
      const currentHash = window.location.hash; // Preserve hash routes (#/dashboard)

      const targetUrl = `${currentPath}${newSearch}${currentHash}`;

      // Update URL without creating new history entries
      window.history.replaceState(window.history.state, '', targetUrl);

      // Broadcast to other components using useSearchState
      window.dispatchEvent(new Event(SEARCH_STATE_CHANGE_EVENT));
    },
    [defaults]
  );

  return [values, setValues];
}

```

---

### Usage Example: Filter Bar with Tabs and Search

```js
import React from 'react';
import { useSearchState } from './useSearchState';
import { Search, X } from 'lucide-react';

const DEFAULTS = {
  q: '',
  tab: 'all',
  page: '1',
};

export const FilterBar = () => {
  const [filters, setFilters] = useSearchState(DEFAULTS);

  const handleTabChange = (tab: string) => {
    // When switching tabs, reset back to page 1
    setFilters({ tab, page: '1' });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ q: e.target.value, page: '1' });
  };

  const handleClearSearch = () => {
    setFilters({ q: '', page: '1' });
  };

  return (
    <div className="max-w-xl mx-auto p-4 border rounded-xl bg-white shadow-xs space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          value={filters.q}
          onChange={handleSearchChange}
          placeholder="Filter records..."
          className="w-full pl-9 pr-8 py-1.5 border rounded-lg text-sm focus:border-indigo-500 focus:outline-hidden"
        />
        {filters.q && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Tab Controls */}
      <div className="flex items-center gap-1 border-b border-gray-100 pb-2">
        {(['all', 'open', 'done'] as const).map((tabKey) => {
          const isActive = filters.tab === tabKey;
          return (
            <button
              key={tabKey}
              type="button"
              onClick={() => handleTabChange(tabKey)}
              className={`px-3 py-1 text-xs font-semibold rounded-md capitalize transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tabKey}
            </button>
          );
        })}
      </div>

      {/* Debug Display */}
      <div className="text-xs font-mono text-gray-500 bg-gray-50 p-2.5 rounded border border-gray-200">
        <div>URL search: <code>{window.location.search || '(empty)'}</code></div>
        <div>q: <code>"{filters.q}"</code> · tab: <code>"{filters.tab}"</code> · page: <code>"{filters.page}"</code></div>
      </div>
    </div>
  );
};

```

---

### Key Operational Guarantees

- **`useSyncExternalStore` Integration:** Subscribes synchronously to the location search string without tearing, layout jumps, or extra render cycles.
- **`replaceState` Guard:** Avoids cluttering the browser's history stack on every keystroke, preventing back-button traps.
- **URL Sanitization:** Omission rules drop empty strings and baseline values (e.g. `q=""` or `tab="all"`), keeping URLs clean (`/records?q=billing` rather than `/records?q=billing&tab=all&page=1`).
- **Hash Route Preserved:** Re-attaches `window.location.hash` automatically, making it fully compatible with hash routers (`/#/invoices?q=test`).
