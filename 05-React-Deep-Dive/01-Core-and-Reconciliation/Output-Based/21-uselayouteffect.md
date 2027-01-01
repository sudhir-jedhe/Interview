# Uselayouteffect

```js
// This is a React Quiz from BFE.dev

import * as React from "react";
import { useState, useEffect, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";

function App() {
  console.log("App");
  const [state, setState] = useState(0);
  useEffect(() => {
    setState((state) => state + 1);
  }, []);

  useEffect(() => {
    console.log("useEffect 1");
    return () => {
      console.log("useEffect 1 cleanup");
    };
  }, [state]);

  useEffect(() => {
    console.log("useEffect 2");
    return () => {
      console.log("useEffect 2 cleanup");
    };
  }, [state]);

  useLayoutEffect(() => {
    console.log("useLayoutEffect");
    return () => {
      console.log("useLayoutEffect cleanup");
    };
  }, [state]);

  return null;
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

```text
"App"
"useLayoutEffect"
"useEffect 1"
"useEffect 2"
"App"
"useLayoutEffect cleanup"
"useLayoutEffect"
"useEffect 1 cleanup"
"useEffect 2 cleanup"
"useEffect 1"
"useEffect 2"

```

### Step-by-Step Breakdown

**1. Initial Render (`state = 0`)**

- **`App`** renders and logs **`"App"`**.
- **Layout Phase:** `useLayoutEffect` runs synchronously before the browser paints, logging **`"useLayoutEffect"`**.
- **Passive Effects Phase:** `useEffect` callbacks run after the browser paints in the order they were registered:

1. The first `useEffect` runs `setState(state => state + 1)`, queuing an update to `1`.
2. The second `useEffect` logs **`"useEffect 1"`**.
3. The third `useEffect` logs **`"useEffect 2"`**.

**2. Re-render (`state = 1`)**

- **`App`** re-renders and logs **`"App"`**.
- **Layout Phase:**

1. Previous layout effect cleanup runs: **`"useLayoutEffect cleanup"`**.
2. New layout effect runs: **`"useLayoutEffect"`**.

- **Passive Effects Phase:**

1. All previous effect cleanups run first: **`"useEffect 1 cleanup"`**, then **`"useEffect 2 cleanup"`**.
2. New effect callbacks run: **`"useEffect 1"`**, then **`"useEffect 2"`**.
