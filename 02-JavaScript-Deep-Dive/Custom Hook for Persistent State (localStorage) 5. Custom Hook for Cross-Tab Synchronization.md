# **4. Custom Hook for Persistent State (localStorage)**

# **5. Custom Hook for Cross-Tab Synchronization**

These are two important React + TypeScript interview exercises.

We will build:

1. `useLocalStorage` – persist React state across page refreshes.
2. `useSessionStorage` – persist state for the current tab session.
3. `useCrossTabStorage` – synchronize localStorage changes across browser tabs.
4. Handle invalid JSON, storage errors, functional updates, and cleanup.

## **1. Build&#x20;**`useLocalStorage`**&#x20;custom hook**

### **Requirements**

- Read initial value from localStorage.
- Store state in React.
- Update localStorage whenever state changes.
- Support functional state updates.
- Handle invalid JSON.
- Handle localStorage errors.
- Support TypeScript generics.

### **Implementation**

```typescript
import { useCallback, useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);

      return stored !== null ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = useCallback(
    (nextValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const newValue =
          typeof nextValue === "function"
            ? (nextValue as (prev: T) => T)(prev)
            : nextValue;

        try {
          localStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error("Unable to save localStorage", error);
        }

        return newValue;
      });
    },
    [key],
  );

  const removeValue = useCallback(() => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Unable to remove localStorage", error);
    }

    setValue(initialValue);
  }, [key, initialValue]);

  return [value, updateValue, removeValue];
}
```

### **Usage in React**

```typescript
function Profile() {
  const [name, setName, removeName] =
    useLocalStorage("username", "Guest");

  return (
    <div>
      <h2>Hello {name}</h2>

      <button onClick={() => setName("John")}>
        Set Name
      </button>

      <button onClick={() => setName(prev => prev + "!")}>
        Append !
      </button>

      <button onClick={removeName}>
        Reset
      </button>
    </div>
  );
}
```

### **What happens?**

**React state**

# **John**

**localStorage**

**username = "John"**

Page refresh

**React initializes from localStorage**

# **John**

**Important interview caveat:** This is a teaching implementation. For production, use a `useSyncExternalStore`-based approach or a carefully designed subscription layer when multiple components need to share the same key. Also consider SSR, changing keys, and storage write failures. The initializer above only reads the key on the first mount.

## **2. Build&#x20;**`useSessionStorage`**&#x20;custom hook**

The implementation is similar, but uses `sessionStorage`.

```typescript
import { useCallback, useState } from "react";

export function useSessionStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = sessionStorage.getItem(key);

      return stored !== null ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = useCallback(
    (nextValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const newValue =
          typeof nextValue === "function"
            ? (nextValue as (prev: T) => T)(prev)
            : nextValue;

        try {
          sessionStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error(error);
        }

        return newValue;
      });
    },
    [key],
  );

  const removeValue = useCallback(() => {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error(error);
    }

    setValue(initialValue);
  }, [key, initialValue]);

  return [value, updateValue, removeValue] as const;
}
```

### **Difference**

| Feature                   | localStorage     | sessionStorage                                      |
| ------------------------- | ---------------- | --------------------------------------------------- |
| Refresh                   | Persists         | Persists                                            |
| Close tab                 | Persists         | Cleared when tab session ends                       |
| Browser restart           | Usually persists | Normally cleared with tab session                   |
| Cross-tab synchronization | Storage event    | No general synchronization between independent tabs |
| Scope                     | Same origin      | Same origin and top-level browsing context          |

## **3. Build&#x20;**`useCrossTabStorage`**&#x20;custom hook**

This is the more interesting senior-level exercise.

### **Problem**

Imagine the user opens your application in two tabs.

**Tab A**

Updated

# **John**

Username

**Tab B**

Synchronized

# **John**

Username

If Tab A changes the username, Tab B should update automatically.

### **How does it work?**

The browser provides a `storage` event.

```javascript
window.addEventListener("storage", (event) => {
  console.log("Key:", event.key);
  console.log("New value:", event.newValue);
});
```

Important:

- The event fires in other same-origin documents.
- It does not fire in the document that made the change.
- `localStorage.clear()` produces an event with `key === null`.
- The event is not fired for `sessionStorage` changes in unrelated tabs.

### **Complete implementation**

