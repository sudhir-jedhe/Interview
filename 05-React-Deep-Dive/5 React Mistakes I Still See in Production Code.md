# 5 React Mistakes I Still See in Production Code

A production-focused code review guide and refactoring reference addressing architectural pitfalls, performance regressions, and state-synchronization bugs commonly found in enterprise React codebases.

---

### Overview of Common Mistakes & Better Alternatives

| #     | Anti-Pattern / Mistake             | Recommended Pattern | Why It Matters |
| ----- | ---------------------------------- | ------------------- | -------------- |
| **1** | **Using Array Index as `key**`<br> |

<br>`key={index}` | **Stable, Unique ID as `key**`<br>

<br>`key={user.id}` | Prevents component state corruption during reordering, insertions, or deletions; enables predictable DOM reconciliation. |
| **2** | **Monolithic Components**<br>

<br>`Dashboard.jsx` (1000+ lines) | **Single-Responsibility Decomposition**<br>

<br>`<Header/>`, `<Stats/>`, `<Table/>` | Improves testability, reusability, and readability; isolates re-renders to localized component subtrees. |
| **3** | **Manual `useEffect` Data Fetching**<br>

<br>`useEffect(() => { fetchUsers(); }, [])` | **Dedicated Server-State Managers**<br>

<br>TanStack Query / SWR / RTK Query | Eliminates race conditions and unhandled cancellation; supplies automatic caching, deduplication, and background refetching. |
| **4** | **Deep Prop Drilling**<br>

<br>`App` → `Layout` → `Sidebar` → `Profile` | **Context API or Atomic/External Stores**<br>

<br>React Context / Zustand / Redux Toolkit | Removes intermediate passthrough props, decouples nested components, and keeps component APIs lean. |
| **5** | **Duplicated / Redundant State**<br>

<br>`const [fullName, setFullName] = useState(...)` | **Derived Values Computed on Render**<br>

<br>`const fullName = \`${first} ${last}`` | Keeps state minimal and normalized; eliminates out-of-sync bugs and removes unnecessary state cascades. |

### Deep-Dive Analysis & Refactoring Guide

#### 1. Stable Keys vs. Index Keys

**The Problem:** React relies on the `key` prop during the reconciliation algorithm to determine whether an item in an array should be re-rendered, moved, or completely unmounted. When using the array index, adding or removing items shifts the indices of all subsequent elements. Any internal state (input focus, uncontrolled field values, CSS animations) held by child components will stick to the index rather than the logical item, leading to subtle state corruption.

```jsx
// ❌ Anti-pattern: Index breaks state on reorder, filter, or delete
{users.map((user, index) => (
  <UserCard key={index} user={user} />
))}

// ✅ Clean pattern: Unique, stable identifier from the data source
{users.map((user) => (
  <UserCard key={user.id} user={user} />
))}

```

> **Edge-Case Rule:** Array indices are acceptable **only** if the list is strictly static (never reordered, filtered, inserted into, or deleted from) and items carry no local state. If items lack an ID and the list is dynamic, generate unique IDs at data-ingestion time (e.g., using `crypto.randomUUID()`), never inside the render loop.

---

#### 2. Monolithic Components

**The Problem:** Storing business logic, sub-views, modal dialogs, and layout markup in a single multi-hundred-line file causes maintainability bottlenecks and severe performance degradation. Every state change inside the file (e.g., typing in a filter field) forces the entire monster component and its un-memoized descendants to re-render.

```jsx
// ❌ Anti-pattern: 1200+ line monolith handling layout, data, and presentation
export default function Dashboard() {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState([]);
  // ...100+ lines of helper functions and handlers...

  return (
    <div className="dashboard">
      <header>{/* 80 lines of navigation markup */}</header>
      <section>{/* 150 lines of metric cards */}</section>
      <div className="filters">{/* 120 lines of filter inputs */}</section>
      <table>{/* 400 lines of table logic and rows */}</table>
    </div>
  );
}

// ✅ Clean pattern: Composed, single-responsibility sub-components
export default function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardHeader />
      <DashboardStats />
      <DashboardFilters />
      <DashboardTable />
    </DashboardLayout>
  );
}

