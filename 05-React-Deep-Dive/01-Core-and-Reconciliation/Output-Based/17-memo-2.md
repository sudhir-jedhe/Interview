# Memo 2

```js
import * as React from "react";
import { memo, useState } from "react";
import { createRoot } from "react-dom/client";
import { screen, fireEvent } from "@testing-library/dom";

function _B() {
  console.log("B");
  return null;
}

const B = memo(_B);

function _A({ children }) {
  console.log("A");
  return children;
}

const A = memo(_A);

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount((count) => count + 1)}>click me</button>
      <A>
        <B />
      </A>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

(async function () {
  const action = await screen.findByText("click me");
  fireEvent.click(action);
})();
```

```text
"A"
"B"
"A"

```

### Step-by-Step Breakdown

**1. Initial Render**

- **`App`** renders and creates the `<A><B/></A>` element tree.
- **`A`** renders on mount and logs **`"A"`**.
- **`B`** renders on mount (as `children` of `A`) and logs **`"B"`**.

**2. Button Click & Re-render**

- The click triggers `setCount`, causing **`App`** to re-render.
- During `App`'s re-render, JSX evaluates `<A><B/></A>`:
- `<B/>` produces a **brand-new React element object reference** in memory.
- That new element is passed as the `children` prop to `A`: `{ children: <B/> }`.

- **`A`'s memo check:**
- `A` is wrapped with `React.memo`, which performs a shallow comparison of props (`prevProps.children === nextProps.children`).
- Because the `<B/>` object reference is newly created on every `App` render, the shallow check fails (`false`).
- **`A`** re-renders and logs **`"A"`**.

- **`B`'s memo check:**
- `A` returns its `children` (the `<B/>` element).
- `B` is also wrapped with `React.memo`.
- React compares `B`'s previous props (`{}`) with its next props (`{}`). The shallow comparison succeeds (`true`).
- React bails out of re-rendering **`B`**, so `"B"` is **not** logged.
