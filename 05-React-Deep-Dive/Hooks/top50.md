### Package Structure

```text
react-use-kit/
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── src/
│   └── index.ts
└── tests/
    └── hooks.test.tsx

```

#### `package.json`

```json
{
  "name": "react-use-kit",
  "version": "1.0.0",
  "description": "Production-ready, SSR-safe, TypeScript React custom hooks library",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts --clean",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "jsdom": "^25.0.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tsup": "^8.3.5",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}

```

#### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "declaration": true,
    "esModuleInterop": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src", "tests"]
}

```

#### `vitest.config.ts`

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
  },
});

```

---

### Complete Refactored Hooks Library (`src/index.ts`)

All 50 hooks below include browser-safe timer types (`ReturnType<typeof setTimeout>`), Next.js SSR hydration guards, cross-tab storage synchronization, callback refs for conditionally mounted DOM nodes, stacked scroll-lock reference counting, and Strict Mode compatibility.

```ts
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  RefObject,
} from 'react';

const isBrowser = typeof window !== 'undefined';
const useIsomorphicLayoutEffect = isBrowser ? useLayoutEffect : useEffect;

// ============================================================================
// 1. useBattery
// ============================================================================
export interface BatteryState {
  supported: boolean;
  loading: boolean;
  level: number | null;
  charging: boolean | null;
  chargingTime: number | null;
  dischargingTime: number | null;
}

export function useBattery(): BatteryState {
  const [state, setState] = useState<BatteryState>({
    supported: true,
    loading: true,
    level: null,
    charging: null,
    chargingTime: null,
    dischargingTime: null,
  });

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('getBattery' in navigator)) {
      setState((prev) => ({ ...prev, supported: false, loading: false }));
      return;
    }

    let isMounted = true;
    let battery: any = null;

    const updateBatteryInfo = () => {
      if (!isMounted || !battery) return;
      setState({
        supported: true,
        loading: false,
        level: battery.level,
        charging: battery.charging,
        chargingTime: battery.chargingTime,
        dischargingTime: battery.dischargingTime,
      });
    };

    (navigator as any)
      .getBattery()
      .then((b: any) => {
        if (!isMounted) return;
        battery = b;
        updateBatteryInfo();

        b.addEventListener('chargingchange', updateBatteryInfo);
        b.addEventListener('levelchange', updateBatteryInfo);
        b.addEventListener('chargingtimechange', updateBatteryInfo);
        b.addEventListener('dischargingtimechange', updateBatteryInfo);
      })
      .catch(() => {
        if (isMounted) {
          setState((prev) => ({ ...prev, supported: false, loading: false }));
        }
      });

    return () => {
      isMounted = false;
      if (battery) {
        battery.removeEventListener('chargingchange', updateBatteryInfo);
        battery.removeEventListener('levelchange', updateBatteryInfo);
        battery.removeEventListener('chargingtimechange', updateBatteryInfo);
        battery.removeEventListener('dischargingtimechange', updateBatteryInfo);
      }
    };
  }, []);

  return state;
}

// ============================================================================
// 2. useClickAway
// ============================================================================
export function useClickAway<T extends HTMLElement>(
  cb: (event: PointerEvent) => void
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const savedCb = useRef(cb);

  useEffect(() => {
    savedCb.current = cb;
  }, [cb]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handler = (event: PointerEvent) => {
      const el = ref.current;
      if (!el) return;

      const path = event.composedPath ? event.composedPath() : [];
      const isInside =
        path.length > 0
          ? path.includes(el)
          : el.contains(event.target as Node);

      if (!isInside) {
        savedCb.current(event);
      }
    };

    document.addEventListener('pointerdown', handler);
    return () => {
      document.removeEventListener('pointerdown', handler);
    };
  }, []);

  return ref;
}

// ============================================================================
// 3. useCopyToClipboard
// ============================================================================
export function useCopyToClipboard(): [
  string | null,
  (text: string) => Promise<boolean>
] {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = useCallback(async (text: string) => {
    if (typeof navigator === 'undefined' || !navigator?.clipboard) {
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      return true;
    } catch {
      setCopiedText(null);
      return false;
    }
  }, []);

  return [copiedText, copy];
}

// ============================================================================
// 4. useCounter
// ============================================================================
export interface CounterOptions {
  min?: number;
  max?: number;
}

const clampValue = (val: number, min?: number, max?: number) => {
  let result = val;
  if (min !== undefined) result = Math.max(result, min);
  if (max !== undefined) result = Math.min(result, max);
  return result;
};

export function useCounter(initialValue = 0, options: CounterOptions = {}) {
  const { min, max } = options;
  const [count, setCount] = useState(() => clampValue(initialValue, min, max));

  const increment = useCallback(() => {
    setCount((c) => clampValue(c + 1, min, max));
  }, [min, max]);

  const decrement = useCallback(() => {
    setCount((c) => clampValue(c - 1, min, max));
  }, [min, max]);

  const reset = useCallback(() => {
    setCount(clampValue(initialValue, min, max));
  }, [initialValue, min, max]);

  const set = useCallback(
    (value: number | ((prev: number) => number)) => {
      setCount((prev) => {
        const next = typeof value === 'function' ? value(prev) : value;
        return clampValue(next, min, max);
      });
    },
    [min, max]
  );

  return [count, { increment, decrement, reset, set }] as const;
}

// ============================================================================
// 5. useDebounce
// ============================================================================
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// ============================================================================
// 6. useDefault
// ============================================================================
export function useDefault<T>(initialValue: T, defaultValue: T) {
  const [state, setState] = useState<T | null | undefined>(initialValue);
  const value = state ?? defaultValue;
  return [value, setState] as const;
}

// ============================================================================
// 7. useDocumentTitle
// ============================================================================
export function useDocumentTitle(title: string, restoreOnUnmount = false) {
  const defaultTitle = useRef(
    typeof document !== 'undefined' ? document.title : ''
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    const original = defaultTitle.current;
    return () => {
      if (restoreOnUnmount && typeof document !== 'undefined') {
        document.title = original;
      }
    };
  }, [restoreOnUnmount]);
}

// ============================================================================
// 8. useFavicon
// ============================================================================
export function useFavicon(href: string) {
  useEffect(() => {
    if (!href || typeof document === 'undefined') return;
    let link: HTMLLinkElement | null =
      document.querySelector("link[rel*='icon']");

    if (!link) {
      link = document.createElement('link');
      link.rel = 'shortcut icon';
      document.head.appendChild(link);
    }

    link.href = href;
  }, [href]);
}

// ============================================================================
// 9. useGeolocation
// ============================================================================
export interface GeolocationState {
  loading: boolean;
  accuracy: number | null;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  latitude: number | null;
  longitude: number | null;
  speed: number | null;
  timestamp: number | null;
  error: GeolocationPositionError | null;
}

export function useGeolocation(options?: PositionOptions): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    loading: true,
    accuracy: null,
    altitude: null,
    altitudeAccuracy: null,
    heading: null,
    latitude: null,
    longitude: null,
    speed: null,
    timestamp: null,
    error: null,
  });

  const enableHighAccuracy = options?.enableHighAccuracy;
  const maximumAge = options?.maximumAge;
  const timeout = options?.timeout;

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setState((s) => ({
        ...s,
        loading: false,
        error: {
          code: 0,
          message: 'Geolocation not supported',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        },
      }));
      return;
    }

    const onSuccess = (pos: GeolocationPosition) => {
      setState({
        loading: false,
        accuracy: pos.coords.accuracy,
        altitude: pos.coords.altitude,
        altitudeAccuracy: pos.coords.altitudeAccuracy,
        heading: pos.coords.heading,
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        speed: pos.coords.speed,
        timestamp: pos.timestamp,
        error: null,
      });
    };

    const onError = (error: GeolocationPositionError) => {
      setState((s) => ({ ...s, loading: false, error }));
    };

    const watcher = navigator.geolocation.watchPosition(onSuccess, onError, {
      enableHighAccuracy,
      maximumAge,
      timeout,
    });

    return () => navigator.geolocation.clearWatch(watcher);
  }, [enableHighAccuracy, maximumAge, timeout]);

  return state;
}

// ============================================================================
// 10. useHistoryState
// ============================================================================
export function useHistoryState<T>(initialPresent: T) {
  const [state, setState] = useState({
    past: [] as T[],
    present: initialPresent,
    future: [] as T[],
  });

  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;

  const undo = useCallback(() => {
    setState((s) => {
      if (s.past.length === 0) return s;
      const previous = s.past[s.past.length - 1];
      const newPast = s.past.slice(0, s.past.length - 1);
      return {
        past: newPast,
        present: previous,
        future: [s.present, ...s.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((s) => {
      if (s.future.length === 0) return s;
      const next = s.future[0];
      const newFuture = s.future.slice(1);
      return {
        past: [...s.past, s.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const set = useCallback((newPresent: T | ((prev: T) => T)) => {
    setState((s) => {
      const resolved =
        typeof newPresent === 'function'
          ? (newPresent as (prev: T) => T)(s.present)
          : newPresent;
      return {
        past: [...s.past, s.present],
        present: resolved,
        future: [],
      };
    });
  }, []);

  const clear = useCallback(() => {
    setState({
      past: [],
      present: initialPresent,
      future: [],
    });
  }, [initialPresent]);

  return [
    state.present,
    set,
    { undo, redo, canUndo, canRedo, clear, history: state },
  ] as const;
}

// ============================================================================
// 11. useHover (Callback-ref based for conditional mounting)
// ============================================================================
export function useHover<T extends HTMLElement>(): [
  (node: T | null) => void,
  boolean
] {
  const [value, setValue] = useState(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  const ref = useCallback((node: T | null) => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }

    if (!node) {
      setValue(false);
      return;
    }

    const handleMouseEnter = () => setValue(true);
    const handleMouseLeave = () => setValue(false);

    node.addEventListener('mouseenter', handleMouseEnter);
    node.addEventListener('mouseleave', handleMouseLeave);

    cleanupRef.current = () => {
      node.removeEventListener('mouseenter', handleMouseEnter);
      node.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return [ref, value];
}

// ============================================================================
// 12. useIdle
// ============================================================================
export function useIdle(ms = 60000): boolean {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!isBrowser) return;
    let timeoutId: ReturnType<typeof setTimeout>;

    const handleActivity = () => {
      setIdle(false);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setIdle(true), ms);
    };

    const events: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'touchstart',
      'scroll',
    ];
    events.forEach((e) =>
      window.addEventListener(e, handleActivity, { passive: true })
    );

    timeoutId = setTimeout(() => setIdle(true), ms);

    return () => {
      events.forEach((e) => window.removeEventListener(e, handleActivity));
      clearTimeout(timeoutId);
    };
  }, [ms]);

  return idle;
}

// ============================================================================
// 13. useIntersectionObserver (Callback-ref based for conditional mounting)
// ============================================================================
export function useIntersectionObserver<T extends HTMLElement>(
  options?: IntersectionObserverInit
): [(node: T | null) => void, IntersectionObserverEntry | null] {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [node, setNode] = useState<T | null>(null);

  useEffect(() => {
    if (!node || typeof IntersectionObserver === 'undefined') {
      setEntry(null);
      return;
    }

    const observer = new IntersectionObserver(([e]) => setEntry(e), options);
    observer.observe(node);

    return () => observer.disconnect();
  }, [node, options?.root, options?.rootMargin, options?.threshold]);

  return [setNode, entry];
}

// ============================================================================
// 14. useIsClient
// ============================================================================
export function useIsClient(): boolean {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

// ============================================================================
// 15. useIsFirstRender (React 18/19 Strict Mode safe)
// ============================================================================
export function useIsFirstRender(): boolean {
  const isFirst = useRef(true);

  useEffect(() => {
    isFirst.current = false;
  }, []);

  return isFirst.current;
}

// ============================================================================
// 16. useList
// ============================================================================
export function useList<T>(defaultList: T[] = []) {
  const [list, setList] = useState<T[]>(defaultList);

  const set = useCallback((newList: T[]) => setList(newList), []);
  const push = useCallback(
    (...elements: T[]) => setList((l) => [...l, ...elements]),
    []
  );
  const updateAt = useCallback((index: number, element: T) => {
    setList((l) => [...l.slice(0, index), element, ...l.slice(index + 1)]);
  }, []);
  const removeAt = useCallback((index: number) => {
    setList((l) => [...l.slice(0, index), ...l.slice(index + 1)]);
  }, []);
  const clear = useCallback(() => setList([]), []);

  return [list, { set, push, updateAt, removeAt, clear }] as const;
}

// ============================================================================
// 17. useLocalStorage (Next.js SSR hydration safe + cross-tab & same-tab sync)
// ============================================================================
export interface StorageOptions {
  /** Set to false to defer reading storage until after hydration (prevents Next.js hydration mismatch) */
  initializeWithValue?: boolean;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: StorageOptions = {}
) {
  const { initializeWithValue = false } = options;

  const readValue = useCallback((): T => {
    if (!isBrowser) return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(() =>
    initializeWithValue ? readValue() : initialValue
  );

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      setStoredValue((prev) => {
        try {
          const newValue =
            value instanceof Function ? value(prev) : value;
          if (isBrowser) {
            window.localStorage.setItem(key, JSON.stringify(newValue));
            window.dispatchEvent(
              new CustomEvent('local-storage', { detail: { key } })
            );
          }
          return newValue;
        } catch (error) {
          console.error(error);
          return prev;
        }
      });
    },
    [key]
  );

  const removeValue = useCallback(() => {
    if (isBrowser) {
      window.localStorage.removeItem(key);
      window.dispatchEvent(
        new CustomEvent('local-storage', { detail: { key } })
      );
    }
    setStoredValue(initialValue);
  }, [key, initialValue]);

  useEffect(() => {
    setStoredValue(readValue());
  }, [key, readValue]);

  useEffect(() => {
    if (!isBrowser) return;

    const handleStorageChange = (event: StorageEvent) => {
      if (event.storageArea === window.localStorage && event.key === key) {
        setStoredValue(readValue());
      }
    };

    const handleLocalDispatch = (event: Event) => {
      const customEvent = event as CustomEvent<{ key: string }>;
      if (customEvent.detail?.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage', handleLocalDispatch);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage', handleLocalDispatch);
    };
  }, [key, readValue]);

  return [storedValue, setValue, removeValue] as const;
}

// ============================================================================
// 18. useLockBodyScroll (SSR-safe + reference counted for stacked modals)
// ============================================================================
let activeBodyScrollLocks = 0;
let previousBodyOverflow: string | null = null;

export function useLockBodyScroll(locked = true): void {
  useIsomorphicLayoutEffect(() => {
    if (!locked || typeof document === 'undefined') return;

    if (activeBodyScrollLocks === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeBodyScrollLocks += 1;

    return () => {
      activeBodyScrollLocks = Math.max(0, activeBodyScrollLocks - 1);
      if (activeBodyScrollLocks === 0) {
        document.body.style.overflow = previousBodyOverflow ?? '';
        previousBodyOverflow = null;
      }
    };
  }, [locked]);
}

// ============================================================================
// 19. useLongPress
// ============================================================================
export function useLongPress(
  callback: (e: React.MouseEvent | React.TouchEvent) => void,
  options: { threshold?: number } = {}
) {
  const { threshold = 500 } = options;
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savedCb = useRef(callback);

  useEffect(() => {
    savedCb.current = callback;
  }, [callback]);

  const clear = useCallback(() => {
    if (timeout.current) {
      clearTimeout(timeout.current);
      timeout.current = null;
    }
  }, []);

  useEffect(() => clear, [clear]);

  const start = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      clear();
      timeout.current = setTimeout(() => savedCb.current(e), threshold);
    },
    [threshold, clear]
  );

  return {
    onMouseDown: start,
    onTouchStart: start,
    onMouseUp: clear,
    onMouseLeave: clear,
    onTouchEnd: clear,
  };
}

// ============================================================================
// 20. useMap
// ============================================================================
export function useMap<K, V>(initialValue?: [K, V][]) {
  const [map, setMap] = useState>(() => new Map(initialValue));

  const set = useCallback((key: K, value: V) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.set(key, value);
      return next;
    });
  }, []);

  const remove = useCallback((key: K) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.delete(key);
      return next;
    });
  }, []);

  const clear = useCallback(() => setMap(new Map()), []);

  return [map, { set, remove, clear }] as const;
}

// ============================================================================
// 21. useMeasure (Callback-ref based for conditional mounting)
// ============================================================================
export interface RectResult {
  width: number;
  height: number;
  top: number;
  left: number;
  bottom: number;
  right: number;
  x: number;
  y: number;
}

const initialRect: RectResult = {
  width: 0,
  height: 0,
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  x: 0,
  y: 0,
};

export function useMeasure<T extends HTMLElement>(): [
  (node: T | null) => void,
  RectResult
] {
  const [rect, setRect] = useState<RectResult>(initialRect);
  const observerRef = useRef<ResizeObserver | null>(null);

  const ref = useCallback((node: T | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }

    if (!node || typeof ResizeObserver === 'undefined') {
      setRect(initialRect);
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      if (entry) {
        const box = entry.target.getBoundingClientRect();
        setRect({
          width: box.width,
          height: box.height,
          top: box.top,
          left: box.left,
          bottom: box.bottom,
          right: box.right,
          x: box.x,
          y: box.y,
        });
      }
    });

    observer.observe(node);
    observerRef.current = observer;
  }, []);

  return [ref, rect];
}

// ============================================================================
// 22. useMediaQuery (SSR hydration safe)
// ============================================================================
export function useMediaQuery(
  query: string,
  defaultState = false
): boolean {
  const [matches, setMatches] = useState<boolean>(defaultState);

  useEffect(() => {
    if (!isBrowser || typeof window.matchMedia !== 'function') return;

    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

// ============================================================================
// 23. useMouse
// ============================================================================
export function useMouse<T extends HTMLElement>() {
  const [state, setState] = useState({
    x: 0,
    y: 0,
    elementX: 0,
    elementY: 0,
    elementPositionX: 0,
    elementPositionY: 0,
  });

  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleMouseMove = (event: MouseEvent) => {
      const newState = {
        x: event.pageX,
        y: event.pageY,
        elementX: 0,
        elementY: 0,
        elementPositionX: 0,
        elementPositionY: 0,
      };

      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        newState.elementPositionX = rect.left + window.scrollX;
        newState.elementPositionY = rect.top + window.scrollY;
        newState.elementX = event.pageX - newState.elementPositionX;
        newState.elementY = event.pageY - newState.elementPositionY;
      }

      setState(newState);
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return [state, ref] as const;
}

// ============================================================================
// 24. useNetworkState
// ============================================================================
export function useNetworkState() {
  const getSnapshot = () => {
    if (typeof navigator === 'undefined') {
      return {
        online: true,
        downlink: undefined,
        effectiveType: undefined,
        rtt: undefined,
        saveData: undefined,
      };
    }
    const conn = (navigator as any).connection;
    return {
      online: navigator.onLine,
      downlink: conn?.downlink as number | undefined,
      effectiveType: conn?.effectiveType as string | undefined,
      rtt: conn?.rtt as number | undefined,
      saveData: conn?.saveData as boolean | undefined,
    };
  };

  const [state, setState] = useState(getSnapshot);

  useEffect(() => {
    if (!isBrowser) return;
    const handleStatus = () => setState(getSnapshot());
    const conn = (navigator as any).connection;

    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    conn?.addEventListener?.('change', handleStatus);

    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
      conn?.removeEventListener?.('change', handleStatus);
    };
  }, []);

  return state;
}

// ============================================================================
// 25. useObjectState
// ============================================================================
export function useObjectState<T extends object>(initialState: T) {
  const [state, setState] = useState<T>(initialState);

  const setPartialState = useCallback(
    (patch: Partial<T> | ((prevState: T) => Partial<T>)) => {
      setState((prev) => ({
        ...prev,
        ...(typeof patch === 'function' ? patch(prev) : patch),
      }));
    },
    []
  );

  return [state, setPartialState] as const;
}

// ============================================================================
// 26. useOrientation
// ============================================================================
export function useOrientation() {
  const [state, setState] = useState(() => {
    if (!isBrowser || !window.screen?.orientation) {
      return { angle: 0, type: 'landscape-primary' };
    }
    return {
      angle: window.screen.orientation.angle,
      type: window.screen.orientation.type,
    };
  });

  useEffect(() => {
    if (!isBrowser || !window.screen?.orientation) return;

    const handleOrientationChange = () => {
      setState({
        angle: window.screen.orientation.angle,
        type: window.screen.orientation.type,
      });
    };

    window.screen.orientation.addEventListener(
      'change',
      handleOrientationChange
    );
    return () =>
      window.screen.orientation.removeEventListener(
        'change',
        handleOrientationChange
      );
  }, []);

  return state;
}

// ============================================================================
// 27. usePreferredLanguage
// ============================================================================
export function usePreferredLanguage(defaultLanguage = 'en-US'): string {
  const [language, setLanguage] = useState(defaultLanguage);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    setLanguage(navigator.language);

    const handler = () => setLanguage(navigator.language);
    window.addEventListener('languagechange', handler);
    return () => window.removeEventListener('languagechange', handler);
  }, []);

  return language;
}

// ============================================================================
// 28. usePrevious
// ============================================================================
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

// ============================================================================
// 29. useQueue
// ============================================================================
export function useQueue<T>(initialValues: T[] = []) {
  const [queue, setQueue] = useState<T[]>(initialValues);

  const add = useCallback((element: T) => setQueue((q) => [...q, element]), []);
  const remove = useCallback(() => {
    const removedItem = queue[0];
    setQueue(([, ...rest]) => rest);
    return removedItem;
  }, [queue]);
  const clear = useCallback(() => setQueue([]), []);

  return {
    add,
    remove,
    clear,
    first: queue[0],
    last: queue[queue.length - 1],
    size: queue.length,
    queue,
  };
}

// ============================================================================
// 30. useRenderCount
// ============================================================================
export function useRenderCount(): number {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}

// ============================================================================
// 31. useRenderInfo
// ============================================================================
export function useRenderInfo(
  name = 'Component',
  props: Record<string, any> = {}
) {
  const count = useRef(0);
  const lastProps = useRef(props);
  const lastRenderTime = useRef(Date.now());

  count.current += 1;

  useEffect(() => {
    const changedProps = Object.keys({
      ...lastProps.current,
      ...props,
    }).reduce((acc, key) => {
      if (lastProps.current[key] !== props[key]) {
        acc[key] = { from: lastProps.current[key], to: props[key] };
      }
      return acc;
    }, {} as Record<string, any>);

    const now = Date.now();
    console.log(`[RenderInfo] ${name}`, {
      renderCount: count.current,
      timeSinceLastRender: `${now - lastRenderTime.current}ms`,
      changedProps,
    });

    lastProps.current = props;
    lastRenderTime.current = now;
  });
}

// ============================================================================
// 32. useScript
// ============================================================================
export type ScriptStatus = 'loading' | 'idle' | 'ready' | 'error';

export function useScript(src: string): ScriptStatus {
  const [status, setStatus] = useState<ScriptStatus>(() =>
    !src ? 'idle' : 'loading'
  );

  useEffect(() => {
    if (!src || typeof document === 'undefined') {
      setStatus('idle');
      return;
    }

    let script: HTMLScriptElement | null = document.querySelector(
      `script[src="${src}"]`
    );

    if (!script) {
      script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.setAttribute('data-status', 'loading');
      document.body.appendChild(script);
    } else {
      setStatus((script.getAttribute('data-status') as ScriptStatus) || 'ready');
    }

    const setScriptStatus = (e: Event) => {
      const newStatus: ScriptStatus = e.type === 'load' ? 'ready' : 'error';
      script?.setAttribute('data-status', newStatus);
      setStatus(newStatus);
    };

    script.addEventListener('load', setScriptStatus);
    script.addEventListener('error', setScriptStatus);

    return () => {
      if (script) {
        script.removeEventListener('load', setScriptStatus);
        script.removeEventListener('error', setScriptStatus);
      }
    };
  }, [src]);

  return status;
}

// ============================================================================
// 33. useSessionStorage (Next.js SSR hydration safe + same-tab sync)
// ============================================================================
export function useSessionStorage<T>(
  key: string,
  initialValue: T,
  options: StorageOptions = {}
) {
  const { initializeWithValue = false } = options;

  const readValue = useCallback((): T => {
    if (!isBrowser) return initialValue;
    try {
      const item = window.sessionStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(() =>
    initializeWithValue ? readValue() : initialValue
  );

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      setStoredValue((prev) => {
        try {
          const newValue =
            value instanceof Function ? value(prev) : value;
          if (isBrowser) {
            window.sessionStorage.setItem(key, JSON.stringify(newValue));
            window.dispatchEvent(
              new CustomEvent('session-storage', { detail: { key } })
            );
          }
          return newValue;
        } catch (error) {
          console.error(error);
          return prev;
        }
      });
    },
    [key]
  );

  const removeValue = useCallback(() => {
    if (isBrowser) {
      window.sessionStorage.removeItem(key);
      window.dispatchEvent(
        new CustomEvent('session-storage', { detail: { key } })
      );
    }
    setStoredValue(initialValue);
  }, [key, initialValue]);

  useEffect(() => {
    setStoredValue(readValue());
  }, [key, readValue]);

  useEffect(() => {
    if (!isBrowser) return;

    const handleSessionDispatch = (event: Event) => {
      const customEvent = event as CustomEvent<{ key: string }>;
      if (customEvent.detail?.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener('session-storage', handleSessionDispatch);
    return () =>
      window.removeEventListener('session-storage', handleSessionDispatch);
  }, [key, readValue]);

  return [storedValue, setValue, removeValue] as const;
}

// ============================================================================
// 34. useSet
// ============================================================================
export function useSet<T>(initialValues?: T[]) {
  const [set, setSet] = useState<Set<T>>(() => new Set(initialValues));

  const add = useCallback((item: T) => {
    setSet((prev) => new Set(prev).add(item));
  }, []);

  const remove = useCallback((item: T) => {
    setSet((prev) => {
      const next = new Set(prev);
      next.delete(item);
      return next;
    });
  }, []);

  const clear = useCallback(() => setSet(new Set()), []);

  return [set, { add, remove, clear }] as const;
}

// ============================================================================
// 35. useThrottle (Skips redundant synchronous update on initial mount)
// ============================================================================
export function useThrottle<T>(value: T, interval = 500): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecuted = useRef<number>(Date.now());
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const now = Date.now();
    const elapsed = now - lastExecuted.current;

    if (elapsed >= interval) {
      lastExecuted.current = now;
      setThrottledValue(value);
      return;
    }

    const timerId = setTimeout(() => {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
    }, interval - elapsed);

    return () => clearTimeout(timerId);
  }, [value, interval]);

  return throttledValue;
}

// ============================================================================
// 36. useToggle
// ============================================================================
export function useToggle(
  initialValue = false
): [boolean, (nextValue?: unknown) => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback((nextValue?: unknown) => {
    setValue((v) => (typeof nextValue === 'boolean' ? nextValue : !v));
  }, []);

  return [value, toggle];
}

// ============================================================================
// 37. useVisibilityChange
// ============================================================================
export function useVisibilityChange(): boolean {
  const [isVisible, setIsVisible] = useState(() =>
    typeof document !== 'undefined'
      ? document.visibilityState === 'visible'
      : true
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () =>
      setIsVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return isVisible;
}

// ============================================================================
// 38. useWindowScroll
// ============================================================================
export function useWindowScroll() {
  const [state, setState] = useState({ x: 0, y: 0 });

  const scrollTo = useCallback(
    (...args: [number, number] | [ScrollToOptions]) => {
      if (!isBrowser) return;
      if (typeof args[0] === 'object') {
        window.scrollTo(args[0]);
      } else {
        window.scrollTo(args[0], args[1]);
      }
    },
    []
  );

  useEffect(() => {
    if (!isBrowser) return;
    const handleScroll = () => {
      setState({ x: window.scrollX, y: window.scrollY });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return [state, scrollTo] as const;
}

// ============================================================================
// 39. useWindowSize
// ============================================================================
export function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!isBrowser) return;
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

// ============================================================================
// 40. useFetch (Stabilized options without infinite inline-object loops)
// ============================================================================
export function useFetch<T = any>(url: string, options?: RequestInit) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);

  const optionsRef = useRef(options);
  optionsRef.current = options;
  const serializedOptions = JSON.stringify(options ?? {});

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    const controller = new AbortController();

    setLoading(true);

    fetch(url, { ...optionsRef.current, signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText || `HTTP ${res.status}`);
        return res.json();
      })
      .then((json: T) => {
        if (isMounted) {
          setData(json);
          setError(null);
        }
      })
      .catch((err: Error) => {
        if (isMounted && err.name !== 'AbortError') {
          setError(err);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [url, serializedOptions]);

  return { data, error, loading };
}

// ============================================================================
// 41. useContinuousRetry
// ============================================================================
export function useContinuousRetry(
  fn: () => boolean | Promise<boolean>,
  interval = 1000,
  maxRetries = 10
) {
  const savedFn = useRef(fn);
  useEffect(() => {
    savedFn.current = fn;
  }, [fn]);

  useEffect(() => {
    let isMounted = true;
    let retries = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const attempt = async () => {
      const hasSucceeded = await savedFn.current();
      if (!isMounted) return;
      if (!hasSucceeded && retries < maxRetries) {
        retries += 1;
        timeoutId = setTimeout(attempt, interval);
      }
    };

    attempt();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [interval, maxRetries]);
}

// ============================================================================
// 42. useRandomInterval
// ============================================================================
export function useRandomInterval(
  callback: () => void,
  minDelay: number | null,
  maxDelay: number | null
) {
  const savedCallback = useRef(callback);
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (minDelay === null || maxDelay === null) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const getDelay = () =>
      Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

    const tick = () => {
      savedCallback.current();
      timeoutId = setTimeout(tick, getDelay());
    };

    timeoutId = setTimeout(tick, getDelay());

    return () => clearTimeout(timeoutId);
  }, [minDelay, maxDelay]);
}

// ============================================================================
// 43. useIntervalWhen
// ============================================================================
export function useIntervalWhen(
  callback: () => void,
  delay: number,
  when: boolean,
  startImmediately = false
) {
  const savedCallback = useRef(callback);
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!when) return;

    if (startImmediately) {
      savedCallback.current();
    }

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay, when, startImmediately]);
}

// ============================================================================
// 44. useInterval
// ============================================================================
export function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// ============================================================================
// 45. useCountdown (Drift-free interval without count dependency thrashing)
// ============================================================================
export function useCountdown(initialSeconds: number, interval = 1000) {
  const [count, setCount] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  const start = useCallback(() => {
    setCount((c) => (c > 0 ? c : initialSeconds));
    setIsRunning(true);
  }, [initialSeconds]);

  const stop = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setCount(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          setIsRunning(false);
          return 0;
        }
        return c - 1;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isRunning, interval]);

  return [count, { start, stop, reset, isRunning }] as const;
}

// ============================================================================
// 46. useTimeout
// ============================================================================
export function useTimeout(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setTimeout(() => savedCallback.current(), delay);
    return () => clearTimeout(id);
  }, [delay]);
}

// ============================================================================
// 47. useEventListener
// ============================================================================
export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element?:
    | HTMLElement
    | Window
    | Document
    | React.RefObject<HTMLElement | null>
    | null
) {
  const savedHandler = useRef(handler);
  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!isBrowser) return;

    const targetElement =
      element && 'current' in element ? element.current : element ?? window;

    if (!targetElement?.addEventListener) return;

    const eventListener = (event: Event) =>
      savedHandler.current(event as WindowEventMap[K]);

    targetElement.addEventListener(eventName, eventListener);
    return () => targetElement.removeEventListener(eventName, eventListener);
  }, [eventName, element]);
}

// ============================================================================
// 48. useKeyPress (Resets on window blur to prevent stuck keys)
// ============================================================================
export function useKeyPress(targetKey: string): boolean {
  const [keyPressed, setKeyPressed] = useState(false);

  useEffect(() => {
    if (!isBrowser) return;

    const downHandler = ({ key }: KeyboardEvent) => {
      if (key === targetKey) setKeyPressed(true);
    };

    const upHandler = ({ key }: KeyboardEvent) => {
      if (key === targetKey) setKeyPressed(false);
    };

    const blurHandler = () => setKeyPressed(false);

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);
    window.addEventListener('blur', blurHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
      window.removeEventListener('blur', blurHandler);
    };
  }, [targetKey]);

  return keyPressed;
}

// ============================================================================
// 49. usePageLeave
// ============================================================================
export function usePageLeave(onPageLeave: () => void) {
  const savedCallback = useRef(onPageLeave);
  useEffect(() => {
    savedCallback.current = onPageLeave;
  }, [onPageLeave]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) {
        savedCallback.current();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);
}

// ============================================================================
// 50. useLogger
// ============================================================================
export function useLogger(componentName: string, props: any) {
  const latestProps = useRef(props);
  latestProps.current = props;
  const isFirst = useRef(true);

  useEffect(() => {
    console.log(`[${componentName}] Mounted`, latestProps.current);
    return () => {
      console.log(`[${componentName}] Unmounted`, latestProps.current);
    };
  }, [componentName]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    console.log(`[${componentName}] Updated`, props);
  }, [componentName, props]);
}

```

