# Implementation

`useSet` is a custom React hook that wraps JavaScript's native `Set` data structure in reactive state, exposing immutable-friendly helper methods (`add`, `delete`, `toggle`, `clear`, `reset`) that automatically clone the underlying `Set` so React detects reference changes and triggers re-renders reliably.

### Implementation

Because mutating a `Set` in place (`set.add(x)`) keeps the exact same object reference, React's `Object.is` bailout check would skip re-rendering. Wrapping mutations in functional `setState` updates that return a fresh `new Set(prev)` solves this cleanly while keeping every action callback referentially stable:

```javascript
import { useState, useCallback, useMemo } from "react";

export function useSet(initialValues) {
  const [set, setSet] = useState(() => new Set(initialValues));

  const actions = useMemo(
    () => ({
      add: (value) => {
        setSet((prev) => {
          if (prev.has(value)) return prev; // Bail out if already present
          const next = new Set(prev);
          next.add(value);
          return next;
        });
      },
      delete: (value) => {
        setSet((prev) => {
          if (!prev.has(value)) return prev; // Bail out if missing
          const next = new Set(prev);
          next.delete(value);
          return next;
        });
      },
      toggle: (value) => {
        setSet((prev) => {
          const next = new Set(prev);
          if (next.has(value)) {
            next.delete(value);
          } else {
            next.add(value);
          }
          return next;
        });
      },
      clear: () => {
        setSet((prev) => (prev.size === 0 ? prev : new Set()));
      },
      reset: () => {
        setSet(new Set(initialValues));
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Merge native Set read properties/methods with reactive mutators
  return {
    set,
    size: set.size,
    has: useCallback((value) => set.has(value), [set]),
    ...actions,
  };
}
```

### Usage Example

`useSet` excels at multi-select lists, tag pickers, active filter chips, and bulk table row selection where $O(1)$ membership lookups (`has`) outperform `Array.includes`:

```js
import { useSet } from "./useSet";

const TAGS = ["React", "TypeScript", "Node.js", "GraphQL", "Docker"];

function TagSelector() {
  const { set: selectedTags, size, has, toggle, clear } = useSet(["React"]);

  return (
    <div>
      <div>
        {TAGS.map((tag) => {
          const active = has(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggle(tag)}
              aria-pressed={active}
            >
              {tag} {active ? "✓" : "+"}
            </button>
          );
        })}
      </div>

      <p>
        Selected ({size}): {[...selectedTags].join(", ") || "None"}
      </p>

      <button type="button" onClick={clear} disabled={size === 0}>
        Clear All
      </button>
    </div>
  );
}
```

### Key Design Details

- **Automatic no-op bailouts:** Calling `add(item)` when `item` is already in the `Set`, or `delete(item)` when it is absent, returns `prev` unchanged—preventing unnecessary re-renders when state did not actually change.
- **Stable action references:** Wrapping `add`, `delete`, `toggle`, and `clear` inside a single `useMemo` with functional `setSet(prev => ...)` updates guarantees their function identities never change across renders, making them safe to pass into `React.memo` child components.
- **$O(1)$ lookups vs. arrays:** Unlike storing selected IDs in a `useState([])` array (which requires $O(n)$ `.includes()` or `.filter()` scans on every item render), `has(id)` runs in constant $O(1)$ time regardless of collection size.
- **Read-only safety note:** Although `set` is returned directly so you can iterate over it (`[...set]`, `set.forEach`), avoid calling `set.add()` or `set.delete()` directly on the returned instance, as mutating it without calling the hook's helpers bypasses React's render cycle.

| Method / Property         | Behavior                                           | Triggers Re-render?                     |
| ------------------------- | -------------------------------------------------- | --------------------------------------- |
| **`add(value)`**          | Clones the `Set` and adds `value`                  | Only if `value` was not already present |
| **`delete(value)`**       | Clones the `Set` and removes `value`               | Only if `value` existed in the `Set`    |
| **`toggle(value)`**       | Adds `value` if absent, deletes if present         | Always                                  |
| **`clear()`**             | Replaces with an empty `new Set()`                 | Only if `size` was greater than `0`     |
| **`reset()`**             | Restores the initial values passed to `useSet`     | Always                                  |
| **`has(value)` / `size**` | Reads membership and item count from current `Set` | Read-only                               |

You can extend `useSet` with reactive set-theory operations—**`union`**, **`intersection`**, **`difference`**, and **`symmetricDifference`**—that accept any iterable (another `Set`, an array, or a generator) and update state immutably, bailing out automatically if the resulting set is identical to the current one.

### Extended Implementation

Each operation checks whether the resulting set differs in size or membership from `prev` before committing a new `Set` reference, preventing unnecessary re-renders when an operation produces no actual change:

