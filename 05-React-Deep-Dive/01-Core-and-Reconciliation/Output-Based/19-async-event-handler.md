# Async Event Handler

````js
// This is a React Quiz from BFE.dev

import * as React from 'react'
import { useState } from 'react'
import { createRoot } from "react-dom/client";
import { screen, fireEvent } from "@testing-library/dom"

function App() {
  const [state, setState] = useState(0)
  const increment = () => {
    setTimeout(() => {
      setState(state + 1)
    }, 100)
  }
  console.log(state)
  return <div>
    <button onClick={increment}>click me</button>
  </div>
}

const root = createRoot(document.getElementById('root'))
root.render(<App/>)

;(async () => {
  const action = await screen.findByText('click me')
  // click the button twice
  fireEvent.click(action)
  await wait(50);
  fireEvent.click(action)
  await wait(50);
})()

function wait(duration = 100) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}





    ```
```text
0
1

````

### Step-by-Step Breakdown

**1. Initial Render (`state = 0`)**

- `App` renders on mount with `state = 0`.
- `console.log(state)` logs **`0`**.

**2. First Click ($t = 0\text{ ms}$)**

- `increment` executes, capturing `state = 0` via closure.
- It schedules `setTimeout(() => setState(0 + 1), 100)` to execute at $t \approx 100\text{ ms}$.

**3. Second Click ($t = 50\text{ ms}$)**

- After waiting $50\text{ ms}$, the component has not re-rendered yet.
- `increment` executes again, still closing over the initial render where `state = 0`.
- It schedules another `setTimeout(() => setState(0 + 1), 100)` to execute at $t \approx 150\text{ ms}$.

**4. First Timeout Fires ($t \approx 100\text{ ms}$)**

- `setState(1)` is called, updating the state from `0` to `1`.
- `App` re-renders and `console.log(state)` logs **`1`**.

**5. Second Timeout Fires ($t \approx 150\text{ ms}$)**

- `setState(1)` is called again.
- React compares the incoming value (`1`) to the current state (`1`) using `Object.is`. Because the value is identical, React **bails out** and skips re-rendering.
