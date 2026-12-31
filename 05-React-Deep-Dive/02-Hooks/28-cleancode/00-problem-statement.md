### This React Code Works. I Would Still Rewrite It

- Cleaner code. Better structure. Easier to scale.

**Before — Everything in one file (`UserList.jsx`)**

- **Issues highlighted:**
- Too many states
- API call inside component
- Filtering logic mixed with UI logic
- Form + UI + Logic together
- Hard to test, reuse and maintain

- **Code (`UserList.jsx`):**

```jsx
import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.example.com/users?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setTotal(data.total);
        setFiltered(data.users);
        setLoading(false);
      })
      .catch((err) => {
        setError("Something went wrong");
        setLoading(false);
      });
  }, [page]);

  useEffect(() => {
    const q = query.toLowerCase();
    const f = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );
    setFiltered(f);
  }, [query, users]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return setFiltered(users);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <ul>
        {filtered.map((u) => (
          <li key={u.id}>
            <strong>{u.name}</strong> - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**After — Separation of concerns**

- **`UserList.jsx` (Component — Only UI & Composition):**

```jsx
import { useUserList } from "../hooks/useUserList";
import UserListView from "../components/UserListView";

export default function UserList() {
  const {
    query,
    setQuery,
    users,
    loading,
    error,
    page,
    total,
    setPage,
    onSearch,
  } = useUserList();
  return (
    <UserListView
      query={query}
      onQueryChange={setQuery}
      onSearch={onSearch}
      users={users}
      loading={loading}
      error={error}
      page={page}
      total={total}
      onPageChange={setPage}
    />
  );
}
```

- **`useUserList.js` (Custom Hook — Manages state, effects & handlers):**

```js
import { useState, useEffect, useCallback } from "react";
import { getUsers } from "../services/userService";
import { filterUsers } from "../utils/filterUsers";

