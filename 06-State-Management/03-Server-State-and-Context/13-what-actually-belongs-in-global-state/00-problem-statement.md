# **5 Senior React Production Scenarios — Interview Answers**

These questions evaluate your ability to make architectural decisions, investigate performance problems, refactor safely and manage dependencies.

I'll explain each using a practical production approach, implementation examples, edge cases and an interview-ready answer.

## **1. Your Redux store contains 30 unrelated state properties. How would you identify which state should remain global?**

**Answer:** I would audit each state property based on ownership, consumers, lifecycle and whether it needs to be shared across routes or components.

I would not move everything out of Redux blindly.

### **Step 1: Classify the state**

Suppose the application has these 30 properties:

| State                  | Recommended location             | Reason                   |
| ---------------------- | -------------------------------- | ------------------------ |
| Authentication session | Shared auth layer                | Used across features     |
| Current user           | Shared auth layer or query cache | Shared user data         |
| Theme                  | Context/Zustand                  | Application-wide         |
| Sidebar visibility     | Local state or layout state      | UI-specific              |
| Modal visibility       | Local state                      | Usually temporary        |
| Search input           | Local state                      | Component-specific       |
| Table sorting          | Local state or URL               | Depends on sharing       |
| Pagination             | URL or local state               | Shareable navigation     |
| User profile           | TanStack Query                   | Server state             |
| Transactions           | TanStack Query                   | Server state             |
| Notifications          | Shared store/query cache         | Depends on source        |
| Form values            | React Hook Form                  | Temporary draft          |
| Form validation errors | React Hook Form                  | Form-specific            |
| Selected tab           | Local state or URL               | Navigation-specific      |
| Dashboard filters      | URL or feature state             | Shareable filters        |
| Shopping cart          | Shared store                     | Cross-component workflow |

The remaining properties should be classified using the same criteria.

### **Step 2: Ask four questions**

For every property:

1. Is it consumed by multiple unrelated components?
2. Does it need to survive navigation?
3. Does it need to be synchronized across the application?
4. Is it server-owned data or temporary UI state?

### **Step 3: Decide the owner**

**State ownership decision**

**Does multiple UI need the state?**

**No**

**Local state**

useState / useReducer

**Yes**

**Check ownership**

Shared or server state?

**Server-owned data** → TanStack Query

**Shared client workflow** → Redux / Zustand / Context

**Shareable navigation state** → URL parameters

### **Step 4: Refactor incrementally**

Don't migrate all 30 properties in one PR.

Example:

```plaintext
Before:
Redux Store
  ├── Profile API data
  ├── Transaction API data
  ├── Modal
  ├── Search
  ├── Theme
  └── Authentication

After:
TanStack Query
  ├── Profile
  └── Transactions

Redux
  ├── Authentication workflow
  └── Shared application workflow

Context
  └── Theme

Local State
  ├── Modal
  └── Search

URL
  └── Pagination and shareable filters
```

**Important edge cases:**

- Preserve state needed across navigation.
- Don't duplicate the same server data in Redux and TanStack Query without a clear reason.
- Avoid changing state ownership and UI behavior simultaneously.
- Verify persistence, permissions and logout cleanup.

**Interview-ready answer:**

"I would first audit the 30 properties and classify them into local UI state, shared client state, server state and URL state. Then I would migrate each category incrementally. I would keep Redux for genuinely shared client workflows, use TanStack Query for server data, and localize temporary UI state. I would verify behavior and rendering performance after every migration."

## **2. A component uses React.memo, useMemo and useCallback everywhere but is still slow. How would you investigate it?**

**Answer:** I would stop adding memoization and identify where the actual time is being spent.

Memoization doesn't automatically solve performance problems.

### **Step 1: Identify the bottleneck**

Use three tools:

| Tool                    | What I investigate                                 |
| ----------------------- | -------------------------------------------------- |
| React DevTools Profiler | Component renders and commit durations             |
| Chrome Performance      | JavaScript execution, long tasks, layout and paint |
| Network tab             | API latency, payload size and duplicate requests   |

### **Step 2: Investigate common problems**

**Problem A: Expensive calculations**

