# Three Subtle Improvements


This `useArray` note is clean, well-typed, and hits the right core principles—especially typing `initialValue` as `T[] | (() => T[])` for native lazy initialization support, functional updaters with empty `useCallback` dependencies, and `useMemo` on the returned object.

Before dropping this into your master repository (or alongside `useList` in `react-use-kit`), here are a few subtle edge cases and refinements worth noting:

---

### **1. Three Subtle Improvements**

* **Out-of-bounds no-op guard on `removeByIndex`:**
`.filter((_, i) => i !== index)` always allocates a *new* array reference, even if `index` is negative or `>= prev.length`. Checking bounds first avoids an unnecessary re-render:

```ts
const removeByIndex = useCallback((index: number) => {
  setValue((prev) => {
    if (index < 0 || index >= prev.length) return prev;
    return prev.filter((_, i) => i !== index);
  });
}, []);

```

* **No-op guard on `clear()`:**
Calling `clear()` when `value` is already `[]` triggers an extra render because `[] !== []` under `Object.is`. Using `setValue((prev) => (prev.length === 0 ? prev : []))` makes it a safe no-op.
* **No-op guard on `filter()` & `default` empty array:**
* If `filter(callback)` keeps every item, returning `prev` instead of the new array avoids a pointless re-render (`const next = prev.filter(callback); return next.length === prev.length ? prev : next;`).
* Consider making `initialValue` optional with a default (`initialValue: T[] | (() => T[]) = []`) so callers can write `useArray<string>()`.

---

### **2. `useArray` vs. `useList` (Worth Adding as a Repo Note)**

Since your repository now has both `useArray.md` and `useList` (in `react-use-kit`), a quick distinction keeps them from overlapping:

* **`useArray`:** Returns a single **memoized object** `{ value, push, removeByIndex, clear, set, filter }` — great when you only destructure what you need.
* **`useList`:** Returns a **tuple** `[list, { set, push, updateAt, removeAt, clear }]` (matching `useState` conventions) — makes it easy to rename multiple lists in the same component (`const [users, userActions] = useList()`).

Here is the production-ready TypeScript **`useArray.ts`** hook with optional default `initialValue = []`, out-of-bounds/no-op guards on `removeByIndex`, `clear`, `filter`, `updateAt`, and `pop`, plus stable `useCallback` action references and a memoized return object.

### `useArray.ts`

```typescript
import { useCallback, useMemo, useState } from 'react';

export interface UseArrayActions<T> {
  push: (...items: T[]) => void;
  pop: () => void;
  updateAt: (index: number, item: T) => void;
  removeByIndex: (index: number) => void;
  filter: (callback: (item: T, index: number, array: T[]) => boolean) => void;
  clear: () => void;
  set: (newArray: T[] | ((prev: T[]) => T[])) => void;
}

export type UseArrayResult<T> = { value: T[] } & UseArrayActions<T>;

export function useArray<T>(
  initialValue: T[] | (() => T[]) = []
): UseArrayResult<T> {
  const [value, setValue] = useState<T[]>(initialValue);

  const push = useCallback((...items: T[]) => {
    if (items.length === 0) return;
    setValue((prev) => [...prev, ...items]);
  }, []);

  const pop = useCallback(() => {
    setValue((prev) => (prev.length === 0 ? prev : prev.slice(0, -1)));
  }, []);

  const updateAt = useCallback((index: number, item: T) => {
    setValue((prev) => {
      if (index < 0 || index >= prev.length) return prev;
      if (Object.is(prev[index], item)) return prev;
      return [...prev.slice(0, index), item, ...prev.slice(index + 1)];
    });
  }, []);

  const removeByIndex = useCallback((index: number) => {
    setValue((prev) => {
      if (index < 0 || index >= prev.length) return prev;
      return [...prev.slice(0, index), ...prev.slice(index + 1)];
    });
  }, []);

  const filter = useCallback(
    (callback: (item: T, index: number, array: T[]) => boolean) => {
      setValue((prev) => {
        const next = prev.filter(callback);
        return next.length === prev.length ? prev : next;
      });
    },
    []
  );

  const clear = useCallback(() => {
    setValue((prev) => (prev.length === 0 ? prev : []));
  }, []);

  const set = useCallback((newArray: T[] | ((prev: T[]) => T[])) => {
    setValue(newArray);
  }, []);

  return useMemo(
    () => ({
      value,
      push,
      pop,
      updateAt,
      removeByIndex,
      filter,
      clear,
      set,
    }),
    [value, push, pop, updateAt, removeByIndex, filter, clear, set]
  );
}

```

### What's Improved

* **Optional default `initialValue = []`:** Callers can use `useArray<string>()` with no arguments, pass a raw array, or pass a lazy initializer `useArray(() => generateLargeList())`.
* **No-op guards prevent wasted re-renders:**
* `removeByIndex` and `updateAt` return `prev` unchanged if `index < 0 || index >= prev.length`.
* `updateAt` also skips allocation when `Object.is(prev[index], item)` is `true`.
* `pop` and `clear` return `prev` when the array is already empty.
* `filter` returns `prev` when every element passes the predicate (`next.length === prev.length`).

* **Variadic `push(...items)`:** Supports both single (`push('a')`) and batched (`push('a', 'b')`) appends cleanly.
