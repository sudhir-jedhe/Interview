# React Re Render 5 Context

```js
// This is a React Quiz from BFE.dev

import * as React from "react";
import { useState, memo, createContext, useEffect, useContext } from "react";
import { createRoot } from "react-dom/client";

const MyContext = createContext(0);

function B() {
  const count = useContext(MyContext);
  console.log("B");
  return null;
}

const A = memo(() => {
  console.log("A");
  return <B />;
});

function C() {
  console.log("C");
  return null;
}
function App() {
  const [state, setState] = useState(0);
  useEffect(() => {
    setState((state) => state + 1);
  }, []);
  console.log("App");
  return (
    <MyContext.Provider value={state}>
      <A />
      <C />
    </MyContext.Provider>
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
"App"
"B"
"C"

```

### Step-by-Step Breakdown

**1. Initial Render**

- **`App`** renders with `state = 0` and logs **`"App"`**.
- **`A`** renders on mount and logs **`"A"`**.
- **`B`** renders (consuming `MyContext = 0`) and logs **`"B"`**.
- **`C`** renders and logs **`"C"`**.
- `App`'s `useEffect` queues a state update: `setState(state => state + 1)`.

**2. State Update & Re-render**

- **`App`** re-renders with `state = 1` and logs **`"App"`**.
- **`A`** is wrapped in `React.memo` and has no changed props, so React **skips rendering `A**`.
- **`B`** consumes `MyContext` via `useContext(MyContext)`. Because the context provider's value changed from `0` to `1`, React forces **`B`** to re-render despite its parent `A` being memoized, logging **`"B"`**.
- **`C`** is not memoized and receives a new JSX element reference on `App`'s re-render, so it re-renders and logs **`"C"`**.