```javascript
function Dashboard({ transactions }) {
  const result = transactions
    .filter((t) => t.status === "SUCCESS")
    .sort((a, b) => b.amount - a.amount);

  return <TransactionTable data={result} />;
}
```

If this processes 50,000 records on every render, it can become expensive.

Possible improvements:

```javascript
const result = useMemo(() => {
  return transactions
    .filter((t) => t.status === "SUCCESS")
    .sort((a, b) => b.amount - a.amount);
}, [transactions]);
```

This helps only when the calculation is expensive and the dependency reference remains stable.

For very large datasets, server-side filtering/sorting or a Web Worker may be more appropriate.

**Problem B: Large DOM**

Rendering thousands of table rows can be slow even if React renders efficiently.

Solution: Virtualization.

```javascript
// Conceptual example using a virtualization library
const virtualRows = rowVirtualizer.getVirtualItems();

return (
  <div>
    {virtualRows.map((row) => (
      <TransactionRow key={row.key} transaction={transactions[row.index]} />
    ))}
  </div>
);
```

Only visible rows and a small overscan region need to be mounted.

**Problem C: Too many WebSocket updates**

Suppose a dashboard receives 100 updates per second.

Updating React state for every individual message may create excessive work.

Possible solution:

```javascript
const pendingUpdates = useRef([]);

function onMessage(message) {
  pendingUpdates.current.push(message);
}

useEffect(() => {
  const timer = setInterval(() => {
    if (!pendingUpdates.current.length) return;

    const updates = pendingUpdates.current.splice(0);

    setTransactions((previous) => applyUpdates(previous, updates));
  }, 100);

  return () => clearInterval(timer);
}, []);
```

This batches updates rather than triggering one state update per message.

For production, I would also consider deduplication, ordering, reconnect behavior and bounded buffering.

**Problem D: Browser rendering**

Even if React commits quickly, the browser can be slow because of:

- Large images.
- Expensive CSS.
- Forced synchronous layout.
- Heavy charts.
- Long JavaScript tasks.

### **Step 3: Follow this investigation sequence**

1. Reproduce the performance issue consistently.
2. Record a React Profiler trace.
3. Record a Chrome Performance trace.
4. Identify whether the bottleneck is React, JavaScript, network or browser rendering.
5. Optimize the actual bottleneck.
6. Repeat the same measurements and compare.

**Interview-ready answer:**

"I wouldn't add more memoization. I would profile the component, inspect expensive calculations, DOM size, network activity and browser main-thread work. If the problem is large datasets, I would consider virtualization and server-side processing. If it's frequent updates, I would batch and deduplicate them. Finally, I would compare profiling results before and after."

## **3. A dashboard component has 500 lines of code. How would you refactor it without breaking existing behavior?**

**Answer:** I would use incremental, behavior-preserving refactoring rather than rewriting the entire component.

A 500-line component isn't automatically bad. The concern is whether it has multiple responsibilities and difficult dependencies.

### **Step 1: Understand the existing behavior**

Before changing anything, document:

- Existing UI behavior.
- API requests.
- State dependencies.
- User interactions.
- Validation rules.
- Error handling.
- Loading states.
- Navigation behavior.

Create tests for important existing workflows.

### **Step 2: Identify responsibility boundaries**

Suppose the component currently handles:

```plaintext
Dashboard.jsx (500 lines)
  ├── API fetching
  ├── Filtering
  ├── Sorting
  ├── Pagination
  ├── Chart rendering
  ├── Table rendering
  ├── Modal handling
  ├── Export
  └── Error handling
```

I would separate it into:

```plaintext
Dashboard/
  ├── DashboardPage.jsx
  ├── components/
  │   ├── DashboardHeader.jsx
  │   ├── DashboardFilters.jsx
  │   ├── DashboardChart.jsx
  │   ├── DashboardTable.jsx
  │   └── ExportButton.jsx
  ├── hooks/
  │   ├── useDashboardData.js
  │   └── useDashboardFilters.js
  ├── services/
  │   └── dashboardApi.js
  └── utils/
      ├── filterTransactions.js
      └── exportTransactions.js
```

### **Step 3: Extract pure functions first**

This is often the safest first step.

