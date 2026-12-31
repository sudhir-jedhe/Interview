# **Context API vs React Query — Senior React Developer Explanation**

Your comparison is correct at a high level. However, in a senior-level interview, you should explain **why these tools are different, how they work internally, and when combining them makes sense.**

The most important distinction:

- **Context API:** Shares values between components.
- **TanStack Query (React Query):** Manages the lifecycle of server data.

Context is a state-sharing mechanism. React Query is a server-state management library.

## **1. Architecture: How they work**

**Context API — Client state**

React Context Provider

Holds and exposes a value

Header

Sidebar

Dashboard

Settings

Consumers update when the provided value changes.

**React Query — Server state**

API / Backend

TanStack Query Cache

Query keys · freshness · observers · retries

User Profile

Dashboard

Components subscribe to cached server data through queries.

## **2. Context API implementation**

A common example is managing theme state.

```javascript
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
```

Consumer:

```javascript
function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={theme}>
      <span>Current theme: {theme}</span>

      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
}
```

### **What happens internally?**

1. React creates a Context object.
2. The Provider makes a value available to descendants.
3. `useContext` subscribes the component to that context.
4. When the Provider receives a different value, React schedules updates for consumers.
5. Consumers read the latest context value during rendering.

**Important performance issue:**

```javascript
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  {children}
</ThemeContext.Provider>
```

This creates a new object every time the Provider renders.

Even when `theme` and `toggleTheme` haven't changed, the object reference is different.

You can stabilize the value:

```javascript
const toggleTheme = useCallback(() => {
  setTheme((current) => (current === "light" ? "dark" : "light"));
}, []);

const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
```

**Senior-level point:** `useMemo` can avoid unnecessary context updates caused by changing object identity, but it does not make Context a fine-grained subscription system. Every consumer of that context is still subscribed to the whole value.

## **3. React Query implementation**

Consider a financial dashboard that displays user information.

First, configure the QueryClient.

