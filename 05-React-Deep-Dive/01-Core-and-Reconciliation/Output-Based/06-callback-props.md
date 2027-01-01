# Callback Props

```js
// This is a React Quiz from BFE.dev

import * as React from "react";
import { memo, useState } from "react";
import { createRoot } from "react-dom/client";
import { screen, fireEvent } from "@testing-library/dom";

function _A({ onClick }) {
  console.log("A");
  return (
    <button onClick={onClick} data-testid="button">
      click me
    </button>
  );
}

const A = memo(_A);

function App() {
  console.log("App");
  const [state, setState] = useState(0);
  return (
    <div>
      {state}
      <A
        onClick={() => {
          setState((state) => state + 1);
        }}
      />
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

// click the button
(async function () {
  const button = await screen.findByTestId("button");
  fireEvent.click(button);
})();
```

```text
"App"
"A"
"App"
"A"

```

### Step-by-Step Breakdown

**1. Initial Mount**

- **`App`** renders and logs **`"App"`**.
- **`A`** mounts for the first time and logs **`"A"`**.

**2. Button Click & Re-render**

- Clicking the button invokes `onClick`, calling `setState(state => state + 1)`.
- **`App`** re-renders and logs **`"App"`**.
- During `App`'s re-render, a **new inline arrow function reference** is created for the `onClick` prop: `() => { setState(...) }`.
- Even though `_A` is wrapped with `React.memo`, its prop `onClick` fails the shallow equality check (`prevProps.onClick !== nextProps.onClick`) due to the new function reference.
- Because the prop changed, memoization is skipped, and **`A`** re-renders, logging **`"A"`**.