Before:

```javascript
function Dashboard() {
  const filtered = transactions
    .filter((item) => item.status === selectedStatus)
    .sort((a, b) => b.date - a.date);

  // Other UI and logic
}
```

After:

```javascript
export function filterTransactions(transactions, selectedStatus) {
  return transactions
    .filter(
      (item) => selectedStatus === "ALL" || item.status === selectedStatus,
    )
    .sort((a, b) => b.date - a.date);
}
```

Pure functions are easier to test because they don't depend on React lifecycle or component rendering.

### **Step 4: Extract UI components**

```javascript
function DashboardPage() {
  const dashboard = useDashboardData();

  return (
    <main>
      <DashboardHeader />

      <DashboardFilters />

      <DashboardChart data={dashboard.chartData} />

      <DashboardTable transactions={dashboard.transactions} />
    </main>
  );
}
```

### **Step 5: Move API responsibilities**

```javascript
function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboard,
  });
}
```

### **Step 6: Validate every migration**

| Refactoring step     | Validation            |
| -------------------- | --------------------- |
| Extract utilities    | Unit tests            |
| Extract components   | Component tests       |
| Extract custom hooks | Hook tests            |
| Change API handling  | MSW integration tests |
| Complete feature     | E2E regression tests  |

### **Important edge cases**

1. Don't accidentally change state ownership.
2. Preserve component keys and identity.
3. Avoid resetting form values during extraction.
4. Preserve effect cleanup and subscriptions.
5. Maintain loading and error behavior.
6. Avoid changing API contracts during a structural refactor.
7. Check accessibility and keyboard interactions.

### **Recommended delivery strategy**

## **Incremental refactoring plan**

1. **PR 1 — Establish baseline**

   Add tests and document existing behavior.

2. **PR 2 — Extract utilities**

   Move pure business logic and test independently.

3. **PR 3 — Extract components**

   Separate UI responsibilities.

4. **PR 4 — Extract hooks and services**

   Isolate stateful workflows and API communication.

5. **PR 5 — Verify and optimize**

   Run regression tests and profile the result.

**Interview-ready answer:**

"I would first establish a behavioral baseline using existing tests and documented workflows. Then I would extract pure functions, UI components, hooks and API services incrementally. I would keep each PR small and run regression tests after every step. I wouldn't combine architectural refactoring with unrelated feature changes."

## **4. Five components fetch the same API endpoint. How would you introduce shared caching, retries, cancellation and invalidation?**

**Answer:** I would centralize the API communication in a service and use TanStack Query to manage shared server state.

### **Before**

```plaintext
Component A → GET /api/users
Component B → GET /api/users
Component C → GET /api/users
Component D → GET /api/users
Component E → GET /api/users
```

Potential problems:

- Duplicate requests.
- Inconsistent loading and errors.
- No shared cache.
- Difficult invalidation after updates.

### **After**

**Shared server-state architecture**

Component A

Component B

Component C

Component D / E

**useUsers()**

Shared query identity

**TanStack Query Cache**

Shared server data and request lifecycle

**GET /api/users**

### **Step 1: Create API service**

```javascript
export async function getUsers(signal) {
  const response = await fetch("/api/users", {
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
```

### **Step 2: Create shared custom hook**

```javascript
export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: ({ signal }) => getUsers(signal),
    staleTime: 30_000,
    retry: 2,
  });
}
```

All five components call the same hook:

```javascript
function UserList() {
  const { data, isPending, error } = useUsers();

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error loading users</p>;

  return data.map((user) => <p key={user.id}>{user.name}</p>);
}
```

With a shared QueryClient and identical query keys, components can share cached data and in-flight requests.

