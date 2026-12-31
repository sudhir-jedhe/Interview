### **Option 3: WebSocket or Server-Sent Events**

For frequently changing data, polling might be inefficient.

A better architecture may be:

```plaintext
Backend
   |
   v
WebSocket / SSE
   |
   v
Notification Store
   |
   v
Notification Component
```

For example:

```javascript
useEffect(() => {
  const socket = new WebSocket("wss://example.com/notifications");

  socket.onmessage = (event) => {
    const notification = JSON.parse(event.data);

    queryClient.setQueryData(["notifications"], (previous) =>
      updateNotifications(previous, notification),
    );
  };

  return () => socket.close();
}, [queryClient]);
```

Production code should also handle reconnects, message validation, duplicate events, ordering and cleanup.

### **How do I choose?**

| Situation                               | Recommended approach               |
| --------------------------------------- | ---------------------------------- |
| Same data, slightly different freshness | Shared query with observer options |
| Different API resources                 | Separate query keys                |
| High-frequency updates                  | WebSocket/SSE                      |
| Infrequent updates                      | Refetch on focus or interval       |
| Server pushes updates                   | Update query cache or invalidate   |

**Critical rule:** Don't create different query keys merely to get different polling intervals if the underlying data is identical. That can create duplicate requests and duplicated cache entries.

### **Interview-ready answer**

"I would first check whether all five components really need the same server resource. If they do, I can use one shared query with observer-specific freshness settings, understanding that a refetch updates shared cached data. If one component needs independently updated data, I would separate that resource into its own query. For high-frequency updates, I would consider WebSockets or SSE instead of continuously polling the entire dashboard."

## **5. How would you identify whether a third-party dependency is responsible for increased INP or initial JavaScript execution time?**

**Answer:** I would combine bundle analysis, browser performance profiling and controlled experiments.

A large dependency isn't necessarily the cause of poor INP. I need evidence that its code contributes to the problem.

### **Step 1: Understand the two metrics**

**INP — Interaction to Next Paint**

# **≤ 200 ms**

Good threshold, evaluated at the 75th percentile of real-user experiences.

INP measures the responsiveness of user interactions across a page visit.

**Initial JavaScript execution**

Not a single Web Vital. It describes startup costs such as JavaScript parsing, compilation, execution and framework initialization.

INP can be broken down into three parts:

1. Input delay — time before the event handler starts.
2. Processing duration — time spent handling the interaction.
3. Presentation delay — time until the next frame is presented.

A third-party library can affect any of these.

### **Step 2: Identify the dependency in the bundle**

Use a bundle analyzer appropriate to your build system.

For example, in a Vite project:

```bash
npm run build
```

You can integrate a Rollup-compatible visualizer to inspect the dependency graph.

Look for:

- Large packages.
- Duplicate dependencies.
- Unused exports.
- Heavy transitive dependencies.
- Packages included in the initial bundle unnecessarily.

Example:

```plaintext
Initial JavaScript
  ├── React
  ├── Application code
  ├── Chart library
  ├── Date library
  ├── Editor library
  └── Utility package
```

A chart editor or rich-text editor may be better loaded only when its feature is opened.

### **Step 3: Use Chrome DevTools Performance**

Record the problematic interaction.

Inspect:

- Main-thread activity.
- Long JavaScript tasks.
- Event handlers.
- Function call stacks.
- Script evaluation.
- Layout and paint.
- Third-party script execution.

Suppose opening a chart takes 400 ms.

The trace reveals:

```plaintext
Click interaction
    |
    v
Application handler
    |
    v
Chart library initialization
    |
    v
Large calculation
    |
    v
Browser rendering
```

Now you have a possible cause rather than a guess.

Use the Bottom-Up and Call Tree views to identify expensive functions and their originating scripts.

### **Step 4: Check whether the dependency affects initial loading**

Use Chrome DevTools Network and Performance panels.

Measure:

| Metric               | What it tells you           |
| -------------------- | --------------------------- |
| Transfer size        | Download cost               |
| Parse/compile time   | JavaScript preparation cost |
| Script evaluation    | JavaScript execution cost   |
| Main-thread blocking | Work delaying other tasks   |
| LCP                  | Loading experience          |
| INP                  | Interaction responsiveness  |

A dependency can have a small compressed download size but still perform expensive initialization.

Likewise, a large dependency may have little startup impact if it is loaded only when needed.

### **Step 5: Perform a controlled experiment**

This is the most important step.

Suppose you suspect a chart library.

