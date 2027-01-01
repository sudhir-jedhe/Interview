# The Sparse Diff Pattern (Recommended for Scalable Forms)

Dirty-state tracking without copying full props into state comes down to **storing only the diff (changeset) or computing dirtiness against a snapshot** rather than keeping a parallel copy of the entire record.

---

### 1. The Sparse Diff Pattern (Recommended for Scalable Forms)

Instead of duplicating the full initial record into state, initialize local state as an empty delta map (`{}`). The form displays the patched value during render, and dirtiness is simply whether the diff has keys.

```js
interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
}

function UserSettings({ user, onSave }: { user: User; onSave: (diff: Partial<User>) => void }) {
  // Only store fields the user touched
  const [draftDiff, setDraftDiff] = useState<Partial<User>>({});

  // Merge the base entity with the active diff during render
  const formValues: User = { ...user, ...draftDiff };

  // Dirty state is completely derived: no redundant flags
  const isDirty = Object.keys(draftDiff).length > 0;

  const updateField = <K extends keyof User>(key: K, value: User[K]) => {
    setDraftDiff((prev) => {
      // Reverting back to original value? Clean up the diff key automatically.
      if (value === user[key]) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const reset = () => setDraftDiff({});

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(draftDiff); }}>
      <input
        value={formValues.name}
        onChange={(e) => updateField("name", e.target.value)}
      />
      <input
        value={formValues.email}
        onChange={(e) => updateField("email", e.target.value)}
      />

      {isDirty && <p className="warning">You have unsaved changes!</p>}
      <button type="submit" disabled={!isDirty}>Save</button>
      <button type="button" onClick={reset} disabled={!isDirty}>Discard</button>
    </form>
  );
}

```

**Why this works:**

- Background cache updates to unmodified fields (like `bio` updated by a collaborator or server-sent event) reflect immediately without blowing away the user's edits.
- Resetting is an empty object (`setDraftDiff({})`).
- The payload sent to the API is already a clean `PATCH` payload (`draftDiff`).

---

### 2. Uncontrolled Forms with Native `defaultValue`

If the form does not require input-by-input validation as the user types, let the browser maintain input state using `defaultValue` and a `FormData` snapshot on change.

```js
function NativeDirtyForm({ initialData, onSubmit }: { initialData: Record<string, string>; onSubmit: (data: FormData) => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isDirty, setIsDirty] = useState(false);

  const checkDirty = () => {
    if (!formRef.current) return;
    const current = new FormData(formRef.current);

    // Check if any field differs from initialData
    const hasChanges = Array.from(current.entries()).some(
      ([key, val]) => String(val) !== (initialData[key] ?? "")
    );
    setIsDirty(hasChanges);
  };

  return (
    <form
      ref={formRef}
      onChange={checkDirty}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(new FormData(e.currentTarget));
      }}
    >
      <input name="username" defaultValue={initialData.username} />
      <input name="email" defaultValue={initialData.email} />

      <button disabled={!isDirty}>Save Changes</button>
    </form>
  );
}

```

---

### 3. Handling Unsaved Change Prompts (Router & Tab Navigation)

To block tab closures and back/forward navigation when `isDirty` is true:

#### A. Browser Level (Reload / Close Tab)

```js
useEffect(() => {
  if (!isDirty) return;

  const handleBeforeUnload = (e: BeforeUnloadEvent) => {
    e.preventDefault();
    // Modern browsers require setting returnValue to trigger the confirmation dialog
    e.returnValue = "";
  };

  window.addEventListener("beforeunload", handleBeforeUnload);
  return () => window.removeEventListener("beforeunload", handleBeforeUnload);
}, [isDirty]);

```

#### B. In-App Navigation (React Router v6/v7)

Use the framework blocker hook (such as `useBlocker`) fed directly by the derived `isDirty`:

```js
import { useBlocker } from "react-router-dom";

function useUnsavedChangesWarning(isDirty: boolean) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname
  );

  return blocker; // Use blocker.state === "blocked" to show a custom modal with proceed() / reset()
}

```