### **Step 3: Configure global retry and caching policies**

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: (failureCount, error) => {
        if (error.status >= 400 && error.status < 500) {
          return false;
        }

        return failureCount < 2;
      },
    },
  },
});
```

Note: `error.status` assumes your API layer attaches an HTTP status to thrown errors. Native `fetch` errors don't automatically provide this property.

### **Step 4: Handle cancellation**

TanStack Query supplies an `AbortSignal` to the query function.

```javascript
useQuery({
  queryKey: ["users"],
  queryFn: ({ signal }) => getUsers(signal),
});
```

When an obsolete query is cancelled, the signal can abort the supported network operation.

An important distinction: if several components observe the same query, one component unmounting doesn't necessarily mean the shared request is no longer needed.

### **Step 5: Invalidate after mutation**

Suppose a user is created:

```javascript
function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}
```

The users query becomes stale and can be refetched according to its active observers and query configuration.

### **Production considerations**

| Concern                  | Solution                                   |
| ------------------------ | ------------------------------------------ |
| Same endpoint, same data | Same query key                             |
| Different filters        | Include filters in query key               |
| Retry transient failures | Retry policy                               |
| Authentication failure   | Don't blindly retry                        |
| Obsolete reads           | AbortSignal                                |
| Update user              | Invalidate or update cache                 |
| Concurrent updates       | Versioning / conflict resolution           |
| Logout                   | Clear or isolate user-specific cached data |

**Very important:** A query key must represent the data identity. For example:

```javascript
["users", { status: "ACTIVE", page: 1 }];
```

should be different from:

```javascript
["users", { status: "INACTIVE", page: 1 }];
```

Don't use the same query key for different server responses.

**Interview-ready answer:**

"I would introduce a shared API service and a custom hook backed by TanStack Query. All five components would use the same query key, allowing them to share cached server data and in-flight requests. I would configure stale time, garbage collection and retry policies, pass the query signal to fetch for cancellation, and invalidate or update the cache after mutations. I would also handle authentication isolation and concurrent updates."

## **5. Your team wants to install five new libraries. How would you evaluate whether each dependency is justified?**

**Answer:** I would evaluate each library based on business value, technical necessity, maintenance cost, security, performance and whether native capabilities already solve the problem.

I wouldn't reject a library just because it increases bundle size.

### **Step 1: Identify the problem**

Example:

| Library proposal  | Actual requirement                      |
| ----------------- | --------------------------------------- |
| Date library      | Date formatting and timezone conversion |
| Tooltip library   | Accessible tooltip positioning          |
| Debounce library  | Search input debounce                   |
| State library     | Shared client workflow                  |
| Animation library | Complex interactive animations          |

### **Step 2: Evaluate native alternatives**

| Requirement           | Possible alternative            |
| --------------------- | ------------------------------- |
| Basic date formatting | `Intl.DateTimeFormat`           |
| Simple debounce       | `setTimeout` and `clearTimeout` |
| Simple state          | React hooks                     |
| Simple dialog         | Native dialog element           |
| HTTP requests         | `fetch`                         |
| Simple animation      | CSS transitions                 |

If the requirement is simple, native functionality may be sufficient.

If the requirement is complex, a library may reduce risk and development time.

### **Step 3: Evaluate the dependency**

I would use these criteria:

| Criterion     | Questions                                       |
| ------------- | ----------------------------------------------- |
| Functionality | Does it solve the actual requirement?           |
| Bundle size   | How much code reaches users?                    |
| Maintenance   | Is it actively maintained?                      |
| Security      | Are there known vulnerabilities?                |
| Compatibility | Does it support our React and browser targets?  |
| Accessibility | Does it meet keyboard and screen-reader needs?  |
| TypeScript    | Are types reliable?                             |
| Licensing     | Is its license acceptable?                      |
| Community     | Is there sufficient adoption and documentation? |
| Testing       | Can we test it reliably?                        |

### **Step 4: Check dependency impact**

For frontend projects:

```bash
npm ls
npm outdated
npm audit
```

For bundle analysis, use a bundler analyzer appropriate to the build system.

Check:

- Direct and transitive dependencies.
- Bundle contribution.
- Duplicate package versions.
- Vulnerabilities.
- Upgrade complexity.

`npm audit` is useful, but it does not prove that a dependency is completely secure.

### **Step 5: Make a decision**

**Dependency decision process**

Identify actual requirement

Evaluate native solution

Evaluate library benefits and risks

**Justified**

Adopt and maintain

**Not justified**

Use simpler alternative

### **Example: Date library decision**

If the application only displays:

```plaintext
01 Jan 2027
```

`Intl.DateTimeFormat` may be enough.

But if it needs:

- Complex timezone conversions.
- Date arithmetic.
- Recurring calendar rules.
- Locale-aware parsing.
- Calendar calculations.

A dedicated date library may be justified.

**Interview-ready answer:**

"I would first understand the requirement and evaluate whether browser or React capabilities already solve it. If a library is needed, I would compare functionality, bundle size, maintenance, security, compatibility, accessibility and licensing. I would also examine transitive dependencies and the long-term upgrade cost. My goal isn't to minimize dependencies at any cost; it's to minimize unnecessary complexity."

# **Final senior interview comparison**

| Scenario                       | What the interviewer is evaluating  |
| ------------------------------ | ----------------------------------- |
| 1. Redux with 30 properties    | State ownership and architecture    |
| 2. Memoized but slow component | Profiling and performance debugging |
| 3. 500-line dashboard          | Safe incremental refactoring        |
| 4. Five duplicate API calls    | Server-state architecture           |
| 5. Five new libraries          | Engineering judgment and trade-offs |

## **Five follow-up questions to practice**

These are harder than the original questions:

1. What happens if you migrate Redux server data to TanStack Query while another component still reads the old Redux cache?
2. How would you prevent an optimistic update rollback from overwriting another user's newer update?
3. How would you refactor a dashboard while maintaining backward compatibility for other teams consuming its components?
4. What happens if five components share a query but one requires more frequent updates than the others?
5. How would you identify whether a third-party dependency is responsible for increased INP or initial JavaScript execution time?

**My recommendation for interview preparation:** Practice answering each scenario in this sequence: **Problem → Investigation → Design decision → Implementation → Edge cases → Trade-offs → Measurement.** That demonstrates senior-level engineering judgment rather than just familiarity with React APIs.

# **5 Advanced Senior React Scenarios — Production Architecture**

These questions go beyond React hooks. They test data consistency, concurrent updates, backward compatibility, cache design and browser performance.

The important skill is understanding what can go wrong when multiple components, teams or systems interact.

## **1. What happens if you migrate Redux server data to TanStack Query while another component still reads the old Redux cache?**

**Answer:** You create two sources of truth for the same server data.

This can cause inconsistent UI, stale data, duplicated requests and difficult debugging.

### **Example**

Initially:

```plaintext
                  Redux Store
                      |
             users: User[]
                      |
          ┌───────────┴───────────┐
          |                       |
      UserList                UserDetails
