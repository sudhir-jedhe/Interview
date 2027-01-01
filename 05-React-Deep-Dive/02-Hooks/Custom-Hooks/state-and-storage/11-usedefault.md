# Implementation

`useDefault` is a custom React hook that wraps `useState` and automatically falls back to a specified `defaultValue` whenever the state is set to `null` or `undefined`. It mirrors `useState`'s `[state, setState]` tuple signature, eliminating defensive null-coalescing checks (`value ?? defaultValue`) throughout your JSX and event handlers.

### Implementation

```javascript
import { useState, useCallback } from "react";

export function useDefault(initialValue, defaultValue) {
  const [state, setState] = useState(initialValue);

  const resolvedState =
    state === undefined || state === null ? defaultValue : state;

  const setDefaultState = useCallback((nextValue) => {
    setState(nextValue);
  }, []);

  return [resolvedState, setDefaultState];
}
```

### Usage Example: User Profile & Theme Selector

`useDefault` shines when working with nullable API responses, removable user preferences, or clearable form selections where clearing a value (`setState(null)`) should immediately restore a safe fallback:

```js
import { useDefault } from "./useDefault";

function DisplayNameSettings() {
  // Starts as 'Alex', falls back to 'Anonymous Guest' whenever set to null or undefined
  const [displayName, setDisplayName] = useDefault("Alex", "Anonymous Guest");

  return (
    <div>
      <p>
        Active Display Name: <strong>{displayName}</strong>
      </p>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => setDisplayName("Jordan")}>
          Set to &quot;Jordan&quot;
        </button>

        {/* Setting null or undefined triggers the fallback automatically */}
        <button type="button" onClick={() => setDisplayName(null)}>
          Clear Name (Fallback)
        </button>

        {/* Falsy values like '' or 0 are preserved intentionally */}
        <button type="button" onClick={() => setDisplayName("")}>
          Set Empty String
        </button>
      </div>
    </div>
  );
}
```

### Key Design Details & Edge Cases

- **Nullish-only fallback (`null` and `undefined`):** Checking `state === undefined || state === null` (equivalent to `state ?? defaultValue`) ensures valid falsy values—such as `0`, `false`, `""`, or `NaN`—are preserved rather than accidentally overwritten by `defaultValue`.
- **Derived resolution during render:** Computing `resolvedState` directly during render instead of intercepting inside `setState` means that if `defaultValue` is a dynamic prop from a parent component and changes later while `state` is `null`, the component immediately reflects the updated `defaultValue` without needing an extra effect.
- **Functional updater compatibility:** Because `setDefaultState` forwards directly to `useState`'s setter, functional updates like `setCount((prev) => prev + 1)` work out of the box. Note that `prev` inside the updater receives the raw internal `state` (which could be `null` or `undefined`), so use `setCount((prev) => (prev ?? defaultValue) + 1)` if performing arithmetic on a nullable state.

| Input / Action                      | Internal `state` | Returned `resolvedState`            |
| ----------------------------------- | ---------------- | ----------------------------------- |
| **`useDefault('Alex', 'Guest')`**   | `'Alex'`         | `'Alex'`                            |
| **`useDefault(null, 'Guest')`**     | `null`           | `'Guest'`                           |
| **`setState(undefined)`**           | `undefined`      | `'Guest'`                           |
| **`setState('')` or `setState(0)**` | `''` / `0`       | `''` / `0` (falsy values preserved) |

return types" query="Convert useDefault to TypeScript so the initial state accepts T | null | undefined while the returned state is strictly typed as NonNullable