---

### Vitest Unit Tests (`tests/hooks.test.tsx`)

```tsx
import React, { StrictMode } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, renderHook, act, fireEvent } from '@testing-library/react';
import {
  useLocalStorage,
  useCountdown,
  useHover,
  useLockBodyScroll,
  useClickAway,
  useIsFirstRender,
  useThrottle,
} from '../src';

describe('react-use-kit production fixes', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.body.style.overflow = '';
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('useLocalStorage handles rapid functional updates without stale closures and syncs across tabs', () => {
    const { result } = renderHook(() => useLocalStorage('counter', 0));

    act(() => {
      const [, setCount] = result.current;
      setCount((c) => c + 1);
      setCount((c) => c + 1);
      setCount((c) => c + 1);
    });

    expect(result.current[0]).toBe(3);
    expect(JSON.parse(window.localStorage.getItem('counter')!)).toBe(3);

    // Simulate cross-tab storage event
    act(() => {
      window.localStorage.setItem('counter', JSON.stringify(42));
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'counter',
          newValue: JSON.stringify(42),
          storageArea: window.localStorage,
        })
      );
    });

    expect(result.current[0]).toBe(42);
  });

  it('useCountdown ticks cleanly to zero without recreating intervals on every tick', () => {
    const setIntervalSpy = vi.spyOn(window, 'setInterval');
    const { result } = renderHook(() => useCountdown(3, 1000));

    act(() => {
      result.current[1].start();
    });

    expect(setIntervalSpy).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current[0]).toBe(2);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current[0]).toBe(0);
    expect(result.current[1].isRunning).toBe(false);
    expect(setIntervalSpy).toHaveBeenCalledTimes(1);

    setIntervalSpy.mockRestore();
  });

  it('useHover attaches listeners to conditionally mounted elements via callback ref', () => {
    function ConditionalHover({ show }: { show: boolean }) {
      const [ref, hovered] = useHover<HTMLDivElement>();
      return show ? (
        <div ref={ref} data-testid="target">
          {hovered ? 'hovered' : 'idle'}
        </div>
      ) : null;
    }

    const { rerender, getByTestId } = render(<ConditionalHover show={false} />);
    rerender(<ConditionalHover show={true} />);

    const target = getByTestId('target');
    expect(target.textContent).toBe('idle');

    fireEvent.mouseEnter(target);
    expect(target.textContent).toBe('hovered');

    fireEvent.mouseLeave(target);
    expect(target.textContent).toBe('idle');
  });

  it('useLockBodyScroll preserves scroll lock until all stacked modals unmount', () => {
    const first = renderHook(() => useLockBodyScroll(true));
    expect(document.body.style.overflow).toBe('hidden');

    const second = renderHook(() => useLockBodyScroll(true));
    expect(document.body.style.overflow).toBe('hidden');

    // Closing inner modal should keep body locked
    second.unmount();
    expect(document.body.style.overflow).toBe('hidden');

    // Closing outer modal restores body overflow
    first.unmount();
    expect(document.body.style.overflow).toBe('');
  });

  it('useClickAway fires once on outside pointerdown and ignores inside clicks', () => {
    const onAway = vi.fn();

    function Wrapper() {
      const ref = useClickAway<HTMLDivElement>(onAway);
      return (
        <div>
          <div ref={ref} data-testid="inside">
            Inside
          </div>
          <div data-testid="outside">Outside</div>
        </div>
      );
    }

    const { getByTestId } = render(<Wrapper />);

    fireEvent.pointerDown(getByTestId('inside'));
    expect(onAway).not.toHaveBeenCalled();

    fireEvent.pointerDown(getByTestId('outside'));
    expect(onAway).toHaveBeenCalledTimes(1);
  });

  it('useIsFirstRender returns true on initial mount under StrictMode and false thereafter', () => {
    const renders: boolean[] = [];

    function Probe() {
      const isFirst = useIsFirstRender();
      renders.push(isFirst);
      return null;
    }

    const { rerender } = render(
      <StrictMode>
        <Probe />
      </StrictMode>
    );

    expect(renders.every(Boolean)).toBe(true);

    rerender(
      <StrictMode>
        <Probe />
      </StrictMode>
    );

    expect(renders.slice(-2)).toEqual([false, false]);
  });

  it('useThrottle updates after interval without double-rendering on initial mount', () => {
    const { result, rerender } = renderHook(
      ({ val }) => useThrottle(val, 500),
      { initialProps: { val: 'a' } }
    );

    expect(result.current).toBe('a');

    rerender({ val: 'b' });
    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current).toBe('b');
  });
});

```