```

You introduce TanStack Query:

```plaintext
             TanStack Query Cache
                      |
                  useUsers()
                      |
                  NewComponent


                  Redux Store
                      |
                  users: User[]
                      |
                  OldComponent
```

Now imagine:

1. NewComponent updates a user's name through an API.
2. TanStack Query receives the updated user.
3. OldComponent still reads the old Redux data.
4. Both components display different names.

Data consistency problem

### **Step 1: Identify all Redux consumers**

Search for:

```javascript
useSelector((state) => state.users);
```

Also identify:

- Redux selectors.
- Thunks and sagas.
- Middleware.
- Components reading nested user data.
- Tests depending on the old state shape.

### **Step 2: Define one source of truth**

I would make TanStack Query the owner of server data.

Redux should retain only genuinely shared client-side state.

```plaintext
TanStack Query
  └── Users API data

Redux
  └── Selected user ID
  └── UI workflow state
```

### **Step 3: Migrate consumers incrementally**

A safe migration sequence:

1. Introduce a shared query key and API service.
2. Migrate one component to `useUsers()`.
3. Verify behavior.
4. Migrate remaining consumers.
5. Remove Redux server-data selectors and reducers.
6. Remove obsolete API thunks.
7. Delete the old cache after all consumers are migrated.

### **What if both systems must temporarily coexist?**

For a short transition, you can use an explicit compatibility adapter.

For example, an application-level synchronization layer can update Redux from query data while legacy consumers remain.

However, this introduces synchronization complexity:

- Which cache wins?
- What happens when requests finish out of order?
- How are errors represented?
- How are deletions handled?
- What happens during logout?

I would avoid indefinite bidirectional synchronization.

**Important:** Do not blindly initialize TanStack Query from Redux and then assume the two caches remain synchronized. Initial hydration is not ongoing synchronization.

### **Interview-ready answer**

"I would avoid maintaining two independent sources of truth. I would inventory all Redux consumers, establish TanStack Query as the owner of server data, and migrate consumers incrementally. If temporary compatibility is required, I would use a one-way adapter with a clear removal deadline. Once migration is complete, I would remove the Redux server cache and obsolete selectors."

## **2. How would you prevent an optimistic update rollback from overwriting another user's newer update?**

**Answer:** I would use version-based concurrency control on the server and carefully manage optimistic updates in the client cache.

There are actually two different problems here:

1. Two mutations from the same browser overlap.
2. Two different users update the same record.

Both need attention.

### **Scenario A: Two mutations from the same browser**

Suppose the initial profile is:

```javascript
{ name: "John", city: "Pune" }
```

Two updates happen:

```plaintext
Mutation A: name = "David"
Mutation B: city = "Mumbai"
```

The timeline:

```plaintext
Initial cache: John, Pune