export function useUserList() {
  // state
  // fetching
  // filtering
  // handlers
  // return everything needed by the UI
}
```

- **`userService.js` (Service — API calls & data handling):**

```js
export async function getUsers(page) {
  const res = await fetch(`https://api.example.com/users?page=${page}`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}
```

- **`filterUsers.js` (Utility — Pure functions & helpers):**

```js
export function filterUsers(users, query) {
  if (!query.trim()) return users;
  const q = query.toLowerCase();
  return users.filter(
    (u) =>
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
  );
}
```

**Key Benefits & Takeaway**

- Easier to read
- Reusable logic
- Easier to test
- Scalable & maintainable
- Good structure today, less pain tomorrow.

### A Real React Refactoring: 80 Lines → 30 Lines

- Same feature. Cleaner code. Separated concerns.
- Less code. More clarity. Easier to maintain.

**Before — 80 Lines (`UserProfile.jsx`)**

- **Issues highlighted:**
- Data fetching, state init and form setup all in one place
- Update logic mixed with UI code
- Too much boilerplate
- Long, hard to read and reuse

- **Code (`UserProfile.jsx`):**

```jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/user/me")
      .then((res) => {
        setUser(res.data);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          bio: res.data.bio || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load profile");
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put("/api/user/me", form);
      setUser(res.data);
      setSaving(false);
    } catch (err) {
      setError("Failed to update profile");
      setSaving(false);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        className="input"
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="input"
      />
      <button type="submit" disabled={saving} className="btn">
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
```

**After — 30 Lines (`UserProfile.jsx`)**

- **Improvements highlighted:**
- Custom hook handles data and state
- Component focuses only on rendering
- UI extracted into reusable component

- **Code (`UserProfile.jsx`):**

```jsx
import React from "react";
import { useUserProfile } from "@/hooks/useUserProfile";
import {
  ProfileForm,
  ProfileSkeleton,
  ProfileError,
} from "@/components/profile";

export default function UserProfile() {
  const { user, form, loading, error, saving, handleChange, handleSubmit } =
    useUserProfile();

  if (loading) return <ProfileSkeleton />;
  if (error) return <ProfileError message={error} />;

  return (
    <ProfileForm
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      saving={saving}
    />
  );
}
```

**Extracted Modules**

- **`useUserProfile.js` (excerpt):**

```js
import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "@/services/user";

export function useUserProfile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getProfile();
      setUser(data);
      setForm({ name: data.name, email: data.email, bio: data.bio });
    } catch (err) {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const updated = await updateProfile(form);
      setUser(updated);
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ...
}
```

- **`user.service.js` (excerpt):**

```js
import api from "@/lib/api";

export const getProfile = async () => {
  const { data } = await api.get("/user/me");
  return data;
};

export const updateProfile = async (payload) => {
  const { data } = await api.put("/user/me", payload);
  return data;
};
```

**What Improved?**

- ~60% less code
- Easier to read and understand
- Separated concerns
- Reusable hook & components
- Easier to test and maintain
- Scales much better

**Key Takeaway**

- Write code for humans. Refactor for the future.
- Clean Code, Happy Devs | Maintainable Today, Scalable Tomorrow | Small Refactors, Big Impact

This is a good refactoring example, but there is an important senior-level distinction:

**Reducing a component from 80 lines to 30 lines does not necessarily improve performance or reduce total complexity. The real improvement is separating responsibilities and making the code easier to test and change.**

Let's review it as a senior React code reviewer.

# **1. What improved in the refactoring?**

**Before: Monolithic component**

Tightly coupled

UserProfile.jsx

- API requests
- Loading and error state
- Form state
- Update logic
- UI rendering

**After: Separated responsibilities**

Modular

**Component**

UI rendering

**Custom hook**

State and workflow

**Service**

HTTP communication

| Concern       | Before       | After             |
| ------------- | ------------ | ----------------- |
| API calls     | Component    | Service           |
| Form state    | Component    | Custom hook       |
| Loading state | Component    | Custom hook       |
| Error state   | Component    | Custom hook       |
| UI rendering  | Component    | Component         |
| Reusability   | Limited      | Improved          |
| Testing       | More coupled | Easier to isolate |

# **2. Important problems in the refactored code**

The refactored example is cleaner, but I would not approve it for production without addressing these issues.

### **Problem 1: Stale API response after unmount**

```javascript
useEffect(() => {
  load();
}, []);
```

If the component unmounts while the request is running, the request continues.

For a simple profile GET request, use `AbortController` or a query library with cancellation support.

### **Problem 2: Error state is not reset**

```javascript
catch (err) {
  setError("Failed to load profile");
}
```

If the user retries successfully, the previous error may remain.

Fix:

```javascript
setError(null);

try {
  const data = await getProfile();
  setUser(data);
} catch {
  setError("Failed to load profile");
}
```

### **Problem 3: Update error replaces the whole screen**

The component has:

```javascript
if (error) return <ProfileError message={error} />;
```

But the same error state is used for loading and updating.

Suppose the user successfully loads their profile and then the save request fails. Should the entire profile form disappear?

No.

Separate errors:

```javascript
const [loadError, setLoadError] = useState(null);
const [saveError, setSaveError] = useState(null);
```

The form should remain visible when an update fails, preserving the user's input.

### **Problem 4: Form state may become stale**

The code updates the server profile:

```javascript
setUser(updated);
```

But doesn't synchronize the form:

```javascript
setForm({
  name: updated.name ?? "",
  email: updated.email ?? "",
  bio: updated.bio ?? "",
});
```

This can leave the UI displaying outdated form values.

### **Problem 5: **`handleChange`** uses event-based state updates**

The example correctly uses a functional update:

```javascript
setForm((f) => ({
  ...f,
  [e.target.name]: e.target.value,
}));
```

This avoids reading a potentially stale state snapshot.

### **Problem 6: Missing validation and duplicate submission protection**

The hook should also handle:

- Required fields.
- Email validation.
- Server-side validation errors.
- Duplicate submissions.
- Network failures.
- Success feedback.

# **3. Improved production-oriented implementation**

I would consider TanStack Query for server state and React Hook Form for form state rather than manually implementing every asynchronous state transition.

Suggested structure:

```plaintext
features/
└── profile/
    ├── components/
    │   ├── ProfileForm.jsx
    │   ├── ProfileSkeleton.jsx
    │   └── ProfileError.jsx
    ├── hooks/
    │   └── useUserProfile.js
    ├── services/
    │   └── user.service.js
    └── types/
        └── profile.js
```

### **A. Service**

```javascript
// user.service.js

import api from "@/lib/api";

export const getProfile = async ({ signal } = {}) => {
  const { data } = await api.get("/user/me", { signal });
  return data;
};

export const updateProfile = async (payload) => {
  const { data } = await api.put("/user/me", payload);
  return data;
};
```

### **B. Custom hook**

```javascript
// useUserProfile.js

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { getProfile, updateProfile } from "../services/user.service";

export function useUserProfile() {
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["profile"],
    queryFn: ({ signal }) => getProfile({ signal }),
  });

  const updateMutation = useMutation({
    mutationFn: updateProfile,

    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(["profile"], updatedProfile);
    },
  });

  return {
    user: profileQuery.data,
    loading: profileQuery.isPending,
    loadError: profileQuery.error,
    saving: updateMutation.isPending,
    saveError: updateMutation.error,
    saveProfile: updateMutation.mutateAsync,
  };
}
```

### **C. UI component**

```javascript
// UserProfile.jsx