Here are the drop-in patched versions of **`useMap`**, **`useCountdown`**, **`useList`**, and **`useLocalStorage`** for `src/index.ts` in **`react-use-kit`**.

---

### **1. `useMap` (Fixes Compile-Breaking Syntax Error)**

Removes the stray `>` after `useState` and adds explicit `>` typing.

```ts
// ============================================================================
// 20. useMap
// ============================================================================
export function useMap<K, V>(initialValue?: [K, V][]) {
  const [map, setMap] = useState>(() => new Map(initialValue));

  const set = useCallback((key: K, value: V) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.set(key, value);
      return next;
    });
  }, []);

  const remove = useCallback((key: K) => {
    setMap((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Map(prev);
      next.delete(key);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setMap((prev) => (prev.size === 0 ? prev : new Map()));
  }, []);

  return [map, { set, remove, clear }] as const;
}

```

---

### **2. `useCountdown` (Fixes Impure `setIsRunning(false)` Inside `setCount` Updater)**

Moves the completion check into a `useEffect` so `setCount`'s updater stays completely pure under React 18/19 Strict Mode double-invocation.

```ts
// ============================================================================
// 45. useCountdown (Drift-free interval + pure state updaters)
// ============================================================================
export function useCountdown(initialSeconds: number, interval = 1000) {
  const [count, setCount] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  const start = useCallback(() => {
    setCount((c) => (c > 0 ? c : initialSeconds));
    setIsRunning(true);
  }, [initialSeconds]);

  const stop = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setCount(initialSeconds);
  }, [initialSeconds]);

  // Stop the timer cleanly when count reaches 0 (keeps updater pure)
  useEffect(() => {
    if (count === 0 && isRunning) {
      setIsRunning(false);
    }
  }, [count, isRunning]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setCount((c) => (c <= 1 ? 0 : c - 1));
    }, interval);

    return () => clearInterval(timer);
  }, [isRunning, interval]);

  return [count, { start, stop, reset, isRunning }] as const;
}

```