A starts → David, Pune
B starts → David, Mumbai

A fails → rollback to John, Pune
```

Incorrect rollback

The rollback for A has accidentally removed B's successful optimistic update.

### **Why does this happen?**

A common implementation saves a full cache snapshot:

```javascript
onMutate: async (newData) => {
  const previous = queryClient.getQueryData(["profile"]);

  queryClient.setQueryData(["profile"], old => ({
    ...old,
    ...newData
  }));

  return { previous };
},

onError: (_error, _variables, context) => {
  queryClient.setQueryData(
    ["profile"],
    context.previous
  );
}
```

The snapshot may no longer represent the latest cache state when the mutation fails.

### **Better approach**

For overlapping updates, avoid blindly restoring an old full snapshot.

Possible strategies:

**Strategy 1: Serialize mutations per record**

Allow only one update to a profile at a time.

```plaintext
Update A → complete
              ↓
          Update B
```

This is simpler when concurrent edits aren't required.

**Strategy 2: Use operation-specific rollback**

Track which optimistic change belongs to which mutation. On failure, remove or reverse only that operation, while preserving later changes.

This is more complex because operations may depend on one another.

**Strategy 3: Reconcile with authoritative server data**

On failure, refetch the latest server state rather than assuming an old snapshot is still correct.

```javascript
onError: async () => {
  await queryClient.invalidateQueries({
    queryKey: ["profile"],
  });
};
```

This is often a practical choice, although the UI may temporarily display an optimistic value until reconciliation finishes.

### **Scenario B: Another user updates the same profile**

Imagine:

```plaintext
Server version 10: name = John

User A reads version 10.
User B reads version 10.

User B updates name = David.
Server version becomes 11.

User A submits name = Michael using version 10.
```

Without concurrency protection, User A might overwrite User B's update.

The solution is server-side optimistic concurrency control.

Example:

```http
GET /api/profile/123
```

Response:

```http
ETag: "version-10"
```

User A submits:

```http
PATCH /api/profile/123
If-Match: "version-10"
```

If the server has already moved to version 11, it rejects the stale update with `412 Precondition Failed`.

The client then:

1. Fetches the latest profile.
2. Shows the conflict or merges changes according to business rules.
3. Lets the user retry with current data.

**Correct concurrency model**

Client optimistic update

Server checks version / ETag

**Version matches**

Persist update and return new version.

**Version differs**

Reject stale update and reconcile.

### **Interview-ready answer**

"I would distinguish overlapping mutations within one client from concurrent updates across users. For client-side mutations, I would serialize updates or use operation-specific rollback rather than restoring stale full snapshots. For cross-user concurrency, I would use server-side versioning or ETags with conditional requests. A stale update should be rejected and reconciled with the latest server state."

## **3. How would you refactor a dashboard while maintaining backward compatibility for other teams consuming its components?**

**Answer:** I would use an incremental migration strategy, preserve the existing public API and introduce new internal implementations behind compatible interfaces.

This is particularly important when a shared component library is consumed by multiple teams.

### **Example**

Team A, Team B and Team C currently use:

```javascript
<Dashboard userId="123" showFilters={true} onUserSelect={handleSelect} />
```

You want to refactor the dashboard into smaller components.

The danger is changing its props or behavior and breaking all three teams.

### **Step 1: Separate public API from internal implementation**

```plaintext
Dashboard/
  ├── index.ts
  ├── Dashboard.tsx          ← Public API
  ├── DashboardInternal.tsx  ← New implementation
  ├── components/
  │   ├── DashboardHeader.tsx
  │   ├── DashboardFilters.tsx
  │   └── DashboardTable.tsx
  └── hooks/
      └── useDashboard.ts