export default function UserProfile() {
  const { user, loading, loadError, saving, saveError, saveProfile } =
    useUserProfile();

  if (loading) return <ProfileSkeleton />;

  if (loadError) {
    return <ProfileError message="Unable to load profile" />;
  }

  return (
    <ProfileForm
      user={user}
      onSubmit={saveProfile}
      saving={saving}
      error={saveError}
    />
  );
}
```

`ProfileForm` would use React Hook Form to manage its field values and validation.

This is a cleaner division:

- TanStack Query manages server state.
- React Hook Form manages form state.
- The service manages HTTP communication.
- The component manages presentation.

One important caveat: don't blindly reset a dirty form whenever background profile data refetches. Define when server data is allowed to replace user edits.

# **4. Does refactoring improve performance?**

Not automatically.

| Refactoring            | Performance impact                                 |
| ---------------------- | -------------------------------------------------- |
| Extract custom hook    | No automatic render reduction                      |
| Extract UI component   | No automatic render reduction                      |
| Move API to service    | No automatic network improvement                   |
| Use TanStack Query     | Can reduce duplicated requests and improve caching |
| Localize state         | Can reduce unnecessary update propagation          |
| Virtualize large lists | Can substantially reduce DOM work                  |
| Lazy-load routes       | Can reduce initial JavaScript                      |

**Interview point:** Clean architecture improves maintainability. Performance improvements must be measured independently.

# **5. Senior-level code review checklist**

For this particular refactoring, I would review the following:

**Production refactoring checklist**

0/10

API communication is separated from UI components

Loading and saving errors are separate

Previous form data is preserved on save failure

Form state is synchronized with server data intentionally

Duplicate submissions are prevented

Client and server validation are implemented

Stale GET requests are handled

Query cache is updated or invalidated correctly

User-specific cache is cleared on logout or identity change

Unit and integration tests cover success and failure paths

# **6. Senior React interview questions based on this refactoring**

1. Does extracting a custom hook reduce component re-renders?
2. Can a custom hook be reused by multiple components without sharing state?
3. Why should server state and form state be managed separately?
4. What is the difference between `useEffect` data fetching and TanStack Query?
5. What happens if two components call the same custom hook?
6. How would you handle stale API responses?
7. How would you refactor this feature into a reusable profile module?
8. How would you test the custom hook without rendering the entire application?
9. When does over-abstraction make React architecture worse?
10. How would you measure whether the refactoring actually improved performance?

**My strongest interview recommendation:** Don't say, "I reduced 80 lines to 30 lines, so performance improved."

Say:

"I separated UI, form workflow and API communication. This reduced coupling, improved testability, enabled reuse and made server-state management more consistent. I would separately profile the application to verify any performance improvement."

That is a much stronger senior-level answer.

# **10 Senior React Interview Answers: Custom Hooks, Server State and Refactoring**

These questions test whether you understand React architecture beyond extracting code into separate files.

We'll use the User Profile feature as our example.

## **1. Does extracting a custom hook reduce component re-renders?**

**Answer: No. Extracting logic into a custom hook does not automatically reduce re-renders.**

A custom hook shares logic, not rendering boundaries.

### **Example**

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  return { count, setCount };
}

function Parent() {
  const { count, setCount } = useCounter();

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <Child />
    </>
  );
}
```

When `count` changes:

- `Parent` renders again.
- `Child` normally renders again too.

Extracting `useCounter()` doesn't isolate the state update.

### **How can we reduce unnecessary renders?**

**Option 1: Move state closer to its consumer.**

```javascript
function Counter() {
  const { count, setCount } = useCounter();

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}

function Parent() {
  return (
    <>
      <Counter />
      <Child />
    </>
  );
}
```

Now a counter update doesn't cause `Parent` or its sibling `Child` to render.

**Option 2:** Use `React.memo` where profiling shows a benefit.

**Interview takeaway:** Custom hooks improve code organization and reuse. State ownership and component boundaries influence rendering.

## **2. Can a custom hook be reused by multiple components without sharing state?**

**Answer: Yes. Each component calling a custom hook gets its own independent hook state.**

Example:

```javascript
function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((c) => c + 1);
  };

  return { count, increment };
}

function CounterA() {
  const { count, increment } = useCounter();

  return <button onClick={increment}>Counter A: {count}</button>;
}

function CounterB() {
  const { count, increment } = useCounter();

  return <button onClick={increment}>Counter B: {count}</button>;
}
```

**Independent hook instances**

**Counter A**

# **3**

Own useState

**Counter B**

# **7**

Own useState

Updating Counter A does not update Counter B.

### **When do components share state?**

When they use a shared state owner, such as:

- Context.
- Redux.
- Zustand.
- An external store.
- TanStack Query for shared server-state cache.

Example:

```javascript
const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

Both components using this Zustand store subscribe to the same store.

**Interview takeaway:** A custom hook is reusable logic, not automatically shared state.

## **3. Why should server state and form state be managed separately?**

Because they have different responsibilities and lifecycles.

### **Server state**

Data that originates from the backend.

Examples:

- User profile.
- Transactions.
- Account information.
- Permissions.

Characteristics:

- Can become stale.
- Needs caching.
- Needs refetching.
- Can be shared between components.
- May need background synchronization.

### **Form state**

Temporary data being edited by the user.

Examples:

- Unsaved name.
- Modified email.
- Current phone number.
- Validation errors.

Characteristics:

- Changes frequently.
- May differ from server data.
- Needs dirty/touched tracking.
- Needs validation.
- Should survive failed submissions.

| Server state    | Form state      |
| --------------- | --------------- |
| TanStack Query  | React Hook Form |
| API data        | User edits      |
| Caching         | Dirty tracking  |
| Refetching      | Validation      |
| Invalidation    | Submission      |
| Synchronization | Reset behavior  |

### **Real-world scenario**

Suppose the server returns:

```javascript
{
  name: "John",
  email: "john@example.com"
}
```

The user changes the name to David but hasn't saved.

Now a background refetch returns the original server value.

If you automatically overwrite the form with every new server response, the user's unsaved changes disappear.

**Correct approach:**

- Keep the server snapshot in the query cache.
- Keep the user's draft in form state.
- Define explicit reset behavior when the user chooses to discard changes or when a new record is loaded.
- Handle concurrent server changes using versioning or conflict detection where necessary.

**Interview takeaway:** Server state represents persisted data; form state represents the user's working draft.

## **4. What is the difference between **`useEffect`** data fetching and TanStack Query?**

`useEffect` is a React mechanism for synchronizing a component with external systems. TanStack Query is a library specifically designed to manage asynchronous server state.

### **Using useEffect**

```javascript
function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/user/me", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        setUser(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => controller.abort();
  }, []);

  // Render UI
}
```

You must handle:

- Loading.
- Error.
- Cancellation.
- Refetching.
- Caching.
- Duplicate requests.
- Race conditions.
- Stale data.

### **Using TanStack Query**

```javascript
function Profile() {
  const { data, isPending, error } = useQuery({
    queryKey: ["profile"],
    queryFn: async ({ signal }) => {
      const response = await fetch("/api/user/me", {
        signal,
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      return response.json();
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Failed to load</p>;

  return <h1>{data.name}</h1>;
}
```

### **Comparison**

| Feature            | useEffect | TanStack Query                                         |
| ------------------ | --------- | ------------------------------------------------------ |
| Fetching           | Manual    | Query function                                         |
| Loading state      | Manual    | Built-in                                               |
| Error state        | Manual    | Built-in                                               |
| Caching            | Manual    | Built-in                                               |
| Deduplication      | Manual    | Built-in for matching query keys and in-flight queries |
| Retry              | Manual    | Configurable                                           |
| Background refetch | Manual    | Built-in options                                       |
| Pagination         | Manual    | Query patterns                                         |
| Optimistic updates | Manual    | Mutation lifecycle                                     |

**When to use which?**

- Use `useEffect` for browser subscriptions, event listeners and synchronization with external systems.
- Use TanStack Query for server-state fetching and caching.
- Don't introduce TanStack Query for every tiny asynchronous task automatically.

**Interview takeaway:** `useEffect` is a lifecycle synchronization mechanism; TanStack Query is a server-state management solution.

## **5. What happens if two components call the same custom hook?**

This depends on what the hook does.

There are two important scenarios.

### **Scenario A: Hook contains local state**

```javascript
function useProfileForm() {
  const [name, setName] = useState("");

  return { name, setName };
}

function ComponentA() {
  const form = useProfileForm();
}

function ComponentB() {
  const form = useProfileForm();
}
```

Each component gets independent state.

```plaintext
Component A → useProfileForm() → State A
Component B → useProfileForm() → State B
```

Updating State A doesn't update State B.

### **Scenario B: Hook uses TanStack Query**

```javascript
function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
}
```

Now:

```plaintext
Component A → useProfile() ─┐
                            ├── Shared Query Cache
Component B → useProfile() ─┘
```

Both components subscribe to the same cached server data.

TanStack Query can deduplicate matching in-flight queries when the query keys and query client are shared.

### **Important edge cases**

- Different query keys represent different cached queries.
- Different QueryClient instances mean separate caches.
- Both components can independently subscribe and rerender when relevant query data changes.
- Unmounting one component doesn't necessarily cancel a request still needed by another observer.

**Interview takeaway:** Custom hook state is independent per invocation; shared external stores and query caches can provide shared data.

## **6. How would you handle stale API responses?**

This is a common real-world race condition.

Imagine a search input:

```plaintext
Request 1: search = "react"
Request 2: search = "redux"

Response 2 arrives first.
Response 1 arrives later.
```

Without protection, the older React search result could overwrite the newer Redux result.

