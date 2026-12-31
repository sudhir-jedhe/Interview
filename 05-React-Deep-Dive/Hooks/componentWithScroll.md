`componentWithScroll` typically refers to a **React Higher-Order Component (HOC)** (or wrapper component) that adds scroll-related behavior—such as tracking scroll position, triggering a callback near the bottom for infinite scrolling, or toggling a sticky/shadow state—without duplicating that logic across multiple components.

Here is a clean TypeScript implementation of a `withScroll` HOC (along with how to use it for a `ComponentWithScroll` pattern) and its modern custom-hook alternative.

### 1. Higher-Order Component (`withScroll`)

This wrapper attaches a scroll listener (using `passive: true` for smooth scrolling performance and `requestAnimationFrame` to avoid excessive re-renders) and injects `scrollTop`, `scrollHeight`, `clientHeight`, and `isAtBottom` as props.

```tsx
import React, { useEffect, useState, useRef, ComponentType } from "react";

export interface ScrollProps {
  scrollTop: number;
  isAtBottom: boolean;
}

export function withScroll<P extends object>(
  WrappedComponent: ComponentType<P & ScrollProps>,
  threshold = 50,
) {
  const ComponentWithScroll = (props: Omit<P, keyof ScrollProps>) => {
    const [scrollState, setScrollState] = useState<ScrollProps>({
      scrollTop: 0,
      isAtBottom: false,
    });
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
      const handleScroll = () => {
        if (rafRef.current !== null) return;

        rafRef.current = window.requestAnimationFrame(() => {
          const { scrollTop, scrollHeight, clientHeight } =
            document.documentElement;
          const isAtBottom =
            scrollTop + clientHeight >= scrollHeight - threshold;

          setScrollState({ scrollTop, isAtBottom });
          rafRef.current = null;
        });
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll(); // initialize on mount

      return () => {
        window.removeEventListener("scroll", handleScroll);
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    return <WrappedComponent {...(props as P)} {...scrollState} />;
  };

  ComponentWithScroll.displayName = `withScroll(${
    WrappedComponent.displayName || WrappedComponent.name || "Component"
  })`;

  return ComponentWithScroll;
}
```

### Usage Example

```tsx
interface FeedProps extends ScrollProps {
  title: string;
}

function Feed({ title, scrollTop, isAtBottom }: FeedProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Scroll Y: {Math.round(scrollTop)}px</p>
      {isAtBottom && <p>Reached bottom — load more items...</p>}
    </div>
  );
}

const FeedWithScroll = withScroll(Feed);

// Render:
// <FeedWithScroll title="Activity Feed" />
```

---

### 2. Modern Alternative: Custom Hook (`useScroll`)

In modern React, a custom hook is usually preferred over an HOC because it avoids wrapper nesting, prop-naming collisions, and extra component layers:

```tsx
import { useEffect, useState, useRef } from "react";

export function useScroll(threshold = 50) {
  const [state, setState] = useState({ scrollTop: 0, isAtBottom: false });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        const { scrollTop, scrollHeight, clientHeight } =
          document.documentElement;
        setState({
          scrollTop,
          isAtBottom: scrollTop + clientHeight >= scrollHeight - threshold,
        });
        rafRef.current = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [threshold]);

  return state;
}
```

If you were thinking of a specific `componentWithScroll` pattern (such as scrolling a **specific container `ref`**, **restoring scroll position**, or **infinite scroll with `IntersectionObserver`**), let me know and I can tailor the code to that use case.

# **React HOC –&#x20;**`withScroll`**&#x20;Code Review**

Your implementation is a good example of a **Higher-Order Component (HOC)**. It separates scroll tracking logic from the UI component and injects scroll-related props.

There are a few important improvements worth discussing in a senior React interview.

## **1. How the HOC works**

```typescript
const FeedWithScroll = withScroll(Feed);
```

**withScroll HOC**

Tracks window scroll position

**FeedWithScroll**

Receives injected scroll props

**Feed component**

Displays scroll information

The HOC provides:

- `scrollTop`: Current vertical scroll position.
- `isAtBottom`: Whether the page is near its bottom.
- `threshold`: Distance from the bottom at which the flag becomes true.

## **2. Important improvements**

| Area                    | Recommendation                                       |
| ----------------------- | ---------------------------------------------------- |
| `requestAnimationFrame` | Good for limiting scroll updates                     |
| Passive listener        | Good for scroll performance                          |
| Cleanup                 | Correctly removes listener and cancels pending frame |
| Initial state           | Initialize scroll values on mount                    |
| TypeScript              | Avoid unnecessary prop casting where possible        |
| HOC props               | Prevent consumers from overriding injected props     |
| SSR                     | Guard browser APIs inside effects                    |

One subtle issue: your initial `handleScroll()` schedules an animation frame rather than immediately calculating the state. That's usually fine, but the initial state can briefly be inaccurate.

## **3. Improved TypeScript HOC**

Here is a slightly cleaner version with stronger prop typing:

```typescript
import React, {
  ComponentType,
  useEffect,
  useRef,
  useState,
} from "react";

interface ScrollProps {
  scrollTop: number;
  isAtBottom: boolean;
}

export function withScroll<P extends object>(
  WrappedComponent: ComponentType<P & ScrollProps>,
  threshold = 50
) {
  function ComponentWithScroll(
    props: Omit<P, keyof ScrollProps>
  ) {
    const [scrollState, setScrollState] = useState<ScrollProps>({
      scrollTop: 0,
      isAtBottom: false,
    });

    const rafRef = useRef<number | null>(null);

    useEffect(() => {
      const updateScroll = () => {
        const root = document.documentElement;

        const scrollTop = root.scrollTop;
        const scrollHeight = root.scrollHeight;
        const clientHeight = root.clientHeight;

        setScrollState({
          scrollTop,
          isAtBottom:
            scrollTop + clientHeight >= scrollHeight - threshold,
        });
      };

      const handleScroll = () => {
        if (rafRef.current !== null) return;

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          updateScroll();
        });
      };

      updateScroll();

      window.addEventListener("scroll", handleScroll, {
        passive: true,
      });

      return () => {
        window.removeEventListener("scroll", handleScroll);

        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, []);

    return (
      <WrappedComponent
        {...(props as P)}
        {...scrollState}
      />
    );
  }

  ComponentWithScroll.displayName =
    `withScroll(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;

  return ComponentWithScroll;
}
```

Note: This version assumes `threshold` remains constant for the lifetime of the HOC instance. If it can change dynamically, include it in the effect dependencies.

## **4. HOC vs Custom Hook**

| Feature                 | HOC                        | Custom Hook       |
| ----------------------- | -------------------------- | ----------------- |
| Reusability             | Yes                        | Yes               |
| Wrapper component       | Required                   | Not required      |
| Prop injection          | Yes                        | No                |
| Logic sharing           | Yes                        | Yes               |
| Composition             | Can create nested wrappers | Easier to compose |
| Modern React preference | Less common                | Usually preferred |

**My recommendation:** Use a custom hook for new React applications unless you specifically need a wrapper that injects props into an existing component.

## **5. Senior React interview questions**

1. Why do we use `requestAnimationFrame` in a scroll event handler?
2. What is the purpose of `{ passive: true }`?
3. Why do we need `removeEventListener`?
4. What happens if we don't cancel the pending animation frame?
5. What is the difference between HOC and custom hooks?
6. How do you avoid prop name collisions in HOCs?
7. How would you implement scroll tracking for a specific `div` instead of the window?
8. How would you implement infinite scrolling using `IntersectionObserver`?
9. How would you prevent unnecessary component re-renders during scrolling?
10. How would you support server-side rendering (SSR)?

**Important interview point:** Your HOC demonstrates separation of concerns, reusable logic, lifecycle cleanup, TypeScript generics and performance optimization—all useful topics for a senior React developer discussion.

# **Senior React Interview – HOC & Scroll Handling**

### **1. Why do we use&#x20;**`requestAnimationFrame`**&#x20;in a scroll event handler?**

Scroll events can fire very frequently. Updating React state for every event can cause unnecessary renders.

`requestAnimationFrame` schedules the update for the browser's next animation frame.

```typescript
const rafRef = useRef<number | null>(null);

