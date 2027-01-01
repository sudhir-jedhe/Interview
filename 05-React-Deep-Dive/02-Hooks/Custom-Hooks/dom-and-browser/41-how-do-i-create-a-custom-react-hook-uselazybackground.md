# The Custom Hook Implementation

Here is a production-ready custom React hook, `useLazyBackground`, written in TypeScript. It uses `IntersectionObserver` to defer loading the image until the element approaches the viewport, preloads the image off-DOM, and handles smooth transitions, loading states, and error states.

---

### 1. The Custom Hook Implementation

```js
import { useState, useEffect, useRef, CSSProperties } from 'react';

export interface UseLazyBackgroundOptions {
  /** The URL of the high-res image to lazy load */
  src?: string;
  /** Margin around the root. Default loads 200px before reaching viewport. */
  rootMargin?: string;
  /** Percentage of target visibility before triggering. Default: 0 */
  threshold?: number | number[];
}

export interface UseLazyBackgroundResult<T extends HTMLElement> {
  /** Attach this ref to the container DOM element */
  ref: React.RefObject<T | null>;
  /** CSS properties containing the active background-image */
  style: CSSProperties;
  /** Whether the image has fully downloaded and is displaying */
  isLoaded: boolean;
  /** Whether the image download failed */
  isError: boolean;
}

export function useLazyBackground<T extends HTMLElement = HTMLDivElement>({
  src,
  rootMargin = '0px 0px 200px 0px',
  threshold = 0,
}: UseLazyBackgroundOptions): UseLazyBackgroundResult<T> {
  const ref = useRef<T | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    if (!src) return;

    // Reset state if src changes
    setIsLoaded(false);
    setIsError(false);
    setActiveSrc(null);

    const element = ref.current;
    if (!element) return;

    // Fallback for SSR or older browsers without IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setActiveSrc(src);
      setIsLoaded(true);
      return;
    }

    let isCancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 1. Unobserve immediately so it only triggers once
          observer.unobserve(element);

          // 2. Preload image in the background before updating state
          const img = new Image();
          img.src = src;

          img.onload = () => {
            if (!isCancelled) {
              setActiveSrc(src);
              setIsLoaded(true);
            }
          };

          img.onerror = () => {
            if (!isCancelled) {
              setIsError(true);
            }
          };
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(element);

    return () => {
      isCancelled = true;
      observer.disconnect();
    };
  }, [src, rootMargin, threshold]);

  const style: CSSProperties = activeSrc
    ? { backgroundImage: `url("${activeSrc}")` }
    : {};

  return { ref, style, isLoaded, isError };
}

```

---

### 2. Example Usage in a Component

```js
import React from 'react';
import { useLazyBackground } from './useLazyBackground';

interface HeroCardProps {
  title: string;
  imageUrl: string;
}

export function HeroCard({ title, imageUrl }: HeroCardProps) {
  const { ref, style, isLoaded, isError } = useLazyBackground<HTMLDivElement>({
    src: imageUrl,
    rootMargin: '0px 0px 300px 0px', // Fetch 300px early
  });

  return (
    <div
      ref={ref}
      style={style}
      className={`card-container ${isLoaded ? 'loaded' : 'loading'} ${
        isError ? 'error' : ''
      }`}
    >
      <div className="card-overlay">
        <h2>{title}</h2>
        {isError && <span className="badge-error">Failed to load image</span>}
      </div>
    </div>
  );
}

```

---

### 3. Complementary CSS Styles

```css
.card-container {
  min-height: 400px;
  width: 100%;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  /* Fallback placeholder color */
  background-color: #e5e7eb;

  /* Smooth fade-in once the background is populated */
  transition: opacity 0.3s ease-in-out;
}

.card-container.loading {
  opacity: 0.8;
}

.card-container.loaded {
  opacity: 1;
}

.card-container.error {
  background-color: #fee2e2;
}

.card-overlay {
  padding: 24px;
  color: white;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  border-radius: inherit;
  height: 100%;
}
```

---

### Key Architectural Details

