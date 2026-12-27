***useBoolean.md***

# 1. useBoolean

```jsx
import { useState } from "react";

export function useBoolean(initial = false) {
  const [value, setValue] = useState(initial);

  return {
    value,
    setTrue: () => setValue(true),
    setFalse: () => setValue(false),
    toggle: () => setValue((v) => !v),
  };
}
```

This is a clean, standard implementation of a custom `useBoolean` React hook.

Here are a few quick notes on its design and potential improvements depending on how you plan to use it:

### Key Highlights

* **Functional toggle state updates:** Using `setValue((v) => !v)` in `toggle` avoids stale closures, which is the correct pattern.
* **Readable API:** Returning named functions (`setTrue`, `setFalse`, `toggle`) makes consumer code much cleaner than manually calling `setValue(true)`.

### Production Recommendations

If you plan to use this in a component where child components depend on these callbacks via `React.memo` or inside `useEffect` dependencies, you should memoize the return object or callbacks with `useCallback` and `useMemo` so their references remain stable between renders:

```jsx
import { useState, useCallback, useMemo } from "react";

export function useBoolean(initial = false) {
  const [value, setValue] = useState(Boolean(initial));

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((v) => !v), []);

  return useMemo(
    () => ({
      value,
      setValue,
      setTrue,
      setFalse,
      toggle,
    }),
    [value, setTrue, setFalse, toggle]
  );
}

```

*Added features in this version:*

1. **`useCallback` / `useMemo`:** Keeps function references stable to prevent unnecessary re-renders in children.
2. **`setValue` exposed:** Exposing the raw setter provides a fallback if a consumer needs to pass a dynamic boolean value.
3. **`Boolean(initial)`:** Ensures non-boolean initial values are coerced safely.

This `useBoolean.md` note is crisp, accurate, and covers the right essentials—especially using the functional updater `setValue((v) => !v)` in `toggle`, memoizing callbacks for `React.memo` / `useEffect` consumers, exposing `setValue`, and coercing `initial` with `Boolean(initial)`.

Since you're curating these for **`react-use-kit`** (which targets strict TypeScript and clean ergonomics), here are two quick upgrades worth keeping in mind:

### **1. Guarding `setValue` & Strict TypeScript Return Type**

In the memoized version, `useState(Boolean(initial))` ensures `value` starts as a boolean, though exposing `setValue` directly lets a caller pass a lazy initializer or non-boolean in JS. Typing `useState<boolean>(() => Boolean(initial))` and exporting a clear `UseBooleanReturn` interface makes the contract rock-solid:

```ts
import {
  useState,
  useCallback,
  useMemo,
  type Dispatch,
  type SetStateAction,
} from 'react';

export interface UseBooleanReturn {
  value: boolean;
  setValue: Dispatch<SetStateAction<boolean>>;
  setTrue: () => void;
  setFalse: () => void;
  toggle: () => void;
}

export function useBoolean(initial: boolean | (() => boolean) = false): UseBooleanReturn {
  const [value, setValue] = useState<boolean>(() =>
    typeof initial === 'function' ? Boolean(initial()) : Boolean(initial)
  );

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((v) => !v), []);

  return useMemo(
    () => ({ value, setValue, setTrue, setFalse, toggle }),
    [value, setTrue, setFalse, toggle]
  );
}

```

### **2. `useBoolean` vs. `useToggle` (for `react-use-kit`)**

Since `react-use-kit` already exports **`useToggle`** (`[value, toggle]`), it helps to note the distinction in your docs:

* **`useToggle`:** Tuple API `[value, toggle]` — ideal when renaming multiple booleans in one component (e.g., `const [isOpen, toggleOpen] = useToggle()`).
* **`useBoolean`:** Object API `{ value, setTrue, setFalse, toggle, setValue }` — ideal when passing explicit `onOpen={setTrue}` / `onClose={setFalse}` handlers to modals, drawers, or popovers.