---

### **3. `useList` (Fixes Negative-Index `slice` Bug + No-Op Bounds Guards)**

Guards `updateAt` and `removeAt` against negative or out-of-range indices so they never corrupt the array via `slice(0, -1)` or trigger pointless re-renders.

```ts
// ============================================================================
// 16. useList
// ============================================================================
export function useList<T>(defaultList: T[] = []) {
  const [list, setList] = useState<T[]>(defaultList);

  const set = useCallback((newList: T[]) => setList(newList), []);

  const push = useCallback(
    (...elements: T[]) => setList((l) => [...l, ...elements]),
    []
  );

  const updateAt = useCallback((index: number, element: T) => {
    setList((l) => {
      if (index < 0 || index >= l.length) return l;
      if (Object.is(l[index], element)) return l;
      return [...l.slice(0, index), element, ...l.slice(index + 1)];
    });
  }, []);

  const removeAt = useCallback((index: number) => {
    setList((l) => {
      if (index < 0 || index >= l.length) return l;
      return [...l.slice(0, index), ...l.slice(index + 1)];
    });
  }, []);

  const clear = useCallback(() => {
    setList((l) => (l.length === 0 ? l : []));
  }, []);

  return [list, { set, push, updateAt, removeAt, clear }] as const;
}

```

---

