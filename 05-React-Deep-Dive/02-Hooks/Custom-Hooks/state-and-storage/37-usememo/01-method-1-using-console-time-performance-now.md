# Method 1: Using console.time / performance.now()

## Method 1: Using `console.time` / `performance.now()`

The most direct way to measure a specific function's execution time is using `performance.now()` or `console.time()` inside your component or utility functions.

### Example: Benchmarking a Calculation

```js
import React, { useState, useMemo } from 'react';

// Simulated heavy calculation (e.g., sorting/filtering 50,000 items)
function expensiveFilter(items: string[], query: string) {
  // Start timing
  const start = performance.now();

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  // End timing
  const end = performance.now();
  const duration = end - start;

  // Log execution time with visual warning if > 1ms
  if (duration > 1) {
    console.warn(`[Heavy Calc] expensiveFilter took ${duration.toFixed(2)} ms`);
  } else {
    console.log(`[Fast Calc] expensiveFilter took ${duration.toFixed(2)} ms`);
  }

  return filtered;
}

export function FilterList({ items }: { items: string[] }) {
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(0);

  // --- BENCHMARKING WITHOUT useMemo FIRST ---
  // Every time `count` changes, this function runs.
  // Check your browser console to see the execution duration in ms!
  const filteredItems = expensiveFilter(items, query);

  // --- BENCHMARKING WITH useMemo SECOND ---
  /*
  const filteredItems = useMemo(() => {
    return expensiveFilter(items, query);
  }, [items, query]);
  */

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>
        Unrelated Counter: {count}
      </button>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <p>Results: {filteredItems.length}</p>
    </div>
  );
}

```

### How to interpret the logs

1. Click the **Unrelated Counter** button multiple times while watching the DevTools Console.
2. If `expensiveFilter took 0.05 ms`, **do not use `useMemo**`. The memory and dependency-checking overhead of `useMemo` costs more than the calculation itself.
3. If `expensiveFilter took 12.40 ms`, **use `useMemo**`. Re-running a 12ms operation on every render will cause noticeable UI stuttering (12ms eats up almost the entire 16.6ms frame budget for 60fps rendering).

---