```javascript
import { useState, useCallback, useMemo } from "react";

function areSetsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const item of a) {
    if (!b.has(item)) return false;
  }
  return true;
}

export function useSet(initialValues) {
  const [set, setSet] = useState(() => new Set(initialValues));

  const actions = useMemo(
    () => ({
      add: (value) => {
        setSet((prev) => {
          if (prev.has(value)) return prev;
          const next = new Set(prev);
          next.add(value);
          return next;
        });
      },
      delete: (value) => {
        setSet((prev) => {
          if (!prev.has(value)) return prev;
          const next = new Set(prev);
          next.delete(value);
          return next;
        });
      },
      toggle: (value) => {
        setSet((prev) => {
          const next = new Set(prev);
          if (next.has(value)) {
            next.delete(value);
          } else {
            next.add(value);
          }
          return next;
        });
      },
      clear: () => {
        setSet((prev) => (prev.size === 0 ? prev : new Set()));
      },
      reset: () => {
        setSet((prev) => {
          const next = new Set(initialValues);
          return areSetsEqual(prev, next) ? prev : next;
        });
      },

      // --- Set-Theory Mutators ---

      // Adds all items from `other` into the current set (A ∪ B)
      union: (other) => {
        setSet((prev) => {
          const next = new Set(prev);
          let changed = false;
          for (const item of other) {
            if (!next.has(item)) {
              next.add(item);
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },

      // Keeps only items present in both the current set and `other` (A ∩ B)
      intersection: (other) => {
        setSet((prev) => {
          const otherSet = other instanceof Set ? other : new Set(other);
          const next = new Set();
          for (const item of prev) {
            if (otherSet.has(item)) {
              next.add(item);
            }
          }
          return next.size === prev.size ? prev : next;
        });
      },

      // Removes all items found in `other` from the current set (A \ B)
      difference: (other) => {
        setSet((prev) => {
          const next = new Set(prev);
          let changed = false;
          for (const item of other) {
            if (next.delete(item)) {
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },

      // Keeps items in either set, but not both (A Δ B)
      symmetricDifference: (other) => {
        setSet((prev) => {
          const otherSet = other instanceof Set ? other : new Set(other);
          const next = new Set(prev);
          for (const item of otherSet) {
            if (next.has(item)) {
              next.delete(item);
            } else {
              next.add(item);
            }
          }
          return areSetsEqual(prev, next) ? prev : next;
        });
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Non-mutating read-only comparisons
  const isSubsetOf = useCallback(
    (other) => {
      const otherSet = other instanceof Set ? other : new Set(other);
      if (set.size > otherSet.size) return false;
      for (const item of set) {
        if (!otherSet.has(item)) return false;
      }
      return true;
    },
    [set],
  );

  const isSupersetOf = useCallback(
    (other) => {
      for (const item of other) {
        if (!set.has(item)) return false;
      }
      return true;
    },
    [set],
  );

  return {
    set,
    size: set.size,
    has: useCallback((value) => set.has(value), [set]),
    isSubsetOf,
    isSupersetOf,
    ...actions,
  };
}
```

### Usage Example: Bulk Permission & Role Manager

Set-theory operations simplify bulk permission updates, multi-select table actions ("Select All Visible", "Deselect Group"), and role comparisons:

```js
import { useSet } from "./useSet";

const ALL_PERMISSIONS = ["read", "write", "delete", "export", "admin"];
const EDITOR_PRESET = ["read", "write", "export"];
const DANGEROUS_PERMISSIONS = ["delete", "admin"];

function RolePermissionEditor() {
  const {
    set: permissions,
    has,
    toggle,
    union,
    intersection,
    difference,
    symmetricDifference,
    isSupersetOf,
  } = useSet(["read"]);

  const isFullEditor = isSupersetOf(EDITOR_PRESET);

  return (
    <div>
      <div>
        {ALL_PERMISSIONS.map((perm) => (
          <label key={perm} style={{ marginRight: 12 }}>
            <input
              type="checkbox"
              checked={has(perm)}
              onChange={() => toggle(perm)}
            />
            {perm}
          </label>
        ))}
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button type="button" onClick={() => union(EDITOR_PRESET)}>
          Grant Editor Preset (Union)
        </button>
        <button type="button" onClick={() => difference(DANGEROUS_PERMISSIONS)}>
          Revoke High-Risk (Difference)
        </button>
        <button type="button" onClick={() => intersection(EDITOR_PRESET)}>
          Keep Only Editor Perms (Intersection)
        </button>
        <button
          type="button"
          onClick={() => symmetricDifference(ALL_PERMISSIONS)}
        >
          Invert Selection (Symmetric Diff)
        </button>
      </div>

      <p>
        Active ({permissions.size}): {[...permissions].join(", ") || "None"}
        {isFullEditor && " — Has all Editor permissions"}
      </p>
    </div>
  );
}
```

### Operation Reference

| Method                           | Set Notation    | Input                         | Re-render Bailout Condition                    |
| -------------------------------- | --------------- | ----------------------------- | ---------------------------------------------- |
| **`union(other)`**               | $A \cup B$      | Any iterable (`Set`, `Array`) | Every element in `other` was already in $A$    |
| **`intersection(other)`**        | $A \cap B$      | Any iterable (`Set`, `Array`) | Every element in $A$ also existed in `other`   |
| **`difference(other)`**          | $A \setminus B$ | Any iterable (`Set`, `Array`) | None of the elements in `other` existed in $A$ |
| **`symmetricDifference(other)`** | $A \Delta B$    | Any iterable (`Set`, `Array`) | `other` was empty                              |
| **`isSubsetOf(other)`**          | $A \subseteq B$ | Any iterable (`Set`, `Array`) | Read-only boolean check                        |
| **`isSupersetOf(other)`**        | $A \supseteq B$ | Any iterable (`Set`, `Array`) | Read-only boolean check                        |

### Performance & Compatibility Notes

- **Accepts any iterable:** Passing an array (`union(['a', 'b'])`), another `Set` (`difference(otherSet)`), or even a `Map.keys()` iterator works seamlessly without requiring manual conversion at the call site.
- **Native ES2025 `Set` methods:** Modern runtimes (Node 22+, Chrome 122+, Firefox 127+, Safari 17+) natively implement `Set.prototype.union()`, `.intersection()`, `.difference()`, and `.symmetricDifference()`. The manual loops above work identically across all browser targets without requiring polyfills, while still performing short-circuiting no-op checks so React skips redundant renders.
