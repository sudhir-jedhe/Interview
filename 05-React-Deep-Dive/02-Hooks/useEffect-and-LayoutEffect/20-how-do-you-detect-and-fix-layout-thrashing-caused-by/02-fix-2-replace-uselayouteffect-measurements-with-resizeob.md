# Fix 2: Replace useLayoutEffect Measurements with ResizeObserver

#### Fix 2: Replace `useLayoutEffect` Measurements with `ResizeObserver`

Instead of synchronously measuring the DOM in the render/commit pipeline, use `ResizeObserver`. It delivers size changes asynchronously at the start of the next frame, completely avoiding layout thrashing.

```js
import { useState, useRef, useEffect } from 'react';

export function ResponsiveCard({ children }: { children: React.ReactNode }) {
  const [width, setWidth] = useState<number>(0);
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    // ResizeObserver batches measurements natively without forced synchronous reflow
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // Use contentBoxSize / borderBoxSize provided directly by the entry
        setWidth(entry.contentRect.width);
      }
    });

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={width > 500 ? 'wide-layout' : 'compact-layout'}>
      {children}
    </div>
  );
}

```

---