const handleScroll = () => {
  if (rafRef.current !== null) return;

  rafRef.current = requestAnimationFrame(() => {
    rafRef.current = null;

    setScrollTop(window.scrollY);
  });
};
```

**Benefits:**

- Reduces excessive state updates.
- Coordinates updates with browser rendering.
- Helps keep scrolling smooth.

Note: It doesn't guarantee a fixed number of React renders per second.

### **2. What is the purpose of&#x20;**`{ passive: true }`**?**

It tells the browser that the event handler will not call `preventDefault()`.

```typescript
window.addEventListener("scroll", handleScroll, {
  passive: true,
});
```

**Benefits:**

- Allows the browser to handle scrolling without waiting for a potentially blocking handler.
- Particularly useful for touch and wheel events.
- Communicates that the handler only observes scrolling.

Important: A scroll event itself is not cancelable, so passive mode is less significant for `scroll` than for `wheel` and touch events.

### **3. Why do we need&#x20;**`removeEventListener`**?**

To prevent event listeners from remaining active after the component unmounts or the effect is recreated.

```typescript
useEffect(() => {
  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
```

Without cleanup:

- Old handlers can continue executing.
- Duplicate listeners can accumulate.
- Unnecessary processing can occur.
- Resources may be retained longer than needed.

### **4. What happens if we don't cancel the pending animation frame?**

A scheduled callback may execute even after the component has unmounted.

This can cause unnecessary work and potentially attempt to update state after the component is no longer mounted.

**Correct cleanup:**

```typescript
useEffect(() => {
  const handleScroll = () => {
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setScrollTop(window.scrollY);
    });
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };
}, []);
```

### **5. What is the difference between HOC and custom hooks?**

**HOC (Higher-Order Component)**

A function that accepts a component and returns an enhanced component.

```typescript
const EnhancedComponent = withScroll(MyComponent);
```

**Custom Hook**

A reusable function that shares stateful logic between components.

```typescript
function MyComponent() {
  const { scrollTop, isAtBottom } = useScroll();

  return <div>{scrollTop}</div>;
}
```

| Feature           | HOC         | Custom Hook       |
| ----------------- | ----------- | ----------------- |
| Returns           | Component   | Values/functions  |
| Reusability       | Yes         | Yes               |
| Adds wrapper      | Yes         | No                |
| Injects props     | Yes         | No                |
| Logic sharing     | Yes         | Yes               |
| Modern preference | Less common | Usually preferred |

### **6. How do you avoid prop name collisions in HOCs?**

Use unique prop names or namespaces for injected props.

**Example:**

```typescript
interface ScrollProps {
  scrollInfo: {
    scrollTop: number;
    isAtBottom: boolean;
  };
}
```

HOC:

```typescript
return (
  <WrappedComponent
    {...(props as P)}
    scrollInfo={scrollState}
  />
);
```

Usage:

```typescript
function Feed({ title, scrollInfo }: FeedProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{scrollInfo.scrollTop}</p>
    </div>
  );
}
```

Also:

- Use TypeScript `Omit` to exclude injected props from consumer props.
- Document which props the HOC owns.
- Avoid spreading consumer props after injected props if consumers must not override them.

### **7. How would you implement scroll tracking for a specific&#x20;**`div`**&#x20;instead of the window?**

Use `useRef` to access the scrollable element.

```typescript
import { useEffect, useRef, useState } from "react";

function ScrollContainer() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const handleScroll = () => {
      setScrollTop(element.scrollTop);
    };

    element.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      element.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        height: 200,
        overflowY: "auto",
        border: "1px solid gray",
      }}
    >
      <p>Scroll position: {scrollTop}</p>

      {Array.from({ length: 30 }, (_, i) => (
        <p key={i}>Item {i + 1}</p>
      ))}
    </div>
  );
}

