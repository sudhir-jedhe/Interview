# Usestate

````js

import * as React from "react";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { screen, fireEvent } from "@testing-library/dom";

function A() {
  console.log('render A')
  return null
}

function App() {
  const [_state, setState] = useState(false)
  console.log('render App')
  return <div>
    <button onClick={() => {
      console.log('click')
      setState(true)
    }}>click me</button>
    <A />
  </div>
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

(async function () {
  const action = await screen.findByText("click me");
  fireEvent.click(action);
  await wait(100);
  fireEvent.click(action);
  await wait(100);
  fireEvent.click(action);
})();

function wait(duration = 100) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}




    ```

    ```text
"render App"
"render A"
"click"
"render App"
"render A"
"click"
"click"

````

### Step-by-Step Breakdown

**1. Initial Mount**

- **`App`** renders first: logs **`"render App"`**.
- Child component **`A`** renders: logs **`"render A"`**.

**2. First Click (`_state` changes from `false` to `true`)**

- The click handler executes: logs **`"click"`**.
- `setState(true)` updates the state to a new value (`false` $\to$ `true`), queuing a re-render.
- **`App`** re-renders: logs **`"render App"`**.
- Since `A` is not memoized, **`A`** re-renders: logs **`"render A"`**.

**3. Second Click (`_state` remains `true`)**

- The click handler executes: logs **`"click"`**.
- `setState(true)` is called with the identical value (`true`).
- React's eager state bailout checks `Object.is(prevState, nextState)`. Because the state hasn't changed and no other updates are pending, React skips scheduling a render entirely.

**4. Third Click (`_state` remains `true`)**

- The click handler executes: logs **`"click"`**.
- React again bails out eagerly without triggering any component re-renders.
