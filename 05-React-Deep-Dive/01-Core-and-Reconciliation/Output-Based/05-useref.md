# Useref

```js
// This is a React Quiz from BFE.dev

import * as React from "react";
import { useRef, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const ref = useRef(null);
  const [state, setState] = useState(1);

  useEffect(() => {
    setState(2);
  }, []);

  console.log(ref.current?.textContent);

  return (
    <div>
      <div ref={state === 1 ? ref : null}>1</div>
      <div ref={state === 2 ? ref : null}>2</div>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

```text
undefined
"1"

```

### Step-by-Step Breakdown

**1. Initial Render (`state = 1`)**

- `ref` is initialized to `{ current: null }`.
- During the render phase, `console.log(ref.current?.textContent)` runs before the DOM is created/attached, logging **`undefined`**.
- In the commit phase, React attaches the first `<div>1</div>` DOM node to `ref.current`.
- `useEffect` runs on mount and triggers `setState(2)`.

**2. Re-render (`state = 2`)**

- The component function executes again.
- At this point in the render phase, the DOM hasn't been committed yet, so `ref.current` still points to the previous DOM node (`<div>1</div>`).
- `console.log(ref.current?.textContent)` reads from the existing reference and logs **`"1"`**.
- In the subsequent commit phase, React detaches `ref` from the first `<div>` and attaches it to the second `<div>2</div>` DOM node.