export default ScrollContainer;
```

**Key difference:**

- `window.scrollY` tracks page scrolling.
- `element.scrollTop` tracks a specific container's scrolling.

### **8. How would you implement infinite scrolling using&#x20;**`IntersectionObserver`**?**

`IntersectionObserver` detects when an element enters the visible area.

Instead of continuously listening to scroll events, we observe a sentinel element at the bottom of the list.

```typescript
import { useEffect, useRef, useState } from "react";

function InfiniteList() {
  const [items, setItems] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loading && hasMore) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    const element = sentinelRef.current;

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [loading, hasMore]);

  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      if (!hasMore) return;

      setLoading(true);

      try {
        const response = await fetch(`/api/items?page=${page}`);

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const data: number[] = await response.json();

        if (cancelled) return;

        setItems(prev => [...prev, ...data]);
        setHasMore(data.length > 0);
      } catch (error) {
        if (!cancelled) {
          console.error(error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadItems();

    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <div>
      {items.map(item => (
        <p key={item}>{item}</p>
      ))}

      {loading && <p>Loading...</p>}

      <div ref={sentinelRef} style={{ height: 20 }} />

      {!hasMore && <p>No more items</p>}
    </div>
  );
}
```

**Important production considerations:**

- Prevent duplicate requests.
- Handle API errors and retries.
- Cancel in-flight requests using `AbortController`.
- Handle initial loading and empty responses.
- Consider a manual Load More button as an accessibility alternative.

The example demonstrates the basic approach; a production implementation should also guard against repeated observer notifications and page-request races.

### **9. How would you prevent unnecessary component re-renders during scrolling?**

Use multiple optimization techniques:

**1. Throttle updates with&#x20;**`requestAnimationFrame`**.**

**2. Avoid setting state when the value hasn't changed.**

```typescript
setScrollTop((prev) => {
  const next = window.scrollY;
  return prev === next ? prev : next;
});
```

**3. Use&#x20;**`React.memo`**&#x20;for expensive child components.**

```typescript
const Header = React.memo(function Header() {
  return <h1>My Application</h1>;
});
```

**4. Keep scroll state local** rather than putting rapidly changing values into global context.

**5. Use CSS for purely visual effects** when JavaScript state is unnecessary.

Example:

```css
.header {
  position: sticky;
  top: 0;
}
```

### **10. How would you support server-side rendering (SSR)?**

The server doesn't have browser APIs such as:

- `window`
- `document`
- `requestAnimationFrame`
- `IntersectionObserver`

Therefore, don't access them during component rendering or module initialization.

**Correct approach:**

```typescript
function useScroll() {
  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollTop(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return scrollTop;
}
```

Why does this work?

- Initial render returns `0` on the server.
- Initial client render also returns `0`.
- `useEffect` executes only on the client after mounting.
- Browser APIs are accessed safely inside the effect.

## **Final senior interview revision**

| Topic                   | Remember                                  |
| ----------------------- | ----------------------------------------- |
| `requestAnimationFrame` | Schedule updates with browser rendering   |
| Passive listener        | No `preventDefault()`                     |
| Event cleanup           | Remove registered listeners               |
| RAF cleanup             | Cancel pending frame                      |
| HOC                     | Enhances a component                      |
| Custom Hook             | Shares stateful logic                     |
| Prop collision          | Namespace injected props                  |
| `useRef`                | Access DOM elements                       |
| IntersectionObserver    | Detect visibility                         |
| React.memo              | Skip eligible unnecessary child renders   |
| SSR                     | Access browser APIs inside client effects |

**Most important senior-level distinction:** Use `requestAnimationFrame` for scroll-driven visual updates, `IntersectionObserver` for visibility-based triggers, and a custom hook for reusable scroll logic in modern React.

---

This image compares using a **`scroll` event listener** versus **`IntersectionObserver`** to detect when an element enters the viewport.

### Verbatim Code from the Image

```js
// ❌ Avoid
addEventListener("scroll", (e) => {
  if (isInViewport(el)) callback();
});

// ✅ Best performance
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) callback();
}).observe(el);
```

(Note: The image has a small typo—`IntersetionObserver` instead of `IntersectionObserver`—so make sure to include the `c` in real code.)

---

### Why `IntersectionObserver` Is Better for Performance

- **No main-thread scroll spam:** `scroll` events fire rapidly as the user scrolls, which can cause jank if the handler does heavy work on the main thread.
- **No forced synchronous layout (layout thrashing):** A typical `isInViewport(el)` helper calls `el.getBoundingClientRect()`, which forces the browser to recalculate layout synchronously during scroll. `IntersectionObserver` computes visibility asynchronously off the critical rendering path.
- **Declarative options:** You can configure `root` (a specific scrollable container instead of the viewport), `rootMargin` (e.g., `'200px'` to trigger prefetching before the element is visible), and `threshold` (e.g., `0.5` for 50% visibility) without writing manual math.

---

### Production & Senior-Level Caveats

- **Always iterate over `entries` (don't hardcode `entries[0]`):** If you observe multiple elements with one observer, multiple entries can arrive in the same callback batch. Using `for (const entry of entries)` is safer than assuming `entries[0]` is the only item.
- **Clean up when done:** Store the observer instance and call `observer.disconnect()` on unmount (e.g., in a React `useEffect` cleanup). For one-time triggers (like lazy-loading images or firing an impression event), call `observer.unobserve(entry.target)` right after `callback()`.

```js
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target); // if you only need it once
      }
    }
  },
  { rootMargin: "100px", threshold: 0.1 },
);