- **Preloading via `new Image()`:** Updating the React state directly when the element intersects causes the browser to begin downloading the image, which can result in a blank/white flash while the bytes download. Preloading in an off-screen `Image()` instance ensures `backgroundImage` is set only after the resource is fully available in the browser cache.
- **Race Condition Prevention:** The `isCancelled` flag inside `useEffect` ensures that if a component unmounts while the image is downloading, no state updates fire against an unmounted component.
- **One-time Trigger (`observer.unobserve`):** Unobserving upon the first intersection stops ongoing thread overhead and prevents unnecessary re-renders when the user scrolls back and forth.
- **Configurable `rootMargin`:** Setting a positive margin on the bottom (e.g., `300px`) starts the network request before the user scrolls the element into view, providing a seamless visual experience.

This `useLazyBackground` hook is clean, well-typed, and handles the core lifecycle properly (`observer.unobserve`, off-DOM `new Image()` preloading, `isCancelled` guard, and SSR/legacy fallback).

Before dropping it into a production codebase or interview repo, here are a few subtle edge cases and improvements worth catching:

---

### **1. Subtle Bugs & Edge Cases**

- **No reset when `src` becomes `undefined` / `""`:**

```js
if (!src) return;
```

If a card previously displayed image A and `src` later changes to `undefined`, the early return leaves `activeSrc`, `isLoaded`, and `isError` stuck at their old values. Move the state resets _above_ the `if (!src) return;` guard.

- **`img.onload` / `img.onerror` not cleaned up & `src` order:**
  In the cleanup function, clearing `img.onload = null; img.onerror = null;` prevents holding references to the closure while a slow image download finishes. Also, attaching `onload` and `onerror` **before** setting `img.src = src` avoids a rare race condition in cached/synchronous scenarios.
- **Array `threshold` causes unnecessary observer churn:**
  Because `threshold` is in the `useEffect` dependency array, passing an inline array like `threshold={[0, 0.5]}` recreates the `IntersectionObserver` on every render. Either memoize it internally or document that callers should pass a stable reference / primitive.
- **Missing `import type` / `RefObject` import:**
  `React.RefObject<T null |>` references the global `React` namespace, which can fail under certain strict TypeScript setups (`jsx: "react-jsx"` without global React types). Importing `type RefObject` directly from `'react'` is safer.
- **CSS `url("${activeSrc}")` quoting:**
  If `activeSrc` ever contains an unencoded `"` character, it breaks the CSS string. Escaping quotes (`activeSrc.replace(/"/g, '\\"')`) or using a sanitized URL keeps `backgroundImage` safe.

---

### **2. Quick Upgrades Worth Adding**

- **Placeholder / low-res blur-up support (`placeholderSrc`):** Returning `{ backgroundImage: ... }` with a tiny low-res placeholder until `isLoaded` flips to `true` creates a much smoother UX than a flat grey box.
- **Memoized `style` object:** Currently `const style: CSSProperties = activeSrc ? ... : {};` allocates a new object reference on every render. Wrapping it in `useMemo` keeps referential equality stable if passed to a `React.memo` child.

Rewrite useLazyBackground in TypeScript fixing the empty-src reset bug, attaching onload/onerror before img.src with cleanup, importing RefObject directly, and memoizing the returned style object.

Here is the production-ready rewrite of **`useLazyBackground.ts`** with all four fixes applied:

- **Empty `src` reset fix:** Resets `activeSrc`, `isLoaded`, and `isError` _before_ the `if (!src) return;` guard so clearing a previously loaded image never leaves stale state behind.
- **Safe `Image()` lifecycle:** Attaches `onload` and `onerror` **before** assigning `img.src`, and clears both handlers in the effect cleanup to avoid lingering closure references.
- **Explicit `type RefObject` import:** Imports `RefObject` and `CSSProperties` directly from `'react'` instead of relying on the global `React` namespace.
- **Memoized `style` object & escaped quotes:** Wraps `style` in `useMemo` for referential stability and escapes double quotes inside the URL string.

---

### `useLazyBackground.ts`

