# Question 100: What does flushSync do, and why is it considered a last-resort React API?

### Question 100: What does `flushSync` do, and why is it considered a last-resort React API?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `flushSync(() => { setState(...); })` forces React to synchronously flush queued updates and commit DOM changes immediately before returning, bypassing automatic batching and concurrent scheduling—making it a last-resort escape hatch for imperative browser APIs like `window.print()` or third-party DOM measurements.
- **Detailed Explanation:**
- **Drawbacks:** Breaks batching, blocks the main thread synchronously, can trigger pending `<Suspense>` fallbacks prematurely, and throws warnings if called inside lifecycle methods or Effects.

- **Example:**

```js
import { flushSync } from "react-dom";

function handlePrint() {
  flushSync(() => {
    setIsPrintMode(true); // Forces DOM update synchronously before print dialog opens
  });
  window.print();
}
```

- **Last Resort:** If you find yourself calling `flushSync` for normal React-to-React coordination, refactor your state flow or use `useLayoutEffect` instead.

---
