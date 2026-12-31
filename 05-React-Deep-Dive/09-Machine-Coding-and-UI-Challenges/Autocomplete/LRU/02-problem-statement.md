For a **Frontend System Design interview**, **Autocomplete Search + LRU Cache** is one of the most common React design questions.

***

# Problem Statement

Build a search autocomplete that:

```text
User Types

"r"
"re"
"rea"
"reac"
"react"
```

Requirements:

✅ Debounce API calls\
✅ Prevent duplicate requests\
✅ Cache previous searches\
✅ Limit memory usage\
✅ Fast lookup O(1)\
✅ Evict old entries automatically

This is where **LRU (Least Recently Used) Cache** comes in.

***

# Architecture

```text
 ┌──────────┐
 │ SearchBox│
 └────┬─────┘
      │
      ▼
 ┌──────────────┐
 │ Debounce     │
 └────┬─────────┘
      │
      ▼
 ┌──────────────┐
 │ LRU Cache    │
 └────┬─────────┘
      │ Cache Hit?
      │
┌─────┴──────┐
│            │
YES         NO
│            │
▼            ▼
Return     API Call
Results      │
             ▼
        Store in Cache
```

***

# Step 1: LRU Cache Implementation

A Map gives us:

```js
get -> O(1)
set -> O(1)
delete -> O(1)
```

### LRUCache.ts

```ts
export class LRUCache<K, V> {
  private capacity: number;
  private cache: Map<K, V>;

  constructor(capacity = 10) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) {
      return undefined;
    }

    const value = this.cache.get(key)!;

    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  set(key: K, value: V) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    this.cache.set(key, value);

    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;

      this.cache.delete(oldestKey);
    }
  }

  has(key: K) {
    return this.cache.has(key);
  }

  clear() {
    this.cache.clear();
  }

  size() {
    return this.cache.size;
  }
}
```

***

# Step 2: Create Singleton Cache

```ts
import { LRUCache } from "./LRUCache";

export const searchCache =
  new LRUCache<string, any[]>(20);
```

***

# Step 3: Debounce Hook

```ts
import { useEffect, useState } from "react";

export function useDebounce<T>(
  value: T,
  delay = 500
) {
  const [debounced, setDebounced] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

***

# Step 4: API Layer

```ts
export async function searchUsers(
  query: string
) {
  const response = await fetch(
    `/api/users?search=${query}`
  );

  return response.json();
}
```

***

# Step 5: Autocomplete Component

```tsx
import { useEffect, useState } from "react";
import { searchCache } from "./cache";
import { useDebounce } from "./useDebounce";
import { searchUsers } from "./api";

function AutoComplete() {
  const [query, setQuery] =
    useState("");

  const [results, setResults] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const debouncedQuery =
    useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      /*
       * CACHE HIT
       */
      const cached =
        searchCache.get(
          debouncedQuery
        );

      if (cached) {
        console.log(
          "CACHE HIT:",
          debouncedQuery
        );

        setResults(cached);
        return;
      }

      /*
       * API CALL
       */
      console.log(
        "CACHE MISS:",
        debouncedQuery
      );

      setLoading(true);

      try {
        const data =
          await searchUsers(
            debouncedQuery
          );

        searchCache.set(
          debouncedQuery,
          data
        );

        setResults(data);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [debouncedQuery]);

  return (
    <div>
      <input
        placeholder="Search..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      {loading && (
        <p>Loading...</p>
      )}

      <ul>
        {results.map((item) => (
          <li key={item.id}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AutoComplete;
```

***

# Production Improvements

## 1. TTL Cache

Invalidate entries after 5 minutes.

```ts
{
   data: result,
   timestamp: Date.now()
}
```

Check:

```ts
Date.now() - timestamp >
5 * 60 * 1000
```

***

## 2. Request Deduplication

Avoid:

```text
react
react
react
react
```

making 4 calls.

```ts
const pendingRequests =
 new Map();
```

```ts
if (pendingRequests.has(query)) {
   return pendingRequests.get(query);
}
```

***

## 3. Abort Previous Request

```ts
const controller =
 new AbortController();
```

```ts
return () => {
  controller.abort();
};
```

Prevents race conditions.

***

## 4. Prefetch Next Queries

If user searches:

```text
react
```

Prefetch:

```text
reactjs
react native
react hooks
```

and store them.

***

# Interview Discussion Points

When asked **"How would you design Google-style autocomplete?"**, mention:

### Performance

* Debouncing
* LRU Cache
* Virtualised list (`react-window`)
* Memoization

### Network

* Request deduplication
* Cancellation (`AbortController`)
* Retry mechanism

### UX

* Keyboard navigation
* Highlight matched text
* Loading state
* Empty state

### Accessibility

role="combobox"role="listbox"role="option"aria-expandedaria-activedescendant![Visualization]

### Scalability

```text
User Input
    ↓
Debounce
    ↓
LRU Cache
    ↓
API Gateway
    ↓
Elastic Search
```

This combination of **Debounce + LRU Cache + Request Deduplication + AbortController** is typically what interviewers expect from a **Senior React Developer / Frontend Lead** when discussing an Autocomplete Search component.