observer.observe(el);
```

Would you like a reusable React custom hook (`useInView`) built on `IntersectionObserver` that handles cleanup and options?

It looks like you pasted back the previous message—if you'd like the reusable React `useInView` custom hook built on `IntersectionObserver`, here is a clean TypeScript implementation:

```tsx
import { useEffect, useRef, useState } from "react";

interface UseInViewOptions extends IntersectionObserverInit {
  /** If true, stops observing after the element enters the viewport once. */
  triggerOnce?: boolean;
}

export function useInView<T extends Element = HTMLDivElement>({
  root = null,
  rootMargin = "0px",
  threshold = 0,
  triggerOnce = false,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsInView(false);
          }
        }
      },
      { root, rootMargin, threshold },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [root, rootMargin, threshold, triggerOnce]);

  return { ref, isInView };
}
```

### Usage Example

```tsx
function LazySection() {
  const { ref, isInView } = useInView<HTMLElement>({
    rootMargin: "100px",
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section ref={ref}>
      {isInView ? <p>Visible — content loaded!</p> : <p>Placeholder...</p>}
    </section>
  );
}
```

### Quick Notes

- **Array `threshold` stability:** If you pass an inline array like `threshold: [0, 0.5, 1]`, memoize it or define it outside the component so the `useEffect` doesn't tear down and recreate the observer on every render.
- **SSR safety:** The `typeof IntersectionObserver === 'undefined'` guard keeps it safe during server-side rendering in Next.js or similar frameworks.

If you wanted something else with that snippet—such as adapting it for infinite scroll, sticky headers, or unit testing with Jest/React Testing Library—let me know!

Here is a reusable, TypeScript-based React custom hook called `useInView`, built with `IntersectionObserver`.

It supports:

- Detecting whether an element is visible.
- Configurable `threshold`, `root`, and `rootMargin`.
- Automatic observer cleanup.
- Re-observing when options change.
- Optional one-time observation (`once`).
- SSR compatibility.

## **1. Custom hook:&#x20;**`useInView.ts`

```typescript
import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
}

interface UseInViewResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  inView: boolean;
  entry: IntersectionObserverEntry | null;
}