Run three comparisons:

**Dependency investigation**

Baseline

**A. Existing application**

Record bundle size, script evaluation, interaction duration and INP.

Experiment

**B. Temporarily remove or replace the library**

Compare the same route and interaction with equivalent functionality where possible.

Validation

**C. Lazy-load or optimize the dependency**

Compare again to determine whether the change improves the intended metric.

Keep the test environment, data, browser conditions and interactions consistent.

For production, use real-user monitoring (RUM) to compare field INP distributions, ideally segmented by route, device and application version.

### **Step 6: Choose the appropriate optimization**

| Problem                                          | Possible solution                |
| ------------------------------------------------ | -------------------------------- |
| Library included in initial bundle unnecessarily | Dynamic import                   |
| Only a small portion is used                     | Tree-shaking or a smaller import |
| Expensive initialization                         | Lazy initialization              |
| Heavy calculation                                | Web Worker                       |
| Expensive event handler                          | Optimize handler                 |
| Large DOM generated by library                   | Reduce DOM or virtualize         |
| Duplicate dependency versions                    | Dependency deduplication         |
| Unnecessary library                              | Remove or replace it             |

### **Example: Lazy-loading a chart**

```javascript
import { lazy, Suspense } from "react";

const DashboardChart = lazy(() => import("./DashboardChart"));

function Dashboard() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <DashboardChart />
    </Suspense>
  );
}
```

This can reduce initial JavaScript work if the chart isn't needed immediately.

But it can also delay the chart when the user first opens it. Lazy loading moves work; it doesn't eliminate work.

### **Interview-ready answer**

"I would first inspect the production bundle to identify large and duplicated dependencies. Then I would use Chrome Performance to trace script evaluation, long tasks and the actual interaction call stack. I would compare baseline performance against a controlled build with the suspected dependency removed, replaced or lazy-loaded. Finally, I would validate the improvement using real-user INP data, segmented by route and device. I wouldn't conclude that a library is responsible based on bundle size alone."

# **Final senior-level revision**

| Question                   | Core engineering concept  | What a strong answer demonstrates          |
| -------------------------- | ------------------------- | ------------------------------------------ |
| 1. Redux to TanStack Query | Data ownership            | Single source of truth                     |
| 2. Optimistic rollback     | Concurrency control       | Safe rollback and versioning               |
| 3. Backward compatibility  | API contract              | Incremental migration                      |
| 4. Shared query freshness  | Cache architecture        | Observer configuration and data separation |
| 5. Dependency performance  | Performance investigation | Measurement and controlled experiments     |

## **Test yourself: Senior React challenge**

**Advanced React assessment**

0/5 answered

**1. A TanStack Query cache and Redux both contain the same user data. What is the biggest architectural risk?**

Too many components

Two independent sources of truth

React cannot render both

**2. Mutation A and B optimistically update the same record. A fails after B succeeds. What can go wrong?**

A's full snapshot rollback can erase B's update

React automatically merges both snapshots

TanStack Query prevents all concurrent mutations

**3. How do you protect an update from overwriting another user's newer server update?**

React.memo

A local useRef

ETag/version checks on the server

**4. Five components share a query. One polls every five seconds. What happens?**

Only that component sees the refreshed cache

The shared query can refresh and notify other observers

Each component automatically gets an independent cache

**5. What proves a third-party library causes poor INP?**

It has a large npm package size

It has many downloads

A performance trace and controlled experiment link it to the slow interaction

Submit answers

**The senior developer mindset:** Don't just make the happy path work. Design for concurrent updates, multiple consumers, migration failures, stale data, backward compatibility and measurable performance.

This is a good mental model for deciding where React state belongs. I would make one important senior-level correction:

**Don't classify state only by how many components consume it. Classify it by ownership, lifecycle, source of truth and synchronization requirements.**

For example, server data can be needed by 20 components and still belong in TanStack Query rather than Redux.

# **1. Three types of state in React**

**Local UI State**

Component-owned

Temporary state owned by one component or a tightly coupled component group.

Examples: modal visibility, input value, dropdown visibility, selected tab.

Typical tools: useState, useReducer

**Shared Client State**

Client-owned

Client-owned information shared across different components or features.

Examples: theme preference, shopping cart draft, active workflow, client-side preferences.

Typical tools: Context, Redux, Zustand

**Server State**

Server-owned

Data persisted and controlled by the backend, potentially changing outside your application.

Examples: users, products, orders, transactions, posts.

