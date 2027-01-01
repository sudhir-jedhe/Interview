# The Front-End State Taxonomy

In **Front-End System Design**, **State Management** refers to the architecture, patterns, and tools used to store, update, and share data across an application's user interface.

As a web application grows, managing how state transitions flow—from form inputs and UI toggles to cached server APIs and persistent user sessions—is what separates a fragile application from a fast, scalable, and seamless user experience.

---

## 1. The Front-End State Taxonomy

To design a scalable architecture, state should be categorized by its **scope and ownership** rather than dumping all application data into a single global store.

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FRONT-END STATE TAXONOMY                            │
│                                                                             │
│  1. LOCAL COMPONENT STATE  ──► Form inputs, open/close toggles, hover tabs   │
│  2. LIFTED / SHARED STATE  ──► Parent-child component coordination          │
│  3. GLOBAL APP STATE       ──► User auth session, active theme, cart count │
│  4. SERVER / API STATE     ──► Cached database records, paginated queries   │
│  5. URL / ROUTER STATE     ──► Search filters, pagination, active tab IDs   │
└─────────────────────────────────────────────────────────────────────────────┘

```

---

## 2. Core State Management Techniques & Patterns

### Technique 1: Local & Lifted Component State (`useState`, `useReducer`)

- **Scope:** Isolated to a single component or shared between an immediate parent and its direct children.
- **When to Use:** Ephemeral UI behaviors that no other part of the application needs to know about (e.g., whether a dropdown modal is currently expanded, or the current character count in a text field).
- **Rule of Thumb:** Keep state as close to where it is consumed as possible to minimize unnecessary component re-renders higher up the DOM tree.

```js
// Lifted State Example: Parent coordinates child state transitions
import React, { useState } from "react";

export function SearchFilterContainer() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <SearchInput query={query} onChange={setQuery} />
      <SearchResults query={query} />
    </div>
  );
}
```

---

### Technique 2: Global State & Context (`React Context`, `Zustand`, `Redux Toolkit`)

- **Scope:** Accessible across deep component hierarchies without manually passing props through every intermediate layout layer ("prop drilling").
- **When to Use:** Truly global user session state, such as authentication tokens, user profile info, shopping cart contents, or app-wide theme preferences.

#### Modern Lightweight Choice: Zustand

Instead of verbose Redux boilerplate, modern React systems frequently use lightweight, unopinionated stores like **Zustand** or **Jotai**.

```typescript
// src/store/useAuthStore.ts
import { create } from "zustand";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

#### Consuming Global State in a Component

```js
export const HeaderUserProfile = () => {
  // Subscribes ONLY to 'user' slice — prevents re-rendering on unrelated store updates
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  if (!user) return <button>Sign In</button>;

  return (
    <div>
      <span>Welcome, {user.name}</span>
      <button onClick={logout}>Log Out</button>
    </div>
  );
};
```

---

### Technique 3: Server State Management (`TanStack Query` / `SWR` / `Apollo Client`)

- **Scope:** Async data fetched from backend databases or APIs.
- **The Paradigm Shift:** Historically, developers stored API payloads inside global Redux stores. In modern architecture, **Server State is treated as a separate domain** from Client State.
- **Why Separate It?** Server data introduces unique async concerns: caching, deduplication, background revalidation, stale-time invalidation, and retry logic. Modern data-fetching libraries handle these out-of-the-box.

```js
// Managing asynchronous server state effortlessly
import { useQuery } from '@tanstack/react-query';

export function ProductCatalog({ category }: { category: string }) {
  const { data: products, isPending, error } = useQuery({
    queryKey: ['products', category],
    queryFn: () => fetch(`/api/products?category=${category}`).then((r) => r.json()),
    staleTime: 1000 * 60 * 5, // 5 minute automatic in-memory cache
  });

  if (isPending) return <div>Loading items...</div>;
  if (error) return <div>Failed to load catalog.</div>;

  return (
    <ul>
      {products.map((p: any) => (
        <li key={p.id}>{p.name} - ${p.price}</li>
      ))}
    </ul>
  );
}

```

---

### Technique 4: URL Query Parameter State (`useSearchParams`, `nuqs`)

- **Scope:** Shareable, bookmarkable application parameters reflected directly in the browser's address bar (`/products?sort=price_asc&page=2&brand=nike`).
- **Why It Matters for UX:** If a user filters a search list and sends the link to a coworker, the coworker should see the exact same filtered view. Storing search, filter, pagination, and modal view states inside the **URL string** ensures deep-linking capability and respects browser back/forward history navigation.

```js
import { useSearchParams } from 'react-router-dom';

export function FilterableList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSort = searchParams.get('sort') || 'name';

  const handleSortChange = (newSort: string) => {
    setSearchParams({ sort: newSort });
  };

  return (
    <select value={currentSort} onChange={(e) => handleSortChange(e.target.value)}>
      <option value="name">Sort by Name</option>
      <option value="price">Sort by Price</option>
    </select>
  );
}

```

---

## 3. Comparing State Management Techniques

| Technique / Approach         | Primary Use Case                         | Scale / Complexity          | Re-render Impact                                     |
| ---------------------------- | ---------------------------------------- | --------------------------- | ---------------------------------------------------- |
| **Local State (`useState`)** | Modals, form fields, UI toggles.         | Small / Single Component    | Isolated to component tree.                          |
| **React Context**            | UI theme, locale/translation strings.    | Low-Medium (Static global)  | High (All consumers re-render on value change).      |
| **Zustand / Redux Toolkit**  | Shopping carts, complex app workflows.   | High (Shared client state)  | Low (Uses selector-based fine-grained subscription). |
| **TanStack Query / SWR**     | Async API data, database cache.          | High (Server sync & cache)  | Low (Managed by query keys).                         |
| **URL Parameters**           | Search filters, pagination, active tabs. | Universal (Shareable links) | Minimal (Triggers standard router update).           |

---

## 4. Key Architectural Guidelines for Seamless UX

1. **Avoid Over-Centralizing in Global Stores:** Do not put form inputs, hover effects, or temporary component values into global Zustand/Redux stores. Keep them local.
2. **Derive State Instead of Duplicating It:** Never put computed values into state. If you have an array of items and need the count, calculate `items.length` during render rather than tracking a separate `const [count, setCount]` state variable.
3. **Use Selector Subscriptions:** When using atomic or global state stores (Zustand, Jotai, Redux), subscribe to specific slices of state (`useStore(state => state.user)`) to avoid re-rendering components when unrelated state properties change.
