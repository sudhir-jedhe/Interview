***useObjectState.md***

# `useObjectState` – Custom React Hook

A common React pattern is creating a custom hook that behaves like `setState` from class components by **merging object updates instead of replacing them**. This is often referred to as `useObjectState`. [\[learnhooks.dev\]](https://learnhooks.dev/articles/simplify-complex-state-management), [\[github.com\]](https://github.com/thers/use-object-state)

---

# Basic Implementation

```tsx
import { useState } from "react";

function useObjectState<T extends object>(initialState: T) {
  const [state, setState] = useState(initialState);

  const updateState = (updates: Partial<T>) => {
    setState((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  return [state, updateState] as const;
}
```

---

# Usage

```tsx
function Profile() {
  const [user, setUser] = useObjectState({
    name: "",
    email: "",
    age: 0,
  });

  return (
    <div>
      <input
        value={user.name}
        onChange={(e) =>
          setUser({
            name: e.target.value,
          })
        }
      />

      <input
        value={user.email}
        onChange={(e) =>
          setUser({
            email: e.target.value,
          })
        }
      />
    </div>
  );
}
```

---

# Advanced Version (Supports Function Updates)

This is the version I recommend for interviews because it handles React state batching correctly. Similar discussions around object-state merging note the importance of supporting functional updates when state depends on previous state. [\[stackoverflow.com\]](https://stackoverflow.com/questions/55342406/updating-and-merging-state-object-using-react-usestate-hook), [\[stackoverflow.com\]](https://stackoverflow.com/questions/60921604/create-custom-hook-to-override-usestate-hook-and-merge-object-properties-reac)

```tsx
import { useState } from "react";

type Update<T> = Partial<T> | ((prev: T) => Partial<T>);

export function useObjectState<T extends object>(initialState: T) {
  const [state, setState] = useState(initialState);

  const updateState = (update: Update<T>) => {
    setState((prev) => {
      const updates = typeof update === "function" ? update(prev) : update;

      return {
        ...prev,
        ...updates,
      };
    });
  };

  return [state, updateState] as const;
}
```

---

# Usage

```tsx
const [counter, setCounter] = useObjectState({
  count: 0,
  total: 100,
});

const increment = () => {
  setCounter((prev) => ({
    count: prev.count + 1,
  }));
};
```

---

# Form Handling Example

```tsx
const [form, setForm] = useObjectState({
  firstName: "",
  lastName: "",
  email: "",
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setForm({
    [e.target.name]: e.target.value,
  });
};
```

```tsx
<input
  name="firstName"
  value={form.firstName}
  onChange={handleChange}
/>

<input
  name="lastName"
  value={form.lastName}
  onChange={handleChange}
/>

<input
  name="email"
  value={form.email}
  onChange={handleChange}
/>
```

---

# Even Better API

```tsx
function useObjectState<T extends object>(initialState: T) {
  const [state, setState] = useState(initialState);

  const merge = (updates: Partial<T>) => {
    setState((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const reset = () => {
    setState(initialState);
  };

  return {
    state,
    merge,
    reset,
  };
}
```

Usage:

```tsx
const { state, merge, reset } = useObjectState({
  name: "",
  age: 0,
});

merge({
  name: "Sudhir",
});

reset();
```

---

# Senior Interview Discussion

### Why useObjectState?

React's `useState` **replaces** state:

```tsx
setUser({
  name: "John",
});
```

Result:

```tsx
{
  name: "John";
}
```

Other fields are lost.

`useObjectState` merges:

```tsx
setUser({
  name: "John",
});
```

Result:

```tsx
{
  name: "John",
  email: "john@test.com",
  age: 30
}
```

---

# Common Enhancements

```text
✅ reset()
✅ deep merge
✅ undo/redo
✅ localStorage persistence
✅ validation
✅ nested property updates
✅ TypeScript generics
✅ Immer integration
```

### Interview Answer

> `useObjectState` is a custom hook built on top of `useState` that merges object updates rather than replacing the entire object. It is particularly useful for forms and complex object state management where multiple fields need independent updates. [\[learnhooks.dev\]](https://learnhooks.dev/articles/simplify-complex-state-management), [\[usehooks.com\]](https://usehooks.com/useobjectstate)

`useObjectState` is a custom React hook that restores class-component-style shallow state merging (`this.setState`) to functional components. Unlike React's standard `useState` (which completely replaces the existing state value on update), `useObjectState` accepts either a partial object or an updater callback and automatically shallow-merges the returned keys into the existing state object.

### Implementation

```javascript
import { useState, useCallback } from 'react';

function isPlainObject(value) {
  return Object.prototype.toString.call(value) === '[object Object]';
}

export function useObjectState(initialValue = {}) {
  const [state, setState] = useState(() =>
    isPlainObject(initialValue) ? initialValue : {}
  );

  const handleUpdate = useCallback((arg) => {
    setState((prevState) => {
      const updates = typeof arg === 'function' ? arg(prevState) : arg;

      // Ignore non-object updates or null to keep state shape intact
      if (!isPlainObject(updates)) return prevState;

      // Bail out if every incoming key already matches prevState via Object.is
      const keys = Object.keys(updates);
      const hasChanges = keys.some(
        (key) => !Object.is(prevState[key], updates[key])
      );

      if (!hasChanges) return prevState;

      return {
        ...prevState,
        ...updates,
      };
    });
  }, []);

  return [state, handleUpdate];
}

```

### Usage Example

`useObjectState` eliminates repetitive `{ ...prev, field: value }` spreading across multi-field forms, filter panels, and UI configuration state:

```jsx
import { useObjectState } from './useObjectState';

function ProfileSettingsForm() {
  const [form, updateForm] = useObjectState({
    username: 'alex_dev',
    email: 'alex@example.com',
    notifications: true,
    loginCount: 0,
  });

  const handleReset = () => {
    updateForm({
      username: 'alex_dev',
      email: 'alex@example.com',
      notifications: true,
      loginCount: 0,
    });
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label>
          Username:
          <input
            type="text"
            value={form.username}
            // Partial object merge: preserves email, notifications, and loginCount
            onChange={(e) => updateForm({ username: e.target.value })}
          />
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={form.notifications}
            // Functional updater merge: receives latest prevState safely
            onChange={() =>
              updateForm((prev) => ({ notifications: !prev.notifications }))
            }
          />
          Enable Email Notifications
        </label>
      </div>

      <div>
        <button
          type="button"
          onClick={() =>
            updateForm((prev) => ({ loginCount: prev.loginCount + 1 }))
          }
        >
          Increment Login Count ({form.loginCount})
        </button>

        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
}

```

### Key Behaviors & Trade-Offs

* **Shallow merge only:** Like class `this.setState`, `useObjectState` merges top-level properties (`{ ...prevState, ...updates }`). If your state contains nested objects (e.g., `user.address.city`), updating `address` requires spreading that nested level or using a deep-merge / `useImmer` helper.
* **No-op bailout:** Checking `Object.is(prevState[key], updates[key])` before creating `{ ...prevState, ...updates }` ensures that calling `updateForm({ username: 'alex_dev' })` when `username` is already `'alex_dev'` returns `prevState` unchanged and skips a redundant re-render.
* **Referentially stable updater:** Because `handleUpdate` relies on `setState((prevState) => ...)` with an empty dependency array `[]`, its function reference never changes across renders—making it safe to pass directly into `React.memo` child components.

| Feature                        | `useState` (Built-in)                       | `useObjectState` (Custom)                 |
| ------------------------------ | ------------------------------------------- | ----------------------------------------- |
| **Partial object update**      | Replaces entire object (drops omitted keys) | Shallow-merges keys into existing object  |
| **Updater callback**           | `setState(prev => ({ ...prev, a: 1 }))`     | `updateState(prev => ({ a: 1 }))`         |
| **Nested objects**             | Manual spreading required                   | Manual spreading required (shallow merge) |
| **Updater function stability** | Stable                                      | Stable (`useCallback(..., [])`)           |