Typical tools: TanStack Query, SWR

# **2. Important correction to the decision flow**

The infographic suggests that if multiple components need data, you should check whether it needs sharing or persistence, otherwise keep it as server state.

That distinction can be confusing.

Consider this example:

- Five components need the same user profile.
- The profile comes from an API.
- The backend can update it.
- All five components should display consistent data.

This is server state, even though it is shared.

The correct decision flow is:

**Where does the data originate and who owns it?**

**Component interaction**

Temporary UI data

**Backend data**

Persisted server data

**Local or shared client state**

Choose based on who needs it.

**Server state**

Query cache and synchronization.

Then decide whether URL synchronization or persistence is also required.

# **3. Real-world example: Financial dashboard**

Consider a dashboard containing accounts, transactions, filters, charts and notifications.

| State                   | Owner                      | Reason                             |
| ----------------------- | -------------------------- | ---------------------------------- |
| Modal visibility        | Local                      | Temporary UI interaction           |
| Search input            | Local                      | Temporary user input               |
| Selected account        | URL or shared client state | Depends on navigation requirements |
| Theme                   | Shared client              | Application preference             |
| Authentication workflow | Shared client/auth layer   | Cross-feature access               |
| Account balance         | Server                     | Backend-owned financial data       |
| Transactions            | Server                     | Backend-owned records              |
| Transaction filters     | URL or local               | Depends on whether shareable       |
| Unsaved profile changes | Form state                 | User's working draft               |
| Notification feed       | Server                     | Persisted backend data             |

One important distinction: authentication tokens and authorization decisions should not be treated as ordinary UI state. Sensitive credentials need appropriate secure storage and server-side authorization checks.

# **4. Code example: Correct separation**

Suppose you have a profile page.

**Server state — TanStack Query**

```typescript
function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
}
```

**Form state — React Hook Form**

```typescript
function ProfileForm({ profile }) {
  const form = useForm({
    defaultValues: {
      name: profile.name,
      email: profile.email
    }
  });

  return (
    <form onSubmit={form.handleSubmit(saveProfile)}>
      <input {...form.register("name")} />
      <input {...form.register("email")} />
      <button type="submit">Save</button>
    </form>
  );
}
```

**Shared client state — Zustand**

```typescript
const useAppStore = create((set) => ({
  theme: "light",

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
}));
```

**Local state — useState**

```typescript
function ProfilePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        Edit profile
      </button>

      {showModal && <EditProfileModal />}
    </>
  );
}
```

Notice that each state type has a clear owner.

# **5. Five senior-level mistakes to avoid**

| Mistake                                           | Better approach                                    |
| ------------------------------------------------- | -------------------------------------------------- |
| Putting every state in Redux                      | Classify ownership first                           |
| Putting API responses in Redux and Query          | Avoid duplicate sources of truth                   |
| Putting every shared value in Context             | Use appropriate subscriptions and state boundaries |
| Persisting every state in localStorage            | Persist only intentional, suitable data            |
| Keeping shareable filters only in component state | Consider URL search parameters                     |

Also remember:

- A custom hook doesn't automatically share state.
- Context updates can rerender consumers.
- Redux and Zustand selectors can narrow subscriptions.
- TanStack Query cache is shared when components use the same QueryClient and query key.
- Form state should not automatically be overwritten by background refetches.

# **6. Test your state ownership decisions**

**State management assessment**

0/5 answered

**1. Five components need the same user profile fetched from the backend. Where should the data live?**

Redux only

TanStack Query

Each component's useState

**2. A modal is used by only one component. Where should its visibility state live?**

Redux

TanStack Query

Local useState

**3. A theme preference must be accessible throughout the application. What is appropriate?**

Shared client state

Server query cache by default

A separate useState in every component

**4. A user changes a profile name but hasn't saved it. What owns the draft?**

Server query cache directly

Form state

Global API cache

**5. A transaction filter should be shareable through a URL. Where should it live?**

URL search parameters

Only component state

Only Redux

Submit answers

## **Final interview answer**

"I follow a local-first state management strategy. I keep temporary UI interactions local, promote genuinely shared client-owned data to Context or a state management library, and manage backend-owned data through a server-state solution such as TanStack Query. I use URL state when users need shareable navigation or filters. My objective is to establish clear ownership, avoid duplicated sources of truth and minimize unnecessary synchronization."

**Remember this distinction: Local vs shared describes scope. Client vs server describes ownership. URL describes where navigation state is represented.** These are related but independent decisions.
