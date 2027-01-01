# Approach 2: Using the Native scrollend Event

## Approach 2: Using the Native `scrollend` Event

Modern browsers (Chrome, Edge, Firefox, Safari 17+) now natively support the `scrollend` event. Since React doesn't yet have an `onScrollEnd` prop in synthetic events, you can attach an event listener directly using a React `ref`.

```js
import React, { useEffect, useRef, useState } from "react";

export function NativeScrollEndExample() {
  const containerRef = (useRef < HTMLDivElement) | (null > null);
  const [scrollStatus, setScrollStatus] = useState("Idle");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const handleScrollStart = () => setScrollStatus("Scrolling...");
    const handleScrollEnd = () => setScrollStatus("Stopped Scrolling!");

    element.addEventListener("scroll", handleScrollStart);
    element.addEventListener("scrollend", handleScrollEnd);

    return () => {
      element.removeEventListener("scroll", handleScrollStart);
      element.removeEventListener("scrollend", handleScrollEnd);
    };
  }, []);

  return (
    <div>
      <h3>Status: {scrollStatus}</h3>
      <div
        ref={containerRef}
        style={{
          height: "250px",
          overflowY: "auto",
          border: "2px solid #38bdf8",
        }}
      >
        <div style={{ height: "800px", padding: "12px" }}>
          Scroll content here...
        </div>
      </div>
    </div>
  );
}
```

---

## Comparison: Which Should You Use?

| Strategy                            | Browser Support         | Accuracy                                | Flexibility                                  |
| ----------------------------------- | ----------------------- | --------------------------------------- | -------------------------------------------- |
| **Debounced `onScroll` (Option 1)** | 100% (All browsers)     | Dependent on custom delay (e.g., 150ms) | Works on window and any scrollable container |
| **Native `scrollend` (Option 2)**   | ~93%+ (Modern Browsers) | Exact native event precision            | Requires `ref` attachment in React           |

> **Recommendation:** For production apps targeting wide browser compatibility, **Option 1 (Debounced Hook)** is the most dependable choice.
