**Title:** Why Your React Loading Spinner Doesn’t Show (Even With `flushSync`)

🚨 **You forced React to update the DOM synchronously. So why is the screen still frozen?**

Imagine you’re exporting a large CSV file in React. You want to show a loading spinner *before* the heavy calculation blocks the main thread, so you reach for `flushSync`:

❌ **The Trap:**

```jsx
import { flushSync } from 'react-dom';

async function handleExport() {
  // Forces React to commit the spinner to the DOM immediately
  flushSync(() => {
    setIsExporting(true);
  });

  // Heavy computation runs before the browser gets a chance to paint!
  const csv = await generateLargeCSV(data);
  downloadCSV(csv);
  setIsExporting(false);
}

```

**Why doesn't the spinner appear?**

Because **updating the DOM** and **painting pixels to the screen** are two completely different steps in the browser lifecycle.

1. **`flushSync` only covers React's commit phase.** It forces React to synchronously insert `<Spinner/>` into the DOM.
2. **Microtasks block the next paint.** When you hit `await` (or run synchronous JS right after), the browser processes the microtask queue *before* moving to its rendering/paint phase.
3. **The main thread locks up.** `generateLargeCSV()` starts executing before the browser ever gets a frame to paint your spinner.

✅ **The Fix: Yield to the Browser's Paint Cycle**

Give the browser a brief breathing room (`requestAnimationFrame` + `setTimeout`, or a `scheduler.yield()` / macrotask) so it can actually paint the committed DOM before the heavy work begins:

```jsx
import { flushSync } from 'react-dom';

// Helper to let the browser paint committed DOM updates
const waitForPaint = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => setTimeout(resolve, 0));
  });

async function handleExport() {
  flushSync(() => {
    setIsExporting(true);
  });

  // Yield to the main thread so the spinner actually renders on screen
  await waitForPaint();

  const csv = await generateLargeCSV(data);
  downloadCSV(csv);
  setIsExporting(false);
}

```

*(Bonus tip: For truly massive CSV exports, move `generateLargeCSV` into a **Web Worker** so the UI never freezes at all!)*

💡 **The Key Takeaway:**

React committing to the DOM !== the browser painting to the screen. Mastering the browser event loop (microtasks vs. rendering frames) saves you from hours of debugging "ghost" UI states.

Have you ever been bitten by the difference between a DOM commit and a browser paint? 👇

# React #JavaScript #FrontendEngineering #WebPerformance #SoftwareEngineering
