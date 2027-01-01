# Method 2: Using React  Component

## Method 2: Using React `<Profiler>` Component

React provides a built-in `<Profiler>` component that measures how long a subtree takes to render and _why_ it rendered.

### Example: Profiling Render Duration

```js
import React, { useState, Profiler, ProfilerOnRenderCallback } from 'react';

// Callback function executed on every render of the profiled subtree
const onRenderCallback: ProfilerOnRenderCallback = (
  id, // The "id" prop of the Profiler tree
  phase, // "mount" (initial render) or "update" (re-render)
  actualDuration, // Time spent rendering the committed update
  baseDuration, // Estimated time to render the entire subtree without memoization
  startTime, // When React began rendering this update
  commitTime // When React committed this update
) => {
  console.log(`[Profiler - ${id}] Phase: ${phase}`);
  console.log(`Actual Duration: ${actualDuration.toFixed(2)} ms`);
  console.log(`Base Duration: ${baseDuration.toFixed(2)} ms`);
};

export function PerformanceTestApp({ items }: { items: string[] }) {
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState('light');

  return (
    <div>
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
        Toggle Theme ({theme})
      </button>

      {/* Wrap the component you want to measure in <Profiler> */}
      <Profiler id="FilteredListSubtree" onRender={onRenderCallback}>
        <DataList items={items} query={query} />
      </Profiler>
    </div>
  );
}

function DataList({ items, query }: { items: string[]; query: string }) {
  // Heavy computation without memoization
  const processedData = items.filter((item) => item.includes(query));

  return (
    <ul>
      {processedData.slice(0, 10).map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

```

---
