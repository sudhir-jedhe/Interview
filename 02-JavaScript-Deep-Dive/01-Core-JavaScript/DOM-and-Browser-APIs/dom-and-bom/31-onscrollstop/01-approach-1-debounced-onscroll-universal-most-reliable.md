# Approach 1: Debounced onScroll (Universal & Most Reliable)

## Approach 1: Debounced `onScroll` (Universal & Most Reliable)

The standard way to detect when scrolling stops is to trigger a timer every time the user scrolls. Each time a scroll event fires, you clear the existing timer and start a new one. When the user stops scrolling, the final timer finishes executing.

### Reusable Custom Hook: `useScrollStop`

```tsx
import { useEffect, useRef } from "react";

/**
 * Executes a callback when scrolling stops on a container or window.
 * @param callback Function to trigger when scrolling stops
 * @param delay Debounce delay in milliseconds (default: 150ms)
 */
export function useScrollStop(callback: () => void, delay = 150) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleScroll = () => {
    // Clear the active timer on every scroll event
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set a new timer to fire after scrolling pauses
    timeoutRef.current = setTimeout(() => {
      callback();
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return handleScroll;
}
```

### Usage Component Example

```tsx
import React, { useState } from "react";
import { useScrollStop } from "./useScrollStop";

export function ScrollContainer() {
  const [isScrolling, setIsScrolling] = useState(false);

  const handleScrollStop = useScrollStop(() => {
    console.log("User stopped scrolling!");
    setIsScrolling(false);
  }, 200); // 200ms delay

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolling(true);
    handleScrollStop(); // Reset debounce timer
  };

  return (
    <div>
      <div className="status-badge">
        Status: {isScrolling ? "Scrolling..." : "Stopped"}
      </div>

      <div
        onScroll={handleScroll}
        style={{
          height: "300px",
          overflowY: "scroll",
          border: "1px solid #ccc",
        }}
      >
        <div style={{ height: "1000px", padding: "16px" }}>
          Scroll down inside this box...
        </div>
      </div>
    </div>
  );
}
```

---