```typescript
import { useCallback, useEffect, useState } from "react";

export function useCrossTabStorage<T>(key: string, initialValue: T) {
  const readValue = useCallback((): T => {
    try {
      const stored = localStorage.getItem(key);

      return stored !== null ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [value, setValue] = useState<T>(readValue);

  // Update local state and localStorage
  const updateValue = useCallback(
    (nextValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const newValue =
          typeof nextValue === "function"
            ? (nextValue as (prev: T) => T)(prev)
            : nextValue;

        try {
          localStorage.setItem(key, JSON.stringify(newValue));
        } catch (error) {
          console.error("Storage update failed", error);
        }

        return newValue;
      });
    },
    [key],
  );

  // Listen for changes from other tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (
        event.storageArea !== localStorage ||
        (event.key !== key && event.key !== null)
      ) {
        return;
      }

      setValue(readValue());
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, [key, readValue]);

  return [value, updateValue] as const;
}
```

### **Usage**

```typescript
function Username() {
  const [name, setName] =
    useCrossTabStorage("username", "Guest");

  return (
    <div>
      <h2>{name}</h2>

      <button onClick={() => setName("John")}>
        Set John
      </button>

      <button onClick={() => setName("Alex")}>
        Set Alex
      </button>
    </div>
  );
}
```

This synchronizes changes made through other tabs. The current tab updates directly through React state.

## **4. Important senior-level edge cases**

| Scenario                       | Expected behavior                 |
| ------------------------------ | --------------------------------- |
| Invalid JSON                   | Return fallback value             |
| localStorage unavailable       | Keep application usable in memory |
| User refreshes                 | Read persisted value              |
| Another tab changes key        | Update current tab                |
| Another tab removes key        | Restore initial value             |
| Another tab calls `clear()`    | Refresh from storage              |
| Component unmounts             | Remove event listener             |
| Two tabs update simultaneously | Last write may win                |
| Storage quota exceeded         | Catch write error                 |
| Storage key changes            | Re-read the new key               |

### **Race condition: Two tabs update simultaneously**

Imagine:

- Tab A reads counter = 5.
- Tab B reads counter = 5.
- Tab A increments to 6.
- Tab B increments to 6.

Expected result: 7.

Actual result with ordinary localStorage updates: potentially 6.

Why?

localStorage does not provide atomic read-modify-write transactions.

For stronger cross-tab coordination, use IndexedDB transactions, or a dedicated coordination mechanism such as Web Locks where supported.

### **Another important limitation**

The `storage` event is a notification mechanism, not a transactional synchronization system.

It does not guarantee conflict-free updates.

For a shopping cart or financial transaction workflow, use a server-authoritative data model rather than relying on localStorage as the source of truth.

## **5. Practical comparison**

| Hook                 | Persistence         | Cross-tab sync | Best use                                   |
| -------------------- | ------------------- | -------------- | ------------------------------------------ |
| `useLocalStorage`    | Yes                 | No             | Theme, preferences                         |
| `useSessionStorage`  | Current tab session | No             | Temporary form state                       |
| `useCrossTabStorage` | Yes                 | Yes            | Shared preferences, simple shared UI state |

**Security reminder:** Do not store access tokens, refresh tokens, passwords, or sensitive financial data in localStorage or sessionStorage. JavaScript executing in the origin can read them.

## **6. Interview practice**

**Test your understanding**

Select a question to reveal the answer.

1\. Why doesn't the storage event fire in the same tab?Because the browser dispatches it to other relevant documents, not the document that performed the storage change.2. Why use JSON.stringify and JSON.parse?Web Storage stores string values. Serialization converts supported JavaScript data into strings and parsing reconstructs the value.3. What happens if two tabs update the same counter?A read-modify-write race can lose updates. Web Storage does not provide atomic transactions.4. Why clean up the storage event listener?To prevent callbacks from running after unmount and avoid unnecessary subscriptions or memory leaks.5. Can sessionStorage synchronize across tabs?Not generally. Its storage events are scoped to the same top-level browsing context, unlike localStorage events.6. What is a better React primitive for external storage subscriptions?useSyncExternalStore, which provides a React-compatible subscription and snapshot model.

**Next implementation challenge:** Build a production-grade `usePersistentState` using `useSyncExternalStore`, supporting multiple components, multiple tabs, dynamic storage keys, SSR, and graceful storage failures. This is a strong senior React interview exercise.
