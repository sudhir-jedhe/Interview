# The Problem It Solves

A **custom hook** is a regular JavaScript function whose name starts with `use` (e.g., `useDebounce`, `useFetch`) and that calls one or more built-in React hooks (`useState`, `useEffect`, `useRef`, etc.) to encapsulate reusable **stateful logic**.

---

### The Problem It Solves

Before hooks, React had no clean way to share stateful logic between components without changing your component hierarchy. Custom hooks directly solve three major problems:

1. **Eliminating "Wrapper Hell" (HOCs & Render Props)**
   Previously, sharing logic like window resizing, data fetching, or subscription management required Higher-Order Components (`withWindowSize(Component)`) or Render Props (`<WindowSize>{(size) => ...}</WindowSize>`). This created deeply nested, hard-to-read component trees in DevTools and caused prop-naming collisions. Custom hooks extract that logic into a flat function call.
2. **Decoupling State Logic from UI**
   Without custom hooks, complex components quickly become bloated with unrelated `useEffect` and `useState` calls mixed directly into JSX rendering code. Custom hooks let you isolate non-visual concerns—like network race condition handling (`AbortController`), event listeners, or form state—so components stay focused purely on presentation.
3. **Avoiding Logic Duplication Without Sharing State**
   If two components need the same behavior (e.g., tracking online/offline status or managing undo/redo history), copying and pasting `useState` + `useEffect` blocks leads to bugs and maintenance drift. Calling a custom hook in multiple components reuses the **logic**, while each component still gets its own completely **isolated state instance**.

---

### Quick Example: Before vs. After

Instead of repeating subscription and cleanup logic in every component that needs viewport dimensions:

```js
// Reusable stateful logic — UI-agnostic
function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

// Clean component focused strictly on rendering
function Navbar() {
  const width = useWindowWidth();
  return width < 768 ? <MobileMenu /> : <DesktopMenu />;
}
```

### Key Rules to Keep in Mind

- **Naming convention (`use*`):** Mandatory, not just stylistic—React's linter relies on the `use` prefix to enforce the Rules of Hooks (no conditional or loop calls).
- **State is not shared:** Two components calling `useWindowWidth()` do not share memory; each call creates independent hook state tied to that specific component instance. (For shared global state, pair a custom hook with React Context or an external store via `useSyncExternalStore`).

Choosing between a plain utility function, a custom hook, and a Context provider comes down to two questions: **Does it need React’s lifecycle/state?** and **Does that state need to be shared across multiple components?**

| Mechanism                  | Uses React Hooks? | Shares State Across Tree?   | Best For                                                                |
| -------------------------- | ----------------- | --------------------------- | ----------------------------------------------------------------------- |
| **Plain Utility Function** | No                | No                          | Pure transformations, calculations, formatting, stateless async helpers |
| **Custom Hook**            | Yes               | No (isolated per caller)    | Reusable stateful logic, side effects, subscriptions, DOM/browser APIs  |
| **Context Provider**       | Yes               | Yes (shared across subtree) | Global/subtree state, dependency injection, avoiding prop drilling      |

---

### 1. Plain Utility Function (`formatCurrency`, `groupBy`)

Write a plain TypeScript/JavaScript function whenever the logic is **stateless** and does not need to trigger re-renders or subscribe to React’s lifecycle. Keeping logic out of React makes it trivially testable without `renderHook`, reusable in Node/workers, and free of hook rule constraints (e.g., it can be called inside conditionals or loops).

```ts
// utils/pricing.ts — Pure, deterministic, zero React coupling
export function calculateDiscountedTotal(
  items: { price: number; qty: number }[],
  discountPercent: number,
): number {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return Math.round(subtotal * (1 - discountPercent / 100) * 100) / 100;
}
```

- **Rule of thumb:** If you write a `useSomething` function that never calls `useState`, `useEffect`, `useRef`, `useContext`, or `useSyncExternalStore`, strip the `use` prefix—it’s a plain utility function.

---

### 2. Custom Hook (`useDebouncedValue`, `useIntersectionObserver`)

Write a custom hook when you need to encapsulate **stateful behavior or side effects** (timers, event listeners, `AbortController` requests, refs), and each component calling the hook should own its **own independent copy** of that state.

```js
// hooks/useOnlineStatus.ts — Encapsulates browser subscription; isolated per component
import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

export function useOnlineStatus(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true // SSR fallback
  );
}

```

- **Why not a utility?** A utility cannot notify React to re-render when `navigator.onLine` flips.
- **Why not Context?** `useSyncExternalStore` already synchronizes efficiently with the browser event directly without wrapping your app in a Provider.

---

### 3. Context Provider (`AuthProvider`, `CompoundComponentContext`)

Write a Context provider when **multiple components at different depths** need to read or mutate the **same shared state instance**, or when building compound components that coordinate implicitly without prop drilling. Always pair Context with a custom consumer hook (`useAuth`) to encapsulate null-checking and error boundaries.

```js
// context/AuthContext.tsx — Shared state instance across a component subtree
import { createContext, use, useState, useMemo, type ReactNode } from 'react';

interface AuthContextValue {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // In-memory short-lived access token shared across navbar, API hooks, and route guards
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const value = useMemo(() => ({ accessToken, setAccessToken }), [accessToken]);

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const ctx = use(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

```

- **Why not a standalone custom hook?** If `Navbar` and `ProfileSettings` both called a standalone `useAuthState()` hook, they would each get separate `useState` instances—logging out in `Navbar` wouldn't update `ProfileSettings`.

---

### Decision Escalation Path

Start at the simplest layer and only escalate when forced by requirements:

1. **Start with a utility function** for data derivation and business rules.
2. **Escalate to a custom hook** only when that logic must hold state, manage a ref, or synchronize with an external side effect.
3. **Escalate to Context** only when two or more distant components must stay synchronized around the _same_ state instance (and consider splitting state/dispatch contexts if high-frequency updates cause unnecessary subtree re-renders).