Deeply nested structures and dynamic lists trip up naive dirty-tracking because full recursive comparisons (like `lodash.isEqual` or JSON stringification) on every keystroke run in $O(N)$ time, blocking the main thread on large datasets.

Here are the three production-grade patterns to track dirty state deeply without the performance hit:

---

### 1. The Path-Keyed Change Map (Flattened Diffs)

Instead of cloning and modifying a deep nested object tree, track changes as a flat dictionary keyed by a JSON path (e.g., `"users.0.addresses.primary.street"`).

Dirtiness becomes an $O(1)$ check: **`dirtyFields.size > 0`**.

```js
import { useState, useCallback, useMemo } from "react";

type Path = string;

// Helper: Safely retrieve nested values via dot notation
function getNestedValue(obj: any, path: string) {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
}

export function usePathDirtyTracker<T extends Record<string, any>>(initialData: T) {
  // Store only edited paths and their draft values
  const [diffs, setDiffs] = useState>(() => new Map());

  const setField = useCallback((path: Path, nextValue: any) => {
    setDiffs((prev) => {
      const originalValue = getNestedValue(initialData, path);
      const next = new Map(prev);

      // Value restored to initial? Evict key to restore cleanliness
      if (Object.is(originalValue, nextValue)) {
        next.delete(path);
      } else {
        next.set(path, nextValue);
      }
      return next;
    });
  }, [initialData]);

  const isDirty = diffs.size > 0;

  const getValue = useCallback((path: Path) => {
    if (diffs.has(path)) {
      return diffs.get(path);
    }
    return getNestedValue(initialData, path);
  }, [diffs, initialData]);

  const reset = useCallback(() => setDiffs(new Map()), []);

  return { isDirty, setField, getValue, reset, dirtyCount: diffs.size };
}

```

**Why this stays fast:**

- Typing in a nested input only runs a single primitive check (`Object.is(original, current)`).
- You avoid deep-cloning sibling arrays or untouched nested objects.

---

### 2. Array Tracking with Stable Identity Keys

Arrays often cause false-positive dirtiness when reordered, or cause performance drops when items are inserted/removed in large collections.

Track array changes using **Sets of mutated, added, or deleted unique IDs**:

```js
interface ArrayDeltaTracker<T extends { id: string }> {
  added: Set<string>;
  deleted: Set<string>;
  modified: Set<string>;
}

// State footprint: Sets of IDs instead of duplicated object lists
const [arrayDiff, setArrayDiff] = useState<ArrayDeltaTracker<Item>>({
  added: new Set(),
  deleted: new Set(),
  modified: new Set(),
});

const isArrayDirty =
  arrayDiff.added.size > 0 ||
  arrayDiff.deleted.size > 0 ||
  arrayDiff.modified.size > 0;

```

When an array reorders, you only compare an array of IDs `[id1, id2, id3]` against initial order `[id1, id3, id2]` rather than deep-comparing entire item payloads.

---

### 3. Structural Sharing with Proxy / Immer Patch Listeners

If you use tools like Immer, you do not need to manually compute diffs. Immer exposes **JSON Patches** that record the exact operational deltas during drafting.

```js
import { produceWithPatches, enablePatches, Patch } from "immer";
enablePatches();

function updateComplexState(baseState: BigData, recipe: (draft: BigData) => void) {
  // Returns [nextState, forwardPatches, inversePatches]
  const [nextState, patches, inversePatches] = produceWithPatches(baseState, recipe);

  // If patches array has items, a mutation occurred
  const isDirty = patches.length > 0;

  return { nextState, isDirty, patches };
}

```

---

### Performance Comparison

| Approach                                | Dirty Check Speed                 | Keystroke Cost                   | Best Used For                           |
| --------------------------------------- | --------------------------------- | -------------------------------- | --------------------------------------- |
| **Deep Equality (`isEqual`)**           | $O(N)$ (Scans entire tree)        | Heavy (lags on large forms)      | Simple small forms (<20 fields)         |
| **Path-Keyed Map (`Map<string, val>`)** | **$O(1)$** (`map.size > 0`)       | Microsecond (Primitive equality) | Complex nested objects & trees          |
| **ID Delta Sets (`Set<ID>`)**           | **$O(1)$** (`set.size > 0`)       | Negligible                       | Reorderable lists, dynamic rows         |
| **Immer Patches**                       | **$O(1)$** (`patches.length > 0`) | Fast (Structural sharing)        | Highly complex nested state transitions |