```typescript
import {
  useState,
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type RefObject,
} from "react";

export interface UseLazyBackgroundOptions {
  /** The URL of the high-res image to lazy load */
  src?: string;
  /** Margin around the root. Default loads 200px before reaching viewport. */
  rootMargin?: string;
  /**
   * Percentage of target visibility before triggering. Default: 0.
   * Note: If passing an array, memoize it so the observer isn't recreated every render.
   */
  threshold?: number | number[];
}

export interface UseLazyBackgroundResult<T extends HTMLElement> {
  /** Attach this ref to the container DOM element */
  ref: RefObject<T | null>;
  /** Memoized CSS properties containing the active background-image */
  style: CSSProperties;
  /** Whether the image has fully downloaded and is displaying */
  isLoaded: boolean;
  /** Whether the image download failed */
  isError: boolean;
}

export function useLazyBackground<T extends HTMLElement = HTMLDivElement>({
  src,
  rootMargin = "0px 0px 200px 0px",
  threshold = 0,
}: UseLazyBackgroundOptions): UseLazyBackgroundResult<T> {
  const ref = useRef<T | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    // Always reset state first so clearing `src` doesn't leave stale image state
    setIsLoaded(false);
    setIsError(false);
    setActiveSrc(null);

    if (!src) return;

    const element = ref.current;
    if (!element) return;

    // Fallback for SSR or browsers without IntersectionObserver
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setActiveSrc(src);
      setIsLoaded(true);
      return;
    }

    let isCancelled = false;
    let img: HTMLImageElement | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        // 1. Unobserve immediately so it only triggers once
        observer.unobserve(element);

        // 2. Preload image off-DOM; attach handlers BEFORE setting src
        img = new Image();

        img.onload = () => {
          if (!isCancelled) {
            setActiveSrc(src);
            setIsLoaded(true);
          }
        };

        img.onerror = () => {
          if (!isCancelled) {
            setIsError(true);
          }
        };

        img.src = src;
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => {
      isCancelled = true;
      observer.disconnect();

      if (img) {
        img.onload = null;
        img.onerror = null;
        img = null;
      }
    };
  }, [src, rootMargin, threshold]);

  const style = useMemo<CSSProperties>(() => {
    if (!activeSrc) return {};
    const escapedSrc = activeSrc.replace(/"/g, '\\"');
    return { backgroundImage: `url("${escapedSrc}")` };
  }, [activeSrc]);

  return { ref, style, isLoaded, isError };
}
```

Extend this TypeScript useLazyBackground hook with an optional low-res placeholderSrc blur-up background and a manual retry() function for failed image loads.

Here is the extended TypeScript **`useLazyBackground.ts`** hook with **`placeholderSrc` blur-up support** and a **manual `retry()` function** for failed image loads.

### What Was Added

- **`placeholderSrc?: string`:** Displays a low-res placeholder immediately with a CSS `filter: blur(...)` transition until the high-res `src` finishes downloading off-DOM, then swaps cleanly to `src` with `filter: none`.
- **`retry: () => void`:** Uses a memoized `useCallback` that increments a `retryCount` key in the effect dependency array—clearing `isError` and immediately re-triggering the image load without requiring the user to scroll away and back.
- **Stabilized `src` / `placeholderSrc` URL escaping:** Escapes double quotes inside both URL strings before building `backgroundImage`.

---

### `useLazyBackground.ts`

```typescript
import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type CSSProperties,
  type RefObject,
} from "react";

export interface UseLazyBackgroundOptions {
  /** The URL of the high-res image to lazy load */
  src?: string;
  /** Optional low-res placeholder image shown with a blur until `src` loads */
  placeholderSrc?: string;
  /** Margin around the root. Default loads 200px before reaching viewport. */
  rootMargin?: string;
  /**
   * Percentage of target visibility before triggering. Default: 0.
   * Note: If passing an array, memoize it so the observer isn't recreated every render.
   */
  threshold?: number | number[];
}

export interface UseLazyBackgroundResult<T extends HTMLElement> {
  /** Attach this ref to the container DOM element */
  ref: RefObject<T | null>;
  /** Memoized CSS properties containing the active background-image and blur transition */
  style: CSSProperties;
  /** Whether the high-res image has fully downloaded and is displaying */
  isLoaded: boolean;
  /** Whether the high-res image download failed */
  isError: boolean;
  /** Manually retry downloading the high-res image after a failure */
  retry: () => void;
}

function formatBackgroundUrl(url: string): string {
  return `url("${url.replace(/"/g, '\\"')}")`;
}

