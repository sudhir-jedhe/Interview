# State Management & Data Flow — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-Redux/](01-Redux/README.md)

---

## 1. Choosing the Right State Tool

| State Category | Examples | Best Tool |
| :--- | :--- | :--- |
| **Local UI state** | Modal open, input text, hover | `useState` / `useReducer` |
| **Shared simple UI** | Theme, auth user, locale | React Context (split read/write!) |
| **Global client state** | Cart, wizard, editors | **Zustand** (lightweight) or **Redux Toolkit** (strict/enterprise) |
| **Server / async cache** | API lists, pagination, mutations | **TanStack Query** / **RTK Query** |
| **URL state** | Filters, search query, sort, page | `URLSearchParams` / router state |

---

## 2. Redux Toolkit vs. Zustand vs. Context

| Feature | Context API | Zustand | Redux Toolkit (RTK) |
| :--- | :---: | :---: | :---: |
| **Boilerplate** | Low | Very low | Medium |
| **Fine-grained selectors** | No (re-renders all!) | ✅ Built-in | ✅ Built-in (`useSelector`) |
| **DevTools / Time-travel** | Basic | ✅ Middleware | ✅ Best-in-class |
| **Async / caching** | Manual | Manual / middleware | **RTK Query** built-in |
| **Provider wrapper needed?** | Yes | No | Yes |

---

## 3. Unidirectional Data Flow (Redux)

```text
UI Event ──▶ dispatch(action) ──▶ Middleware (thunk/listener) ──▶ Reducer (pure, Immer)
   ▲                                                                      │
   └──────────── Re-render subscribed selectors ◀── New Store State ◀─────┘
```

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. Why shouldn't you put frequently changing API data into React Context?
<details><summary>Show Answer</summary>

Every update creates a new context value reference, forcing **every consumer** of that context to re-render—even if it only reads an unrelated field.
</details>

### Q2. In Redux Toolkit, why can you write `state.items.push(action.payload)` inside `createSlice`?
<details><summary>Show Answer</summary>

RTK wraps reducers with **Immer**, which tracks mutations on a draft Proxy and produces a new immutable state object safely.
</details>

### Q3. In TanStack Query, what is the difference between `staleTime` and `gcTime` (`cacheTime`)?
<details><summary>Show Answer</summary>

`staleTime` controls how long cached data is considered **fresh** (skips background refetch). `gcTime` controls how long **inactive** cached data stays in memory before garbage collection.
</details>