### **4. `useLocalStorage` (Fixes Strict Mode Side Effects Inside State Updater)**

Tracks the latest value in a `ref` and computes `nextValue` **outside** the `setStoredValue` updater, so `window.localStorage.setItem` and `window.dispatchEvent` only fire once per call—even in dev Strict Mode—while still handling rapid back-to-back functional updates without stale closures.

```ts
// ============================================================================
// 17. useLocalStorage (Next.js SSR hydration safe + pure Strict Mode writes)
// ============================================================================
export interface StorageOptions {
  /** Set to false to defer reading storage until after hydration (prevents Next.js hydration mismatch) */
  initializeWithValue?: boolean;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: StorageOptions = {}
) {
  const { initializeWithValue = false } = options;

  const readValue = useCallback((): T => {
    if (!isBrowser) return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(() =>
    initializeWithValue ? readValue() : initialValue
  );

  // Ref tracks the latest value synchronously across rapid consecutive updates
  const latestValueRef = useRef<T>(storedValue);
  useEffect(() => {
    latestValueRef.current = storedValue;
  }, [storedValue]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const nextValue =
          value instanceof Function ? value(latestValueRef.current) : value;

        // Update ref synchronously so back-to-back calls see the latest value
        latestValueRef.current = nextValue;
        setStoredValue(nextValue);

        if (isBrowser) {
          window.localStorage.setItem(key, JSON.stringify(nextValue));
          window.dispatchEvent(
            new CustomEvent('local-storage', { detail: { key } })
          );
        }
      } catch (error) {
        console.error(error);
      }
    },
    [key]
  );

  const removeValue = useCallback(() => {
    latestValueRef.current = initialValue;
    setStoredValue(initialValue);

    if (isBrowser) {
      window.localStorage.removeItem(key);
      window.dispatchEvent(
        new CustomEvent('local-storage', { detail: { key } })
      );
    }
  }, [key, initialValue]);

  useEffect(() => {
    const value = readValue();
    latestValueRef.current = value;
    setStoredValue(value);
  }, [key, readValue]);

  useEffect(() => {
    if (!isBrowser) return;

    const handleStorageChange = (event: StorageEvent) => {
      if (event.storageArea === window.localStorage && event.key === key) {
        const value = readValue();
        latestValueRef.current = value;
        setStoredValue(value);
      }
    };

    const handleLocalDispatch = (event: Event) => {
      const customEvent = event as CustomEvent<{ key: string }>;
      if (customEvent.detail?.key === key) {
        const value = readValue();
        latestValueRef.current = value;
        setStoredValue(value);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage', handleLocalDispatch);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage', handleLocalDispatch);
    };
  }, [key, readValue]);

  return [storedValue, setValue, removeValue] as const;
}

```