```

Keep the existing public component:

```typescript
export function Dashboard(props: DashboardProps) {
  return <DashboardInternal {...props} />;
}
```

The internal structure can change without forcing consumers to change their imports.

### **Step 2: Preserve the existing contract**

Maintain:

- Existing prop names.
- Prop types.
- Default values.
- Callback behavior.
- Event ordering where consumers rely on it.
- Loading and error behavior.
- Accessibility behavior.
- CSS class names or styling contracts where publicly supported.

Do not assume that undocumented behavior is unused. Check actual consumer usage.

### **Step 3: Introduce new functionality additively**

Suppose you want a new `filters` configuration.

Prefer:

```typescript
interface DashboardProps {
  userId: string;
  showFilters?: boolean;
  onUserSelect?: (userId: string) => void;

  // New optional prop
  filters?: FilterConfig[];
}
```

Avoid removing `showFilters` immediately.

If you need to replace an old prop:

```typescript
interface DashboardProps {
  showFilters?: boolean;

  /** @deprecated Use filters instead. */
  legacyFiltersEnabled?: boolean;

  filters?: FilterConfig[];
}
```

Keep behavior deterministic when both old and new props are provided. Document which takes precedence.

### **Step 4: Test consumer compatibility**

I would use:

| Test                    | Purpose                      |
| ----------------------- | ---------------------------- |
| Unit tests              | Internal component behavior  |
| Contract tests          | Public props and callbacks   |
| Integration tests       | Dashboard behavior           |
| Consumer tests          | Existing team integrations   |
| Visual regression tests | Detect UI changes            |
| TypeScript compilation  | Detect breaking type changes |

### **Step 5: Release safely**

```plaintext
Old Dashboard API
       |
       v
Compatibility Wrapper
       |
       v
New Dashboard Implementation
       |
       v
Smaller Components and Hooks
```

Release in stages:

1. Introduce the new internal implementation.
2. Run existing consumer tests.
3. Release a backward-compatible version.
4. Document deprecated APIs.
5. Migrate consumers gradually.
6. Remove deprecated APIs only in a planned breaking release.

For a published component package, use semantic versioning:

- Patch: backward-compatible fixes.
- Minor: backward-compatible functionality.
- Major: breaking public API changes.

### **Important edge cases**

- Consumers may depend on prop defaults.
- Callback timing can be part of the practical contract.
- Ref behavior and forwarded refs can affect consumers.
- CSS selectors and DOM structure may be dependencies.
- Shared components may have accessibility expectations.
- Feature flags can help stage rollout, but should not become permanent compatibility mechanisms.

### **Interview-ready answer**

"I would preserve the dashboard's public contract and refactor only its internal implementation initially. I would add compatibility wrappers if necessary, introduce new props additively, and run contract and consumer integration tests. I would deprecate old APIs gradually and remove them only in a planned major release."

## **4. What happens if five components share a query but one requires more frequent updates than the others?**

**Answer:** All five components can share the same cached data, but their freshness requirements may differ.

The important distinction is between:

- Shared cached data.
- Individual observer configuration.
- Different server data requirements.

### **Example**

A financial dashboard has five components:

| Component          | Update requirement |
| ------------------ | ------------------ |
| Account summary    | Every 60 seconds   |
| Transaction table  | Every 30 seconds   |
| Notification count | Every 5 seconds    |
| User profile       | On demand          |
| Dashboard header   | Every 60 seconds   |

Suppose all five use:

```javascript
useQuery({
  queryKey: ["dashboard"],
  queryFn: getDashboard,
});
```

Now the notification count needs more frequent updates.