```

**Benefits of Decomposition:**

* **Render Isolation:** Filter keystrokes only re-render `<DashboardFilters/>` and `<DashboardTable/>`, leaving `<DashboardHeader/>` and `<DashboardStats/>` untouched.
* **Test Isolation:** Unit-test individual features without mocking the entire dashboard environment.

---

#### 3. Manual Server-State Fetching in `useEffect`

**The Problem:** Handling HTTP requests via bare `useEffect` calls introduces significant risks:

* **Race conditions:** Rapidly changing filters can cause responses to return out of order, overwriting newer queries with stale payloads.
* **Missing cache & deduplication:** Switching tabs or remounting components triggers redundant network requests.
* **Complex boilerplate:** Developers must manually track `isLoading`, `error`, `data`, and unmounted cleanup flags.

```jsx
// ❌ Anti-pattern: Imperative fetching prone to memory leaks & race conditions
useEffect(() => {
  let isMounted = true;
  setLoading(true);

  fetch(`/api/users?query=${query}`)
    .then((res) => res.json())
    .then((data) => {
      if (isMounted) {
        setUsers(data);
        setLoading(false);
      }
    })
    .catch((err) => {
      if (isMounted) setError(err);
    });

  return () => {
    isMounted = false;
  };
}, [query]);

// ✅ Clean pattern: Declarative server-state with TanStack Query
import { useQuery } from '@tanstack/react-query';

const {
  data: users = [],
  isPending,
  error
} = useQuery({
  queryKey: ['users', query],
  queryFn: () => fetchUsers(query),
  staleTime: 1000 * 60 * 5, // Keep cached for 5 minutes
});

```

---

#### 4. Deep Prop Drilling

**The Problem:** Passing values through intermediate components that do not consume them turns intermediate components into brittle pass-through conduits. Changing the prop signature requires editing every file in the chain, directly violating separation of concerns.

```text
❌ Fragile Path:
Page (has theme) ──▶ Layout ──▶ Dashboard ──▶ Sidebar ──▶ ThemeToggle (needs theme)

```

**Solution:** Use **Composition** (slots/children) for shallow nesting, and **React Context** or a lightweight store (like **Zustand**) for truly global/cross-cutting concerns (auth sessions, UI themes, notifications).

```jsx
// ✅ Clean pattern: Atomic Zustand store for global, cross-cutting state
import { create } from 'zustand';

export const useUserStore = create((set) => ({
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
}));

// In leaf component (ProfileAvatar.jsx):
export function ProfileAvatar() {
  const currentUser = useUserStore((state) => state.currentUser);
  if (!currentUser) return null;
  return <img src={currentUser.avatarUrl} alt={currentUser.name} />;
}

```

---

#### 5. Storing Redundant or Derived State

**The Problem:** Storing values in state that can be synchronously computed from existing props or state causes synchronization bugs. Developers must write additional `useEffect` hooks to synchronize state `A` with state `B`, leading to cascading re-renders, race conditions, and inconsistent UI states.

```jsx
// ❌ Anti-pattern: Synchronizing derived values across multiple states
const [firstName, setFirstName] = useState('Jane');
const [lastName, setLastName] = useState('Doe');
const [fullName, setFullName] = useState('Jane Doe');

const handleLastNameChange = (e) => {
  setLastName(e.target.value);
  // Easy to forget, or deferred to a useEffect:
  setFullName(`${firstName} ${e.target.value}`);
};

// ✅ Clean pattern: Pure derived value computed dynamically during render
const [firstName, setFirstName] = useState('Jane');
const [lastName, setLastName] = useState('Doe');

// Computed on the fly — zero possibility of de-synchronization
const fullName = `${firstName} ${lastName}`;

```

> **Performance Rule:** If the derived computation is computationally expensive (e.g., filtering an array of 50,000 items), wrap the derivation in `useMemo`, keyed on its raw dependencies:
>
> ```jsx
> const filteredList = useMemo(() => {
>   return largeDataset.filter((item) => item.category === selectedCategory);
> }, [largeDataset, selectedCategory]);
> 
> ```
>
>

---

### Code Review Checklist for Pull Requests

Before approving React pull requests in production repositories, verify:

* [ ] Every `.map()` returning JSX utilizes a stable, domain-level `id` (not the loop index).
* [ ] No single component exceeds ~200–300 lines of code without justified cohesion.
* [ ] No manual data fetching (`fetch`/`axios`) sits inside a `useEffect` without request cancellation, caching, and race-condition guards.
* [ ] Props are not passed through more than two intermediary components without utilizing composition (`children`) or context/store hooks.
* [ ] `useState` is reserved strictly for independent source-of-truth data, with all dependent calculations derived during render.

****************

# **Review: 5 React Mistakes I Still See in Production Code**

This is a strong senior React interview topic. It covers five common problems involving reconciliation, component architecture, server state, state management, and rendering performance.

However, a few statements need refinement. In a senior-level code review, **the goal is not simply to replace one pattern with another; it is to understand when the pattern is appropriate and what trade-offs it introduces.**

## **1. Stable keys vs. index keys**

Correct concept

Your explanation is correct.

React uses keys to identify elements among siblings across renders. An index key can associate component state with the wrong logical item when the list changes.

**Example scenario:** An employee table has editable rows. A user edits the second employee and then sorts the table. With index keys, the input's local state may appear against a different employee.

```typescript
// Avoid for dynamic lists
{users.map((user, index) => (
  <UserCard key={index} user={user} />
))}