export function useInView<T extends HTMLElement = HTMLDivElement>({
  root = null,
  rootMargin = "0px",
  threshold = 0,
  once = false,
}: UseInViewOptions = {}): UseInViewResult<T> {
  const ref = useRef<T>(null);

  const [inView, setInView] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // SSR and unsupported browser fallback
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    let observer: IntersectionObserver;

    observer = new IntersectionObserver(
      ([observerEntry]) => {
        setEntry(observerEntry);
        setInView(observerEntry.isIntersecting);

        if (once && observerEntry.isIntersecting) {
          observer.unobserve(element);
        }
      },
      {
        root,
        rootMargin,
        threshold,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [root, rootMargin, threshold, once]);

  return {
    ref,
    inView,
    entry,
  };
}
```

## **2. Basic usage**

```typescript
import { useInView } from "./useInView";

function ProfileCard() {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.5,
  });

  return (
    <div ref={ref}>
      {inView ? (
        <h2>Profile is visible</h2>
      ) : (
        <h2>Waiting to enter viewport...</h2>
      )}
    </div>
  );
}
```

## **3. Lazy loading images**

A practical example: load an image only when the user approaches it.

```typescript
function LazyImage({ src, alt }: {
  src: string;
  alt: string;
}) {
  const { ref, inView } = useInView<HTMLImageElement>({
    rootMargin: "100px",
    once: true,
  });

  return (
    <img
      ref={ref}
      src={inView ? src : undefined}
      alt={alt}
      loading="lazy"
      width="300"
    />
  );
}
```

`rootMargin: "100px"` starts observing the image before it actually enters the viewport.

## **4. Infinite scrolling**

```typescript
function InfiniteList() {
  const { ref, inView } = useInView<HTMLDivElement>({
    rootMargin: "200px",
    once: false,
  });

  useEffect(() => {
    if (inView) {
      console.log("Load next page");
    }
  }, [inView]);

  return (
    <div>
      {/* Render list items */}

      <div ref={ref}>
        Loading trigger
      </div>
    </div>
  );
}
```

In production, combine this with loading and request-in-progress guards to prevent duplicate API calls.

## **5. Understanding the options**

| Option       | Purpose                             | Example                |
| ------------ | ----------------------------------- | ---------------------- |
| `root`       | Container to observe within         | `containerRef.current` |
| `rootMargin` | Expands or shrinks observation area | `"100px"`              |
| `threshold`  | Visibility ratio required           | `0.5`                  |
| `once`       | Stop observing after first entry    | `true`                 |

**Threshold examples:**

- `0`: Element starts intersecting.
- `0.5`: At least 50% intersection.
- `1`: Fully visible.

## **6. Senior-level interview questions**

**Q1. Why use&#x20;**`disconnect()`**&#x20;instead of&#x20;**`unobserve()`**?**

`disconnect()` stops observing all targets associated with that observer. It is useful when cleaning up an observer created for a single hook instance.

**Q2. Why do we use&#x20;**`useRef`**?**

To hold the DOM element reference without causing additional renders when the reference is assigned.

**Q3. Why do we use&#x20;**`useEffect`**?**

Because `IntersectionObserver` is a browser API. We initialize it after the component mounts and clean it up when the effect is recreated or the component unmounts.

**Q4. What is the difference between&#x20;**`rootMargin`**&#x20;and&#x20;**`threshold`**?**

- `rootMargin` changes the effective observation area.
- `threshold` controls the intersection ratio at which callbacks are triggered.

**Q5. How does this hook support SSR?**

It accesses the browser API inside `useEffect`, which doesn't run during server rendering. The initial state is `false`, and the observer starts on the client.

**Q6. What happens if options change?**

React cleans up the previous observer and creates a new observer using the updated options.

**Q7. Can multiple components use this hook?**

Yes. Each hook instance maintains its own ref, state, and observer.

**Q8. What is the difference between&#x20;**`IntersectionObserver`**&#x20;and scroll events?**

| Scroll event                   | IntersectionObserver              |
| ------------------------------ | --------------------------------- |
| Fires during scrolling         | Fires when intersection changes   |
| Often needs throttling         | Browser manages observation       |
| Requires position calculations | Provides intersection information |
| Useful for scroll position     | Useful for visibility detection   |

**Senior interview takeaway:** `useInView` is a reusable abstraction for lazy loading, infinite scrolling, animations, analytics visibility tracking, and deferred component rendering.
