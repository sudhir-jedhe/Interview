# React Re Render 4

```js
// This is a React Quiz from BFE.dev

import * as React from "react";
import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function A({ children }) {
  console.log("A");
  const [state, setState] = useState(0);
  useEffect(() => {
    setState((state) => state + 1);
  }, []);
  return children;
}

function B() {
  console.log("B");
  return <C />;
}

function C() {
  console.log("C");
  return null;
}

function D() {
  console.log("D");
  return null;
}

function App() {
  console.log("App");
  return (
    <div>
      <A>
        <B />
      </A>
      <D />
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

```text
"App"
"A"
"B"
"C"
"D"
"A"

```

### Step-by-Step Breakdown

**1. Initial Render Phase**

- **`App`** renders first and logs **`"App"`**.
- React enters **`A`**, which logs **`"A"`** and queues its `useEffect`.
- `A` returns `children` (the `<B/>` element), so React continues down the tree:
- **`B`** renders and logs **`"B"`**, returning `<C/>`.
- **`C`** renders and logs **`"C"`**, returning `null`.

- React renders the sibling component **`D`**, which logs **`"D"`**.

**2. Effect & State Update Phase**

- After the DOM updates, `A`'s `useEffect` runs: `setState(state => state + 1)`.
- This schedules a re-render specifically for component **`A`**.

**3. Re-render Phase (Children Bailout Optimization)**

- **`A`** re-renders and logs **`"A"`**.
- `A` returns `children`, which refers to the exact same React Element object (`<B/>`) created during `App`'s initial render.
- Because `App` did not re-render, the reference to `children` is identical (`prevProps.children === nextProps.children`). React bails out of reconciling/re-rendering **`B`** and its subtree (**`C`**).
- **`D`** is outside `A`'s subtree, so it is unaffected.