```typescript
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";
import { useState } from "react";

function AppProviders({
  children
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () => new QueryClient()
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

Create an API function:

```typescript
async function fetchUser(userId: number) {
  const response = await fetch(`/api/users/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
```

Create a query:

```typescript
import { useQuery } from "@tanstack/react-query";

function UserProfile() {
  const userId = 1;

  const {
    data,
    isPending,
    isFetching,
    isError,
    error
  } = useQuery({
    queryKey: ["user", userId],

    queryFn: () => fetchUser(userId),

    staleTime: 60_000
  });

  if (isPending) return <p>Loading...</p>;

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <section>
      <h2>{data.name}</h2>

      {isFetching && <small>Refreshing...</small>}
    </section>
  );
}
```

### **What happens internally?**

1. **QueryClient**

   Provides access to the query cache and query management.

2. **QueryCache**

   Stores query objects identified by query keys.

3. **QueryObserver**

   Observes query state for a component.

4. **Query function**

   Fetches data from the backend.

5. **Cache update**

   Stores the successful response and notifies observers.

6. **Background refetch**

   When appropriate, React Query can refresh stale data without removing existing data from the screen.

## **4. Important React Query concepts**

| Concept             | Meaning                                     |
| ------------------- | ------------------------------------------- |
| `queryKey`          | Unique identity of server data              |
| `queryFn`           | Function that fetches data                  |
| `staleTime`         | How long data is considered fresh           |
| `gcTime`            | How long inactive cache data is retained    |
| `invalidateQueries` | Marks matching queries stale                |
| `refetch`           | Explicitly triggers a fetch                 |
| `enabled`           | Controls whether a query automatically runs |
| `useMutation`       | Handles server-side changes                 |

### **staleTime vs gcTime**

This is a frequently asked interview question.

Suppose:

```typescript
useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
  staleTime: 30_000,
  gcTime: 300_000,
});
```

- `staleTime`: 30 seconds — data is considered fresh.
- `gcTime`: 5 minutes — inactive cached data can be garbage collected after this period.

Freshness and cache retention are two different concepts.

## **5. Real-world scenario: Context vs React Query**

Imagine a banking dashboard.

| Requirement              | Correct tool           | Reason                            |
| ------------------------ | ---------------------- | --------------------------------- |
| Dark/light theme         | Context                | Client UI preference              |
| Sidebar visibility       | Context or local state | UI behavior                       |
| User profile from API    | React Query            | Server data                       |
| Transaction history      | React Query            | Caching and pagination            |
| Search input             | Local state            | Temporary UI state                |
| Selected account ID      | Context or URL         | Shared client selection           |
| Account balance          | React Query            | Server-owned data                 |
| Transaction update       | React Query mutation   | Server synchronization            |
| Notification preferences | Depends                | Local draft vs persisted API data |

A common architecture:

**Application**

**Context**

Theme

Sidebar

Locale

UI preferences

**React Query**

Profile

Transactions

Balances

Notifications

## **6. Senior-level interview scenarios**

**Scenario 1: Multiple components need the same API data.**

For example, Header, Sidebar and Dashboard all need user information.

With Context, you might fetch the user once and distribute the response manually.

With React Query, multiple components can use:

```typescript
useQuery({
  queryKey: ["user", userId],
  queryFn: () => fetchUser(userId),
});
```

They can share the same cached query and in-flight request.

**Scenario 2: Context updates cause unnecessary renders.**

You have 50 components consuming one large context.

When one property changes, all consumers subscribed to that context can be scheduled to render.

Possible solutions:

- Split contexts by responsibility.
- Stabilize Provider values.
- Move state closer to consumers.
- Use a selector-based state library when fine-grained subscriptions are required.

**Scenario 3: Two components fetch the same API simultaneously.**

React Query can deduplicate concurrent requests for the same query key.

However, this depends on sharing the same QueryClient and using equivalent query keys.

**Scenario 4: API data changes on the backend.**

React Query can refetch based on configured triggers, polling, invalidation or other synchronization mechanisms.

Context does not automatically know that backend data has changed.

**Scenario 5: User logs out and another user logs in.**

This is an important security scenario.

```typescript
const queryClient = useQueryClient();

async function logout() {
  await performLogout();

  queryClient.clear();
}
```

You should also clear or replace identity-scoped client state and ensure the backend independently authorizes every request. Never rely on client cache isolation as an authorization mechanism.

## **7. Test your senior-level understanding**

**Knowledge check**

0/5 answered

**1. Two components request the same user with the same query key. What is the expected behavior?**

Always two independent network requests

They can share cached data and an in-flight request

Context automatically handles the requests

React Query disables one component

**2. What happens when a Context Provider receives a new object reference?**

Only the first consumer renders

All descendants always render

Consumers of that context can be scheduled to render

React Query invalidates the cache

**3. What does staleTime control?**

How long inactive data stays in memory

How long data is considered fresh

How long an API request can run

How often React renders

**4. A server mutation updates a transaction. What should you usually do next?**

Update every Context Provider

Invalidate or update the relevant query cache

Reload the entire application

Clear all browser storage

**5. Should you store a user's access token in a React Query query key?**

Yes, to make requests unique

No, query keys should not contain secrets

Only when staleTime is zero

Only in production

Submit answers

## **8. Final interview answer**

If the interviewer asks, "Context API vs React Query?", a strong answer is:

> Context API is a React mechanism for sharing client-side values across components. I use it for relatively stable global UI state such as theme, locale and application preferences.
>
> TanStack Query is designed for server-state management. It handles fetching, caching, request deduplication, background synchronization, pagination and mutations.
>
> I generally use both together. Context handles client-side state, while React Query manages API data. I avoid using Context as a replacement for a server-state library because it requires manually managing caching, loading, errors, refetching and synchronization.

**One important correction to your original notes:** Context is not necessarily best for frequently updated shared state. Frequent updates to a large Context can cause performance problems. Choose the state mechanism based on update patterns and subscription requirements.

![alt text](../../Assets/images/Context%20API%20vs%20React%20Query1.jpeg)