How do you cleanly unflatten and reconstruct a nested API payload from a flat path-keyed diff map upon submit?

Reconstructing nested objects and arrays from flat dot-notation paths requires handling two key challenges: parsing numeric tokens into arrays versus objects, and guarding against prototype pollution.

---

### 1. Robust Unflatten Utility (Safe & Array-Aware)

This helper parses path keys (e.g., `"users.0.addresses.street"`) and constructs the corresponding nested hierarchy.

```typescript
type DiffMap = Map<string, any> | Record<string, any>;

/**
 * Converts a flat path map into a deeply nested object/array structure.
 * Prevents prototype pollution and infers arrays when keys are numeric.
 */
export function unflattenDiff(diffs: DiffMap): Record<string, any> {
  const entries =
    diffs instanceof Map ? Array.from(diffs.entries()) : Object.entries(diffs);
  const root: Record<string, any> = {};

  for (const [path, value] of entries) {
    const segments = path.split(".");
    let current: any = root;

    for (let i = 0; i < segments.length; i++) {
      const key = segments[i];

      // Guard against prototype pollution attacks
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        continue;
      }

      const isLast = i === segments.length - 1;

      if (isLast) {
        current[key] = value;
      } else {
        const nextKey = segments[i + 1];
        const isNextIndex = /^\d+$/.test(nextKey);

        if (
          !(key in current) ||
          typeof current[key] !== "object" ||
          current[key] === null
        ) {
          // Initialize as Array if next segment is numeric, otherwise Object
          current[key] = isNextIndex ? [] : {};
        }

        current = current[key];
      }
    }
  }

  return root;
}
```

---

### 2. Choosing the Target Payload Strategy

Depending on API design, you either send **only the changed branches** (`PATCH`) or the **complete rehydrated entity** (`PUT`/`POST`).

#### Strategy A: Sparse Nested Diff (For `PATCH` APIs)

Calling `unflattenDiff(diffs)` directly creates a minimal nested payload containing only modified branches:

```typescript
// Input diff map:
const diffs = new Map([
  ["user.profile.firstName", "Alex"],
  ["user.contacts.0.phone", "555-0199"],
]);

const patchPayload = unflattenDiff(diffs);

// Output:
// {
//   user: {
//     profile: { firstName: "Alex" },
//     contacts: [{ phone: "555-0199" }]
//   }
// }
```

#### Strategy B: Full Rehydrated Payload (For `PUT` APIs)

When the endpoint expects the entire original object with diffs applied, use `structuredClone` on the initial entity and set the values along the paths:

```typescript
export function applyDiffToOriginal<T extends Record<string, any>>(
  original: T,
  diffs: DiffMap,
): T {
  // Deep clone to keep the original entity immutable
  const cloned = structuredClone(original);
  const entries =
    diffs instanceof Map ? Array.from(diffs.entries()) : Object.entries(diffs);

  for (const [path, value] of entries) {
    const segments = path.split(".");
    let current: any = cloned;

    for (let i = 0; i < segments.length - 1; i++) {
      const key = segments[i];
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        break;
      }
      current = current?.[key];
    }

    const lastKey = segments[segments.length - 1];
    if (current && typeof current === "object") {
      current[lastKey] = value;
    }
  }

  return cloned;
}
```

---

### 3. Integration in Form Submission

In your form submission handler, plug in the target reconstruction function directly:

```js
async function handleSubmit(event: React.FormEvent) {
  event.preventDefault();

  if (!isDirty) return;

  // 1. Reconstruct sparse diff payload
  const payload = unflattenDiff(diffs);

  // 2. Dispatch to API
  await api.patch(`/users/${userId}`, payload);

  // 3. Clear dirty state on success
  reset();
}

```
