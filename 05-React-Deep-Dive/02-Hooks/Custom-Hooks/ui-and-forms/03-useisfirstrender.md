# Implementation

`useIsFirstRender` is a lightweight custom React hook that returns `true` during a component's initial mount render and `false` on every subsequent re-render. It uses `useRef` so flipping the flag after the first render does not trigger an extra re-render cycle.

### Implementation

```javascript
import { useRef } from "react";

export function useIsFirstRender() {
  const isFirst = useRef(true);

  if (isFirst.current) {
    isFirst.current = false;
    return true;
  }

  return isFirst.current;
}
```

_(Note: Because `isFirst.current` is flipped immediately on first read, any subsequent render sees `false`. If you are running React 18+ `<StrictMode>` in development—which intentionally invokes component bodies twice on mount—updating the ref inside `useEffect` keeps both initial render passes consistent as `true` before flipping to `false` on the second committed render.)_

### Strict-Mode-Safe Implementation

```javascript
import { useRef, useEffect } from "react";

export function useIsFirstRender() {
  const isFirst = useRef(true);

  useEffect(() => {
    isFirst.current = false;
  }, []);

  return isFirst.current;
}
```

### Usage Example

`useIsFirstRender` is commonly paired with `useEffect` to skip running an effect on mount (effectively creating a `componentDidUpdate`-style hook) or to apply initial entrance animations only once:

```js
import { useState, useEffect } from "react";
import { useIsFirstRender } from "./useIsFirstRender";

function SearchFilter({ query }) {
  const isFirstRender = useIsFirstRender();
  const [statusMessage, setStatusMessage] = useState("Ready");

  useEffect(() => {
    // Skip analytics tracking on initial mount; only log actual query updates
    if (isFirstRender) return;

    setStatusMessage(`Updated search filter to "${query}"`);
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <p>Is first render: {isFirstRender ? "Yes" : "No"}</p>
      <p>{statusMessage}</p>
    </div>
  );
}
```

### Comparison of the Two Variants

| Variant                             | Render-Body Flip (`if (isFirst.current)`)              | Effect Flip (`useEffect(..., [])`)            |
| ----------------------------------- | ------------------------------------------------------ | --------------------------------------------- |
| **Extra re-renders**                | None (`useRef` mutation is silent)                     | None (`useRef` mutation is silent)            |
| **React `<StrictMode>` behavior**   | Pass 1 returns `true`, Pass 2 returns `false` on mount | Both Pass 1 and Pass 2 return `true` on mount |
| **Multiple calls in one component** | Safe (each call gets its own ref)                      | Safe (each call gets its own ref)             |