// Preferred
{users.map((user) => (
  <UserCard key={user.id} user={user} />
))}
```

Important clarification:

* Index keys are acceptable for truly static lists whose ordering and membership never change.
* Generate IDs when creating or ingesting data, not during rendering.
* A key must be unique among siblings, not necessarily across the entire application.
* Changing a key intentionally resets that component's state.

**Senior interview question:** What happens if two sibling elements have the same key?

React may produce a warning and reconciliation becomes unreliable because it cannot unambiguously identify the elements.

## **2. Monolithic components**

Needs correction

Component decomposition is a good architectural practice, but this statement is misleading:

> Every state change inside the file forces the entire monster component and its un-memoized descendants to re-render.

A component's state update causes that component to render again. Its descendants may also render as part of the normal rendering process, but React can skip work in some cases through memoization, compiler optimizations, or other mechanisms.

Also, splitting a component into smaller components does not automatically improve performance.

**Better example:**

```typescript
function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardHeader />
      <DashboardStats />
      <DashboardFilters />
      <DashboardTable />
    </DashboardLayout>
  );
}
```

For better render isolation, colocate frequently changing state close to the component that needs it.

```typescript
function DashboardFilters() {
  const [search, setSearch] = useState("");

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search users"
    />
  );
}
```

**Important distinction:**

| Concern         | Benefit of decomposition                   |
| --------------- | ------------------------------------------ |
| Maintainability | Smaller, understandable components         |
| Testing         | Easier isolated testing                    |
| Reusability     | Reusable UI and business logic             |
| Performance     | Potential render isolation, not guaranteed |
| Collaboration   | Easier ownership across teams              |

Don't use an arbitrary 200–300 line limit as a strict rule. A cohesive component can be longer, while a short component can still have poor architecture.

## **3. Manual fetching in useEffect**

Important technical correction

Your recommendation to consider TanStack Query, SWR, or RTK Query is good.

However, manual fetching with `useEffect` is not inherently wrong. It becomes problematic when the application needs caching, deduplication, retries, synchronization, request cancellation, and complex server-state management.

There is also an important bug in the original example:

```typescript
fetch(`/api/users?query=${query}`)
  .then((res) => res.json())
```

`fetch()` does not reject automatically for HTTP errors such as 404 or 500. Check `response.ok`.

### **Improved manual fetching example**

```typescript
useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `/api/users?query=${encodeURIComponent(query)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const result = await response.json();
      setUsers(result);
    } catch (error) {
      if (
        error instanceof Error &&
        error.name !== "AbortError"
      ) {
        setError(error.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  loadUsers();

  return () => controller.abort();
}, [query]);
```

### **TanStack Query example**

```typescript
const {
  data: users = [],
  isPending,
  isError,
  error,
} = useQuery({
  queryKey: ["users", query],
  queryFn: ({ signal }) => fetchUsers(query, signal),
  staleTime: 5 * 60 * 1000,
});
```

Notice that the query function receives an `AbortSignal`. Pass it to `fetch` if you want cancellation to work.

```typescript
async function fetchUsers(query: string, signal?: AbortSignal) {
  const response = await fetch(
    `/api/users?query=${encodeURIComponent(query)}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
```

**Senior-level distinction:**

| State type          | Examples                  | Recommended approach |
| ------------------- | ------------------------- | -------------------- |
| Local UI state      | Modal open, selected tab  | useState             |
| Complex local state | Multi-step workflow       | useReducer           |
| Server state        | API users, products       | TanStack Query / SWR |
| Shared client state | Theme, UI preferences     | Context / Zustand    |
| URL state           | Search params, pagination | Router               |

One important point: TanStack Query manages server-state caching and synchronization. It does not replace all application state management.

## **4. Deep prop drilling**

Good concept, but add composition

Your Zustand example is valid, but there is an important architectural decision before introducing a global store.

Consider this hierarchy:

```plaintext
App
 └── Layout
      └── Dashboard
           └── Sidebar
                └── ProfileAvatar
```

If only `ProfileAvatar` needs user information, you have three possible approaches.

**Approach A: Composition**

Use when intermediate components only need to position or display children.

```typescript
function Layout({ children }) {
  return <main>{children}</main>;
}

function App() {
  return (
    <Layout>
      <ProfileAvatar />
    </Layout>
  );
}
```

**Approach B: Context API**

Use when multiple components need the same shared value.

```typescript
const UserContext = createContext(null);

function ProfileAvatar() {
  const user = useContext(UserContext);

  return <div>{user?.name}</div>;
}
```

**Approach C: Zustand**

Use when shared state needs selective subscriptions, actions, or more flexible access across component trees.

```typescript
import { create } from "zustand";