export function useLazyBackground<T extends HTMLElement = HTMLDivElement>({
  src,
  placeholderSrc,
  rootMargin = "0px 0px 200px 0px",
  threshold = 0,
}: UseLazyBackgroundOptions): UseLazyBackgroundResult<T> {
  const ref = useRef<T | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Track whether the element has already intersected so retry() skips waiting for scroll
  const hasIntersectedRef = useRef<boolean>(false);

  const retry = useCallback(() => {
    if (!src) return;
    setIsError(false);
    setRetryCount((prev) => prev + 1);
  }, [src]);

  // Reset intersection tracker when `src` changes
  useEffect(() => {
    hasIntersectedRef.current = false;
    setRetryCount(0);
  }, [src]);

  useEffect(() => {
    // Always reset state first so clearing `src` doesn't leave stale image state
    setIsLoaded(false);
    setIsError(false);
    setActiveSrc(null);

    if (!src) return;

    const element = ref.current;
    if (!element) return;

    // Fallback for SSR or browsers without IntersectionObserver
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setActiveSrc(src);
      setIsLoaded(true);
      return;
    }

    let isCancelled = false;
    let img: HTMLImageElement | null = null;

    const loadImage = () => {
      img = new Image();

      img.onload = () => {
        if (!isCancelled) {
          setActiveSrc(src);
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isCancelled) {
          setIsError(true);
        }
      };

      img.src = src;
    };

    // If user triggered retry() after it already entered viewport, load immediately
    if (hasIntersectedRef.current) {
      loadImage();
      return () => {
        isCancelled = true;
        if (img) {
          img.onload = null;
          img.onerror = null;
          img = null;
        }
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        hasIntersectedRef.current = true;
        observer.unobserve(element);
        loadImage();
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => {
      isCancelled = true;
      observer.disconnect();

      if (img) {
        img.onload = null;
        img.onerror = null;
        img = null;
      }
    };
  }, [src, rootMargin, threshold, retryCount]);

  const style = useMemo<CSSProperties>(() => {
    if (activeSrc) {
      return {
        backgroundImage: formatBackgroundUrl(activeSrc),
        filter: "none",
        transition: "filter 0.35s ease-out",
      };
    }

    if (placeholderSrc) {
      return {
        backgroundImage: formatBackgroundUrl(placeholderSrc),
        filter: "blur(12px)",
        transition: "filter 0.35s ease-out",
      };
    }

    return {};
  }, [activeSrc, placeholderSrc]);

  return { ref, style, isLoaded, isError, retry };
}
```

---

### Example Usage (`HeroCard.tsx`)

```js
import React from 'react';
import { useLazyBackground } from './useLazyBackground';

interface HeroCardProps {
  title: string;
  imageUrl: string;
  placeholderUrl?: string;
}

export function HeroCard({ title, imageUrl, placeholderUrl }: HeroCardProps) {
  const { ref, style, isLoaded, isError, retry } =
    useLazyBackground<HTMLDivElement>({
      src: imageUrl,
      placeholderSrc: placeholderUrl,
      rootMargin: '0px 0px 300px 0px',
    });

  return (
    <div
      style={{
        overflow: 'hidden', // Clips blurred placeholder edges cleanly
        borderRadius: '12px',
      }}
    >
      <div
        ref={ref}
        style={style}
        className={`card-container ${isLoaded ? 'loaded' : 'loading'} ${
          isError ? 'error' : ''
        }`}
      >
        <div className="card-overlay">
          <h2>{title}</h2>
          {isError && (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span className="badge-error">Failed to load image</span>
              <button type="button" onClick={retry}>
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

```

> **Tip:** Wrapping the blurred element in an `overflow: hidden` container (or scaling it slightly with `transform: scale(1.05)` while blurred) keeps the soft edges of the CSS blur from bleeding outside the rounded card border.

Update useLazyBackground so passing an inline threshold array like [0, 0.5] does not recreate the IntersectionObserver on every render.
To prevent inline `threshold` arrays like `[0, 0.5]` from recreating the `IntersectionObserver` on every render, normalize `threshold` into a **primitive string key** (`thresholdKey`) for the `useEffect` dependency array, and parse/memoize the actual `number | number[]` value from that key.

### How It Works

- `thresholdKey = Array.isArray(threshold) ? threshold.join(',') : String(threshold)` turns `[0, 0.5]` into `"0,0.5"` (a primitive string compared by value, not object identity).
- `stableThreshold` uses `useMemo` keyed only on `thresholdKey`, so passing a fresh `[0, 0.5]` array on every render produces the exact same `stableThreshold` reference unless the actual numbers change.
- The `IntersectionObserver` `useEffect` depends on `stableThreshold` instead of the raw `threshold` prop.

---

### Updated `useLazyBackground.ts`

```typescript
import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type CSSProperties,
  type RefObject,
} from "react";

export interface UseLazyBackgroundOptions {
  /** The URL of the high-res image to lazy load */
  src?: string;
  /** Optional low-res placeholder image shown with a blur until `src` loads */
  placeholderSrc?: string;
  /** Margin around the root. Default loads 200px before reaching viewport. */
  rootMargin?: string;
  /** Percentage of target visibility before triggering. Default: 0. Inline arrays are safe. */
  threshold?: number | number[];
}

export interface UseLazyBackgroundResult<T extends HTMLElement> {
  /** Attach this ref to the container DOM element */
  ref: RefObject<T | null>;
  /** Memoized CSS properties containing the active background-image and blur transition */
  style: CSSProperties;
  /** Whether the high-res image has fully downloaded and is displaying */
  isLoaded: boolean;
  /** Whether the high-res image download failed */
  isError: boolean;
  /** Manually retry downloading the high-res image after a failure */
  retry: () => void;
}

function formatBackgroundUrl(url: string): string {
  return `url("${url.replace(/"/g, '\\"')}")`;
}

export function useLazyBackground<T extends HTMLElement = HTMLDivElement>({
  src,
  placeholderSrc,
  rootMargin = "0px 0px 200px 0px",
  threshold = 0,
}: UseLazyBackgroundOptions): UseLazyBackgroundResult<T> {
  const ref = useRef<T | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Track whether the element has already intersected so retry() skips waiting for scroll
  const hasIntersectedRef = useRef<boolean>(false);

  // Stabilize inline threshold arrays (e.g. [0, 0.5]) by value
  const thresholdKey = Array.isArray(threshold)
    ? threshold.join(",")
    : String(threshold);

  const stableThreshold = useMemo<number | number[]>(() => {
    if (thresholdKey.includes(",")) {
      return thresholdKey.split(",").map(Number);
    }
    return Number(thresholdKey);
  }, [thresholdKey]);

  const retry = useCallback(() => {
    if (!src) return;
    setIsError(false);
    setRetryCount((prev) => prev + 1);
  }, [src]);

  // Reset intersection tracker when `src` changes
  useEffect(() => {
    hasIntersectedRef.current = false;
    setRetryCount(0);
  }, [src]);

  useEffect(() => {
    // Always reset state first so clearing `src` doesn't leave stale image state
    setIsLoaded(false);
    setIsError(false);
    setActiveSrc(null);

    if (!src) return;

    const element = ref.current;
    if (!element) return;

    // Fallback for SSR or browsers without IntersectionObserver
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setActiveSrc(src);
      setIsLoaded(true);
      return;
    }

    let isCancelled = false;
    let img: HTMLImageElement | null = null;

    const loadImage = () => {
      img = new Image();

      img.onload = () => {
        if (!isCancelled) {
          setActiveSrc(src);
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isCancelled) {
          setIsError(true);
        }
      };

      img.src = src;
    };

    // If user triggered retry() after it already entered viewport, load immediately
    if (hasIntersectedRef.current) {
      loadImage();
      return () => {
        isCancelled = true;
        if (img) {
          img.onload = null;
          img.onerror = null;
          img = null;
        }
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        hasIntersectedRef.current = true;
        observer.unobserve(element);
        loadImage();
      },
      { rootMargin, threshold: stableThreshold },
    );

    observer.observe(element);

    return () => {
      isCancelled = true;
      observer.disconnect();

      if (img) {
        img.onload = null;
        img.onerror = null;
        img = null;
      }
    };
  }, [src, rootMargin, stableThreshold, retryCount]);

  const style = useMemo<CSSProperties>(() => {
    if (activeSrc) {
      return {
        backgroundImage: formatBackgroundUrl(activeSrc),
        filter: "none",
        transition: "filter 0.35s ease-out",
      };
    }

    if (placeholderSrc) {
      return {
        backgroundImage: formatBackgroundUrl(placeholderSrc),
        filter: "blur(12px)",
        transition: "filter 0.35s ease-out",
      };
    }

    return {};
  }, [activeSrc, placeholderSrc]);

  return { ref, style, isLoaded, isError, retry };
}
```
