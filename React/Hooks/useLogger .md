***useLogger .md***

```js
import React from "react";
import useLogger from "./useLogger";
import { useEffect } from "react";

// src/useLogger.js

const useLogger = (componentName, props) => {
    useEffect(() => {
        console.log(`[${componentName}] Mounted with props:`, props);

        return () => {
            console.log(`[${componentName}] Unmounted`);
        };
    }, []); // Runs on mount and unmount

    useEffect(() => {
        console.log(`[${componentName}] Updated with props:`, props);
    }, [props]); // Runs on prop changes
};

export default useLogger;


// src/MyComponent.js

const MyComponent = (props) => {
    useLogger('MyComponent', props);

    return (
        <div>
            <h1>Hello, {props.name}!</h1>
        </div>
    );
};

export default MyComponent;
```

`useLogger` is a development-focused custom React hook that logs a component's core lifecycle transitions—**mount**, **update**, and **unmount**—alongside any provided props or state arguments directly to the browser console. It makes tracking unexpected re-renders, stale closures, or premature unmount/remount cycles straightforward without cluttering components with manual `useEffect` console statements.

### Implementation (Modern `useEffectEvent` — React 19.2+)

Using React's `useEffectEvent` allows the mount/unmount effect to run strictly once (`[]`) while still logging the latest `rest` payload on mount and unmount without adding `rest` to the mount effect's dependency array:

```javascript
import { useEffect, useRef, useEffectEvent } from 'react';

export function useLogger(name, ...rest) {
  const initialMountRef = useRef(true);

  const handleLog = useEffectEvent((event) => {
    console.log(`${name} ${event}:`, rest);
  });

  // Logs on mount and unmount
  useEffect(() => {
    handleLog('mounted');
    return () => handleLog('unmounted');
  }, []);

  // Logs only on subsequent updates (skips the initial mount pass)
  useEffect(() => {
    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }
    handleLog('updated');
  });
}

```

### Standard React 18+ Alternative (Using `useRef`)

For React 18 codebases where `useEffectEvent` is unavailable, storing `rest` in a `useRef` achieves identical mount/unmount isolation and accurate update logging:

```javascript
import { useEffect, useRef } from 'react';

export function useLogger(name, ...rest) {
  const initialMountRef = useRef(true);
  const latestArgsRef = useRef(rest);
  latestArgsRef.current = rest;

  // Logs on mount and unmount
  useEffect(() => {
    console.log(`${name} mounted:`, latestArgsRef.current);
    return () => {
      console.log(`${name} unmounted:`, latestArgsRef.current);
    };
  }, [name]);

  // Logs on every re-render after mount
  useEffect(() => {
    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }
    console.log(`${name} updated:`, rest);
  });
}

```

### Usage Example: Tracing Component Lifecycles

Drop `useLogger` at the top of any component and pass its name followed by the props or state values you want to inspect across renders:

```jsx
import { useState } from 'react';
import { useLogger } from './useLogger';

function ChildCounter({ step }) {
  const [count, setCount] = useState(0);

  // Logs:
  // "ChildCounter mounted: [{ step: 2, count: 0 }]"
  // "ChildCounter updated: [{ step: 2, count: 2 }]"
  // "ChildCounter unmounted: [{ step: 2, count: 2 }]"
  useLogger('ChildCounter', { step, count });

  return (
    <button type="button" onClick={() => setCount((c) => c + step)}>
      Count: {count} (Step: {step})
    </button>
  );
}

export function LifecycleDemo() {
  const [mounted, setMounted] = useState(true);
  const [step, setStep] = useState(1);

  return (
    <div>
      <button type="button" onClick={() => setMounted((m) => !m)}>
        {mounted ? 'Unmount Counter' : 'Mount Counter'}
      </button>
      <button type="button" onClick={() => setStep((s) => s + 1)}>
        Increase Step ({step})
      </button>

      {mounted && <ChildCounter step={step} />}
    </div>
  );
}

```

### Key Caveats & Production Guardrails

* **React 18+ `<StrictMode>` double-logging in development:** Because React Strict Mode intentionally simulates `mount → unmount → mount` on initial render in development, `useLogger` will output `mounted`, `unmounted`, and `mounted` again on initial load—which is actually helpful for verifying that your component's cleanup logic handles remounts cleanly.
* **Production no-op safety:** Console logging inside hot render paths adds overhead and exposes internal state in production builds. Guard the logging logic behind `if (process.env.NODE_ENV !== 'production') return;` (or `import.meta.env.DEV` in Vite) so it becomes a zero-cost no-op in production bundles.
* **No dependency array on the update effect:** Notice the second `useEffect` intentionally omits a dependency array so it fires after *every* committed render—even if a parent re-rendered the component with identical prop values.

| Lifecycle Phase | Trigger                                                     | Logged Output                 |
| --------------- | ----------------------------------------------------------- | ----------------------------- |
| **Mount**       | Component commits to the DOM for the first time             | `<name> mounted: [...rest]`   |
| **Update**      | Component re-renders (due to state, prop, or parent render) | `<name> updated: [...rest]`   |
| **Unmount**     | Component is removed from the DOM                           | `<name> unmounted: [...rest]` |