type UserStore = {
  currentUser: { name: string } | null;
  setCurrentUser: (user: { name: string } | null) => void;
};

const useUserStore = create<UserStore>((set) => ({
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
}));

function ProfileAvatar() {
  const currentUser = useUserStore(
    (state) => state.currentUser
  );

  return <div>{currentUser?.name}</div>;
}
```

**Important interview point:** Context is not automatically a performance optimization. When a context value changes, consumers of that context can re-render. Split contexts or use selector-based state management when necessary.

Also, avoid storing server data in Zustand merely because it is shared. A server-state library may be more appropriate.

## **5. Duplicated or redundant state**

Correct concept

This is one of the most important React design principles.

If a value can be calculated from existing state or props, don't store another copy unless there is a specific reason.

### **Incorrect approach**

```typescript
const [firstName, setFirstName] = useState("Jane");
const [lastName, setLastName] = useState("Doe");
const [fullName, setFullName] = useState("Jane Doe");

useEffect(() => {
  setFullName(`${firstName} ${lastName}`);
}, [firstName, lastName]);
```

This introduces unnecessary synchronization.

### **Better approach**

```typescript
const [firstName, setFirstName] = useState("Jane");
const [lastName, setLastName] = useState("Doe");

const fullName = `${firstName} ${lastName}`;
```

For expensive calculations:

```typescript
const filteredList = useMemo(() => {
  return largeDataset.filter(
    (item) => item.category === selectedCategory
  );
}, [largeDataset, selectedCategory]);
```

Remember:

* Derive simple values directly during render.
* Use `useMemo` only when computation or referential stability justifies it.
* Don't use `useEffect` to synchronize derived state.
* Keep independently editable values in state.

## **Additional production mistakes worth adding**

Your five examples are good, but for a senior React developer, I would add these five to your code-review checklist.

| Additional mistake            | Better practice                                            |
| ----------------------------- | ---------------------------------------------------------- |
| Missing effect cleanup        | Remove subscriptions, listeners, timers and abort requests |
| Incorrect effect dependencies | Include all reactive dependencies                          |
| Mutating state directly       | Use immutable updates                                      |
| Missing error boundaries      | Handle rendering errors at appropriate boundaries          |
| Unnecessary memoization       | Profile before using memo, useMemo and useCallback         |

### **Example: Direct state mutation**

```typescript
// ❌ Incorrect
users.push(newUser);
setUsers(users);

// ✅ Correct
setUsers((previousUsers) => [
  ...previousUsers,
  newUser,
]);
```

Direct mutation can prevent React from detecting the expected change because the array reference remains the same.

## **Senior React interview scenarios**

Test your understanding with these production situations.

**Production code review quiz**

5/5 answered

**Q1. An editable table displays the wrong employee's input value after sorting. What would you investigate first?**

React keys and component identity

useMemo dependencies

CSS z-index

**Correct**

Index keys can cause component state to follow positions instead of logical records.

**Q2. A dashboard has 20 components and typing in a search box causes unnecessary rendering. What is your first step?**

Add React.memo everywhere

Profile the render behavior and locate state

Move every state variable into Redux

**Correct**

Measure first. Then colocate state, reduce subscriptions, or memoize where useful.

**Q3. A user changes a search filter quickly and an older API response overwrites the latest results. What should you use?**

A stable key

Request cancellation or query management

useCallback on the component

**Correct answer: Request cancellation or query management**

Cancellation and query-key-based server-state management help prevent stale responses.

**Q4. Five nested components pass a theme prop without consuming it. What is a good alternative?**

Composition or Context

useEffect

useRef

**Correct answer: Composition or Context**

Composition can remove pass-through props; Context works for genuinely shared values.

**Q5. A fullName state variable is synchronized from firstName and lastName using useEffect. What is better?**

useReducer

Compute fullName during render

useLayoutEffect

**Correct**

A synchronous derived value should generally not be duplicated in state.

**Score: 3 / 5**

Try again

## **Final interview-ready answer**

If an interviewer asks, **"What React mistakes do you commonly identify during production code reviews?"**, you can answer:

> I commonly look for unstable list keys, monolithic components, improper server-state management, unnecessary prop drilling, and redundant state.
>
> I prefer stable domain IDs for list reconciliation, component composition for maintainability, TanStack Query for server-state management, Context or external stores for genuinely shared client state, and derived values instead of duplicated state.
>
> I also review effect cleanup, dependency correctness, immutable updates, accessibility, and unnecessary rendering. My approach is to prioritize correctness and maintainability first, then use profiling to identify and optimize actual performance bottlenecks.

**Key senior-level takeaway:** Don't blindly replace every `useEffect`, prop, or state variable with a library or abstraction. Understand the problem, choose the simplest suitable solution, and validate performance with measurements.
