***why-did-you-render in a React TypeScript project.md***

Setting up `@welldone-software/why-did-you-render` (WDYR) in a TypeScript application requires initializing the library before any React code executes and configuring the JSX runtime appropriately.

---

### Step 1: Install the Dependency

Install WDYR as a development dependency:

```bash
npm install --save-dev @welldone-software/why-did-you-render
# or
pnpm add -D @welldone-software/why-did-you-render

```

---

### Step 2: Create the WDYR Initialization File

Create a dedicated file, typically `src/wdyr.ts`. It must only execute in development mode.

```typescript
// src/wdyr.ts
import React from 'react';

if (process.env.NODE_ENV === 'development') {
  const whyDidYouRender = require('@welldone-software/why-did-you-render');
  whyDidYouRender(React, {
    trackAllPureComponents: false, // Set to true to track all React.memo / PureComponent
    trackHooks: true,              // Tracks hook-induced re-renders (e.g. useState/useMemo)
    logOwnerReasons: true,         // Logs which parent caused the render
    collapseGroups: true,          // Collapses console log groups for cleaner output
  });
}

```

---

### Step 3: Import WDYR at the Absolute Top of Your Entry Point

WDYR **must** be imported before `React`, `react-dom`, or any application components are loaded.

```typescript
// src/main.tsx or src/index.tsx
import './wdyr'; // 👈 Must be the very first import!

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```

---

### Step 4: Configure the Build Tool (Vite / Next.js / Webpack)

If your project uses modern JSX transforms (`react/jsx-runtime`), WDYR needs access to the classic JSX creation calls in development to inspect element props accurately.

#### For Vite (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@welldone-software/why-did-you-render',
    }),
  ],
});

```

#### For Next.js / Custom Babel (`.babelrc` or `babel.config.js`)

```json
{
  "presets": [
    [
      "next/babel",
      {
        "preset-react": {
          "importSource": "@welldone-software/why-did-you-render"
        }
      }
    ]
  ]
}

```

---

### Step 5: Track Specific Components

To monitor a component, assign the static property `whyDidYouRender = true` to it.

```tsx
// src/components/UserProfile.tsx
import React, { memo } from 'react';

interface UserProps {
  user: { name: string; email: string };
  onUpdate: () => void;
}

export const UserProfile: React.FC<UserProps> = memo(({ user, onUpdate }) => {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={onUpdate}>Update</button>
    </div>
  );
});

// Enable tracking for this specific component
UserProfile.whyDidYouRender = true;

```

---

### Step 6: Interpreting the Console Output

When an unnecessary render occurs (such as passing a newly created object or inline function reference with identical contents), WDYR prints a grouped diagnostic message directly in the browser console:

```text
[WhyDidYouRender] UserProfile re-rendered because of props changes:
  props.onUpdate: [Function] !== [Function]
  (Different references with identical source code)
  
  props.user: { name: "Alice", email: "alice@example.com" } !== { name: "Alice", email: "alice@example.com" }
  (Different objects with deep equality)

```

**Common fixes signaled by WDYR output:**

* **Function Reference Inequality:** Wrap the offending handler in `useCallback`.
* **Object/Array Reference Inequality:** Wrap calculations in `useMemo` or move static objects outside the component body.
* **Redundant State Setting:** Check if `setState` is called with identical primitive values.

****************

This document explains how to configure **Why Did You Render (WDYR)** in a React + TypeScript application to identify unnecessary component re-renders.

The overall approach is good. However, there are some important TypeScript and production configuration details worth correcting.

## **1. What does Why Did You Render do?**

Imagine a parent component renders because its search input changes.

A child component receives the same logical data but gets new object and function references.

```typescript
function Parent() {
  const user = { name: 'Alice' };

  const handleUpdate = () => {
    console.log('Updated');
  };

  return <UserProfile user={user} onUpdate={handleUpdate} />;
}
```

Although the values look identical, React sees different references on every parent render.

```javascript
{} === {} // false

(() => {}) === (() => {}) // false
```

If `UserProfile` is memoized using `React.memo`, these new references can still cause it to render again.

WDYR helps identify these situations.

## **2. Important corrections to your implementation**

### **A. Vite environment check**

For a Vite application, prefer:

```typescript
// src/wdyr.ts

import React from 'react';

if (import.meta.env.DEV) {
  const whyDidYouRender =
    require('@welldone-software/why-did-you-render');

  whyDidYouRender(React, {
    trackAllPureComponents: false,
    trackHooks: true,
    logOwnerReasons: true,
    collapseGroups: true,
  });
}
```

If TypeScript does not recognize `import.meta.env.DEV`, ensure the Vite client types are included.

### **B. TypeScript error when assigning whyDidYouRender**

This line from your example can produce a TypeScript error:

```typescript
UserProfile.whyDidYouRender = true;
```

The React component type does not automatically declare that property.

One solution is:

```typescript
type WdyrComponent = typeof UserProfile & {
  whyDidYouRender?: boolean;
};

(UserProfile as WdyrComponent).whyDidYouRender = true;
```

Use this after creating the memoized component.

### **C. Don't use useMemo and useCallback blindly**

WDYR identifies reference changes, but not every reference change is a performance problem.

For example:

```typescript
const user = useMemo(
  () => ({ name: 'Alice' }),
  []
);

const handleUpdate = useCallback(() => {
  console.log('Updated');
}, []);
```

These are useful when stable references prevent expensive child renders or unnecessary effect executions.

They are not automatically beneficial everywhere. Memoization also has costs.

### **D. StrictMode can produce additional renders**

```typescript
<React.StrictMode>
  <App />
</React.StrictMode>
```

React StrictMode intentionally performs additional development checks.

Don't assume every extra development render is a performance bug. Verify the actual render causes and behavior in production builds.

## **3. Practical React example**

**Before optimization**

```typescript
import React, { memo, useState } from 'react';

const UserProfile = memo(({ user, onUpdate }: any) => {
  console.log('UserProfile rendered');

  return (
    <div>
      <h3>{user.name}</h3>
      <button onClick={onUpdate}>Update</button>
    </div>
  );
});

export default function App() {
  const [count, setCount] = useState(0);

  const user = { name: 'Alice' };

  const handleUpdate = () => {
    console.log('Updated');
  };

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <UserProfile
        user={user}
        onUpdate={handleUpdate}
      />
    </>
  );
}
```

Every counter update creates a new `user` object and `handleUpdate` function.

**After optimization**

```typescript
import React, {
  memo,
  useState,
  useMemo,
  useCallback,
} from 'react';

const UserProfile = memo(({ user, onUpdate }: any) => {
  console.log('UserProfile rendered');

  return (
    <div>
      <h3>{user.name}</h3>
      <button onClick={onUpdate}>Update</button>
    </div>
  );
});

export default function App() {
  const [count, setCount] = useState(0);

  const user = useMemo(
    () => ({ name: 'Alice' }),
    []
  );

  const handleUpdate = useCallback(() => {
    console.log('Updated');
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <UserProfile
        user={user}
        onUpdate={handleUpdate}
      />
    </>
  );
}
```

Now the child can skip rendering when its props remain unchanged.

## **4. Senior React interview questions**

| Question                                            | Expected knowledge                        |
| --------------------------------------------------- | ----------------------------------------- |
| What is WDYR?                                       | Render diagnostics                        |
| What is the difference between React.memo and WDYR? | Optimization vs debugging                 |
| Why does a new object cause re-rendering?           | Referential equality                      |
| How does useCallback help?                          | Function reference stability              |
| How does useMemo help?                              | Computed value/reference stability        |
| Can WDYR fix performance problems automatically?    | No                                        |
| Does React.memo prevent every re-render?            | No                                        |
| How do you investigate a slow React application?    | React Profiler, browser performance tools |
| Should WDYR run in production?                      | Generally no                              |
| Can excessive memoization reduce performance?       | Yes                                       |

## **5. Advanced interview challenge**

Senior React — Performance debugging

Imagine a banking dashboard with this component structure:

```plaintext
Dashboard
 ├── Header
 ├── AccountSummary
 ├── TransactionList
 │    ├── TransactionRow
 │    ├── TransactionRow
 │    └── TransactionRow
 └── NotificationPanel
```

There are 10,000 transactions.

**Scenario:**

1. The user types one character in the dashboard search box.
2. Dashboard re-renders.
3. AccountSummary re-renders even though account data hasn't changed.
4. All 10,000 TransactionRow components re-render.
5. NotificationPanel also re-renders.
6. The dashboard becomes slow.

**Your challenge:**

Design a performance optimization strategy using:

* Why Did You Render
* React.memo
* useMemo
* useCallback
* State colocation
* List virtualization
* React Profiler

Explain which optimization you would apply first and why.

# **Senior React solution: Banking dashboard performance optimization**

The first thing I would do is **profile the application and identify why components are rendering unnecessarily**, rather than immediately adding `React.memo`, `useMemo`, and `useCallback` everywhere.

With 10,000 transactions, I would address two separate problems:

1. Unnecessary React renders.
2. Rendering too many DOM elements.

These require different solutions.

## **1. Understand the rendering problem**

Current architecture:

```plaintext
Dashboard
 ├── Header
 ├── AccountSummary
 ├── TransactionList (10,000 records)
 │    ├── TransactionRow
 │    ├── TransactionRow
 │    └── ...
 └── NotificationPanel
```

The search input state is inside Dashboard.

Every keystroke updates Dashboard state, causing its children to render again.

Even if account information and notifications have not changed, React still evaluates those child components unless rendering is prevented or state updates are isolated.

## **2. Step 1 — React Profiler**

[Discover practical tips for enhancing React app performance on TV platforms using memoization, CSS techniques and React DevTools.](https://images.openai.com/static-rsc-4/bRO6fP40rXqlVp0yxTrK5rxmEZSgboAczuy7RjgQf7iNMiDghz_tCszISiL9b9xcUiZTAUQpCWKp0VwtFJ_OQDbf93UvvK5olrj6rneL-uYNRn92PrOdH2gaLnbUGv7OAVkagzyhLxNjI_HpMceH8DEQvQMgwo4Qt0AAyQcD_hs?purpose=inline)

[theodo.com](https://www.theodo.com/en-fr/blog/fine-tuning-react-performance-a-subtle-insider-tip-from-a-tv-app?utm_source=chatgpt.com)

First, use React Developer Tools Profiler.

Measure:

* Which components render?
* How frequently do they render?
* How long does each commit take?
* Which components have expensive render work?
* Are renders caused by props, state, or context?

Example observations:

| Component         | Current behavior | Problem          |
| ----------------- | ---------------- | ---------------- |
| Dashboard         | Every keystroke  | Expected         |
| Header            | Every keystroke  | Unnecessary      |
| AccountSummary    | Every keystroke  | Unnecessary      |
| TransactionList   | Every keystroke  | Expensive        |
| TransactionRow    | 10,000 renders   | Major bottleneck |
| NotificationPanel | Every keystroke  | Unnecessary      |

**Why profile first?** It gives us a baseline and prevents optimizing components that aren't actually expensive.

## **3. Step 2 — State colocation**

The search input state does not need to live in the entire Dashboard.

Move it into TransactionList.

Before:

```typescript
function Dashboard() {
  const [search, setSearch] = useState('');

  return (
    <>
      <Header />
      <AccountSummary />
      <TransactionList
        search={search}
        setSearch={setSearch}
      />
      <NotificationPanel />
    </>
  );
}
```

After:

```typescript
function Dashboard() {
  return (
    <>
      <Header />
      <AccountSummary />
      <TransactionList />
      <NotificationPanel />
    </>
  );
}

function TransactionList() {
  const [search, setSearch] = useState('');

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Transaction filtering */}
    </>
  );
}
```

Now typing in the search box updates TransactionList rather than Dashboard.

First architectural optimization

This is often more effective than adding memoization everywhere.

## **4. Step 3 — React.memo**

For components receiving stable props, use `React.memo`.

```typescript
import React, { memo } from 'react';

interface AccountSummaryProps {
  balance: number;
  accountNumber: string;
}

const AccountSummary = memo(
  function AccountSummary({
    balance,
    accountNumber
  }: AccountSummaryProps) {
    console.log('AccountSummary rendered');

    return (
      <div>
        <h2>Account Summary</h2>
        <p>{accountNumber}</p>
        <p>{balance}</p>
      </div>
    );
  }
);
```

Similarly:

```typescript
const NotificationPanel = memo(
  function NotificationPanel() {
    return <div>Notifications</div>;
  }
);
```

Important: `React.memo` only helps when the component's props remain shallowly equal. It does not prevent its own state or consumed context from triggering renders.

## **5. Step 4 — useMemo for filtering and sorting**

Filtering 10,000 transactions on every unrelated render wastes computation.

```typescript
const filteredTransactions = useMemo(() => {
  return transactions.filter(transaction =>
    transaction.description
      .toLowerCase()
      .includes(search.toLowerCase())
  );
}, [transactions, search]);
```

Sorting can also be included:

```typescript
const sortedTransactions = useMemo(() => {
  return [...filteredTransactions].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );
}, [filteredTransactions]);
```

This avoids repeating the calculation when dependencies have not changed.

Note: If filtering 10,000 records itself is still expensive, consider debouncing the search, indexing, or moving filtering to the backend.

## **6. Step 5 — useCallback for stable handlers**

Consider:

```typescript
<TransactionRow
  transaction={transaction}
  onSelect={() => handleSelect(transaction.id)}
/>
```

Every parent render creates a new callback.

Instead:

```typescript
const handleSelect = useCallback((id: string) => {
  console.log('Selected transaction:', id);
}, []);
```

Then pass the stable callback:

```typescript
<TransactionRow
  transaction={transaction}
  onSelect={handleSelect}
/>
```

The row can be memoized:

```typescript
interface Transaction {
  id: string;
  description: string;
  amount: number;
}

interface TransactionRowProps {
  transaction: Transaction;
  onSelect: (id: string) => void;
}

const TransactionRow = memo(
  function TransactionRow({
    transaction,
    onSelect
  }: TransactionRowProps) {
    return (
      <div onClick={() => onSelect(transaction.id)}>
        {transaction.description}
        {transaction.amount}
      </div>
    );
  }
);
```

Notice that the inline function inside the row does not automatically cause the row itself to re-render. It is created when that row renders. The important thing is that the props passed from the parent remain stable.

## **7. Step 6 — List virtualization**

Critical for 10,000 transactions

Even after memoization, rendering 10,000 DOM elements creates unnecessary DOM, layout, and memory work.

Use virtualization with a library such as `react-window`.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

Example using `react-window`'s `FixedSizeList` API:

```typescript
import { FixedSizeList } from 'react-window';

const TransactionRow = memo(
  ({ index, style, data }: any) => {
    const transaction = data[index];

    return (
      <div style={style}>
        {transaction.description}
        {' — '}
        {transaction.amount}
      </div>
    );
  }
);

function TransactionList({ transactions }: any) {
  return (
    <FixedSizeList
      height={500}
      width="100%"
      itemCount={transactions.length}
      itemSize={60}
      itemData={transactions}
    >
      {TransactionRow}
    </FixedSizeList>
  );
}
```

Only the visible rows and a small overscan buffer are mounted, rather than all 10,000 rows.

The exact API depends on the installed `react-window` version.

## **8. Final optimized architecture**

```plaintext
Dashboard
 ├── Header                  (Memoized)
 ├── AccountSummary          (Memoized)
 ├── TransactionList
 │    ├── Search Input       (Local state)
 │    ├── useMemo            (Filter / Sort)
 │    └── VirtualizedList
 │         ├── TransactionRow
 │         ├── TransactionRow
 │         └── Visible rows only
 └── NotificationPanel       (Memoized)
```

## **9. Expected improvements**

| Optimization     | Benefit                                  |
| ---------------- | ---------------------------------------- |
| React Profiler   | Identifies actual bottlenecks            |
| State colocation | Prevents unrelated parent renders        |
| React.memo       | Skips rendering when props are unchanged |
| useMemo          | Avoids unnecessary filtering/sorting     |
| useCallback      | Stabilizes function references           |
| Virtualization   | Reduces mounted DOM elements             |

These techniques address different bottlenecks; virtualization is particularly important when the list contains thousands of records.

## **10. Senior interview answer**

A strong interview response would be:

"I would first use React Profiler to identify unnecessary renders and establish a performance baseline. Then I would colocate search state inside TransactionList so that typing doesn't cause the entire Dashboard to render.

I would use React.memo for expensive components whose props remain stable, useMemo for transaction filtering and sorting, and useCallback where stable callback references are required.

Since the application contains 10,000 transactions, I would introduce list virtualization so only visible rows are mounted.

Finally, I would profile again and compare commit duration, render counts, and responsiveness to verify the improvements."

## **11. Next advanced challenge**

Senior+ — Real-time banking dashboard

Now imagine the dashboard receives 500 transaction updates per second through WebSockets.

Requirements:

1. 10,000 transactions are already displayed.
2. New transactions arrive continuously.
3. Users can search and sort.
4. Only changed transaction rows should update.
5. An update must not overwrite a newer transaction.
6. Users can select multiple transactions.
7. The dashboard must remain responsive.

**Question:** How would you design the React state architecture to handle 500 WebSocket updates per second without re-rendering all 10,000 transactions?

Consider normalized state, selective subscriptions, batching, version checks, and virtualization.

# **Senior React architecture: 500 WebSocket updates per second**

I would use a **normalized transaction store with selective row subscriptions, batched WebSocket processing, version checks, and list virtualization**.

The most important design decision is to avoid storing the entire transaction array as one frequently updated React state value.

If one transaction changes, React should notify only the affected transaction row and the components whose derived data actually changed.

## **1. Proposed architecture**

**WebSocket connection**

500 events/second

**WebSocket event processor**

Validate · Deduplicate · Version check · Batch

**Normalized transaction store**

Entity map + ordered IDs + selection state

**Selective subscriptions**

Changed rows only

**Virtualized list**

Visible rows only

I would separate the architecture into five responsibilities:

1. WebSocket event ingestion.
2. Transaction normalization and version management.
3. Selective React subscriptions.
4. Search, sorting, and selection.
5. Virtualized rendering.

## **2. Step 1 — Normalize transaction data**

Avoid this structure:

```typescript
const [transactions, setTransactions] =
  useState<Transaction[]>([]);
```

Every update creates a new array, potentially causing expensive list processing and rendering.

Instead, maintain entities by ID:

```typescript
interface Transaction {
  id: string;
  amount: number;
  status: string;
  description: string;
  version: number;
}

interface TransactionState {
  entities: Record<string, Transaction>;
  ids: string[];
  selectedIds: Set<string>;
}
```

Example:

```typescript
const state = {
  entities: {
    T101: {
      id: 'T101',
      amount: 5000,
      status: 'Pending',
      description: 'Payment',
      version: 10,
    },
    T102: {
      id: 'T102',
      amount: 8000,
      status: 'Completed',
      description: 'Transfer',
      version: 15,
    },
  },
  ids: ['T101', 'T102'],
  selectedIds: new Set<string>(),
};
```

Now each transaction can be updated independently.

## **3. Step 2 — Selective subscriptions**

For this workload, I would use Zustand or Redux Toolkit with entity-level selectors.

Here is an example using Zustand:

```typescript
import { create } from 'zustand';

interface Transaction {
  id: string;
  amount: number;
  status: string;
  description: string;
  version: number;
}

interface TransactionStore {
  entities: Record<string, Transaction>;

  upsertTransaction: (incoming: Transaction) => void;
}

const useTransactionStore = create<TransactionStore>((set) => ({
  entities: {},

  upsertTransaction: (incoming) =>
    set((state) => {
      const current = state.entities[incoming.id];

      if (current && incoming.version <= current.version) {
        return state;
      }

      return {
        entities: {
          ...state.entities,
          [incoming.id]: incoming,
        },
      };
    }),
}));
```

Each row subscribes only to its own transaction:

```typescript
const TransactionRow = React.memo(
  ({ id }: { id: string }) => {
    const transaction = useTransactionStore(
      state => state.entities[id]
    );

    if (!transaction) return null;

    return (
      <div>
        <span>{transaction.description}</span>
        <span>{transaction.amount}</span>
        <span>{transaction.status}</span>
      </div>
    );
  }
);
```

The important detail is the selector:

```typescript
state => state.entities[id]
```

When T101 changes, T102's selected object reference remains unchanged. Its row does not need to render again.

**Senior-level distinction:** Normalization alone does not guarantee selective rendering. The subscription mechanism and stable entity references are what make it effective.

## **4. Step 3 — Batch WebSocket updates**

500 events per second means approximately 8 events every 16 milliseconds.

Updating React state separately for every message can create unnecessary work.

I would collect incoming events and flush them in batches.

```typescript
const eventQueue: Transaction[] = [];
let scheduled = false;

function receiveTransaction(event: Transaction) {
  eventQueue.push(event);

  if (scheduled) return;

  scheduled = true;

  requestAnimationFrame(() => {
    const batch = eventQueue.splice(0);

    useTransactionStore.getState()
      .applyBatch(batch);

    scheduled = false;
  });
}
```

Add `applyBatch` to the store:

```typescript
applyBatch: (batch) =>
  set(state => {
    let changed = false;

    const entities = { ...state.entities };

    for (const incoming of batch) {
      const current = entities[incoming.id];

      if (current && incoming.version <= current.version) {
        continue;
      }

      entities[incoming.id] = incoming;
      changed = true;
    }

    return changed ? { entities } : state;
  }),
```

This example illustrates batching and version checks. In production, I would also:

* Deduplicate events using event IDs.
* Limit batch size and processing time.
* Handle events arriving while a batch is being processed.
* Monitor queue length and processing latency.
* Use a worker if event parsing or transformation becomes CPU-intensive.

`requestAnimationFrame` is useful for visual updates, but it pauses or slows in background tabs. It must not be the only mechanism for durable event processing.

## **5. Step 4 — Protect against stale WebSocket updates**

Consider this sequence:

| Event         | Transaction | Version |
| ------------- | ----------- | ------- |
| First event   | T101        | 10      |
| Second event  | T101        | 12      |
| Delayed event | T101        | 11      |

If version 12 is already stored, version 11 must be rejected.

```typescript
function shouldAcceptUpdate(
  current: Transaction | undefined,
  incoming: Transaction
): boolean {
  if (!current) return true;

  return incoming.version > current.version;
}
```

However, there is another important distributed-systems issue.

Suppose version 10 is followed by version 12. Where is version 11?

If events represent every state change, the client may have missed an event. I would:

1. Detect the version gap.
2. Mark that transaction as requiring reconciliation.
3. Fetch its latest authoritative state or request event replay.
4. Accept the reconciled snapshot only if it is newer than the stored version.

For multiple transactions, I would also use a stream-level sequence number to detect missing events across the entire stream.

**Important:** Version checks prevent stale overwrites, but they do not independently guarantee that no updates were missed.

## **6. Step 5 — Separate search, sorting and selection**

These are different concerns and should not unnecessarily update transaction entities.

**Transaction state**

* Transaction records
* Transaction versions
* Transaction ordering

**Search and sorting state**

* Search query
* Sort field
* Sort direction
* Selected filters

**Selection state**

* Selected transaction IDs
* Select all visible
* Clear selection

Search should be local to the transaction list:

```typescript
const [search, setSearch] = useState('');
const [sortBy, setSortBy] = useState('date');
```

Derive visible IDs:

```typescript
const visibleIds = useMemo(() => {
  return transactionIds
    .filter(id => {
      const transaction = entities[id];

      return transaction.description
        .toLowerCase()
        .includes(search.toLowerCase());
    })
    .sort((a, b) => {
      return entities[b].version - entities[a].version;
    });
}, [transactionIds, entities, search]);
```

This is illustrative; sorting by version is only an example. A real dashboard would sort by the requested transaction field.

For high-frequency updates, I would avoid rebuilding and sorting the entire 10,000-item list for every incoming event.

Instead:

* Recalculate ordering only when a field relevant to the active sort changes.
* Maintain indexes where appropriate.
* Debounce search input if necessary.
* Use server-side filtering for large datasets.
* Keep selection in a separate store or subscribe to individual selection flags.

For example:

```typescript
const isSelected = useSelectionStore(
  state => state.selectedIds.has(id)
);
```

This lets an individual row subscribe to its own selection state.

## **7. Step 6 — Virtualize the transaction list**

Even with selective subscriptions, displaying 10,000 DOM elements is expensive.

Use virtualization.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

Example:

```typescript
import { FixedSizeList } from 'react-window';

function TransactionList({
  visibleIds
}: {
  visibleIds: string[];
}) {
  return (
    <FixedSizeList
      height={600}
      width="100%"
      itemCount={visibleIds.length}
      itemSize={55}
      itemData={visibleIds}
    >
      {({ index, style, data }) => (
        <div style={style}>
          <TransactionRow id={data[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}
```

Only visible rows and a small overscan buffer are mounted.

For variable-height transaction rows, use a variable-size virtualization strategy instead.

## **8. Production architecture**

Here is how I would organize the application:

```plaintext
Banking Dashboard
│
├── WebSocket Service
│    ├── Event validation
│    ├── Deduplication
│    ├── Version checking
│    └── Batch processing
│
├── Transaction Store
│    ├── Entity map
│    ├── Transaction IDs
│    └── Version metadata
│
├── Selection Store
│    └── Selected transaction IDs
│
├── Transaction List
│    ├── Search
│    ├── Sorting
│    ├── Filtering
│    └── Virtualized List
│         └── TransactionRow
│
└── Account Summary
     └── Selective aggregate subscription
```

### **Performance responsibilities**

| Technique                      | Responsibility                |
| ------------------------------ | ----------------------------- |
| Normalized state               | Update entities independently |
| Zustand / Redux selectors      | Selective subscriptions       |
| React.memo                     | Avoid unnecessary row renders |
| requestAnimationFrame batching | Group visual updates          |
| Version checks                 | Reject stale data             |
| Search indexing                | Reduce filtering cost         |
| Virtualization                 | Reduce mounted DOM            |
| React Profiler                 | Measure actual improvements   |

## **9. Important banking-specific considerations**

There are three additional issues I would discuss in a senior interview.

**1. Transaction correctness**

A frontend version check is not a financial integrity guarantee. The backend must enforce transaction ordering, authorization, and immutable ledger rules.

**2. Backpressure**

If events arrive faster than the browser can process them, the queue can grow indefinitely. Introduce bounded queues, monitoring, replay, and snapshot reconciliation. Never silently drop financial events.

**3. Account summary consistency**

If the dashboard shows both transaction rows and account balances, don't independently calculate an authoritative balance from potentially incomplete WebSocket events. Use a backend-provided authoritative balance and version.

## **10. Interview-ready answer**

"I would normalize transaction data using transaction IDs and an entity map. I would use Zustand or Redux Toolkit with selector-based subscriptions so only rows whose transaction references change are notified.

I would batch incoming WebSocket events, validate event IDs and transaction versions, and reject stale updates. I would separate selection state from transaction state and keep search state close to the transaction list.

For 10,000 records, I would use virtualization to mount only visible rows. I would also optimize sorting and filtering so every WebSocket event doesn't trigger a complete list recalculation.

Finally, I would use React Profiler and production metrics to verify that rendering, event processing, and UI responsiveness remain within acceptable limits."

## **11. Next challenge: distributed event processing**

Expert — Banking distributed systems

Now suppose the WebSocket connection disconnects for 30 seconds.

During that period:

* 15,000 transaction events are generated.
* The client reconnects.
* Some events are duplicated.
* Some events arrive out of order.
* The user has locally selected 50 transactions.
* The backend has already processed newer transaction versions.

**How would you recover the client without losing updates, displaying stale transactions, or clearing the user's selection?**

Think about event replay, sequence numbers, snapshots, idempotency, reconciliation, and selection preservation.

# **Expert solution: Recovering 15,000 WebSocket events without losing consistency**

I would design this as a **snapshot + event replay + reconciliation** system.

The key principle is:

**The backend is the source of truth. WebSocket messages are a delivery mechanism, not the database of record.**

I would not simply reconnect and apply every message received. First, I would establish a consistent recovery point, then replay events in order, reject duplicates and stale updates, and preserve the user's selection independently.

## **1. Proposed recovery architecture**

**WebSocket disconnect detected**

Preserve current UI and selection

**Reconnect and request recovery**

Send last committed stream sequence

**Backend recovery API**

Return snapshot or missing event range

**Reconciliation engine**

Deduplicate · Order · Version-check · Apply

**Normalized transaction store**

Preserve selected IDs · Resume live updates

## **2. Step 1 — Maintain a stream sequence number**

Every backend event should have a monotonically increasing sequence number within its defined stream.

Example:

```typescript
interface TransactionEvent {
  eventId: string;
  streamSequence: number;
  transactionId: string;
  transactionVersion: number;
  type: 'CREATED' | 'UPDATED' | 'DELETED';
  payload: Transaction;
}
```

Example event sequence:

| Event       | Stream sequence | Transaction version |
| ----------- | --------------- | ------------------- |
| T101 update | 1001            | 10                  |
| T102 update | 1002            | 15                  |
| T101 update | 1003            | 11                  |
| T103 update | 1004            | 3                   |

These two versions solve different problems:

* `streamSequence` detects missing, duplicated, or out-of-order events in the stream.
* `transactionVersion` prevents an older transaction state from overwriting a newer one.

A production system must define the sequence scope clearly: for example, a customer account stream, a tenant stream, or a partition. A global sequence across independent distributed producers is not something to assume.

## **3. Step 2 — Reconnect using the last committed sequence**

Suppose the client last successfully applied sequence `1000`.

The client reconnects with:

```json
{
  "lastAppliedSequence": 1000,
  "streamId": "account-123"
}
```

The backend determines whether it still has the missing events.

There are two recovery paths:

**Path A: Replay is available**

Preferred

* Replay events `1001` through the current recovery watermark.
* Deliver them in sequence order.
* Resume live delivery after replay.

**Path B: Replay is unavailable**

Full reconciliation

* Return a consistent transaction snapshot.
* Include the snapshot's stream watermark.
* Resume with events strictly after that watermark.

The snapshot must be consistent with its watermark. Otherwise, an update could be missing from both the snapshot and replay.

### **Avoiding the reconnect race**

A subtle production problem occurs when new events arrive while the client is downloading its snapshot.

I would use this protocol:

1. Client reconnects and subscribes to the stream.
2. Server establishes a recovery watermark `H`.
3. Server provides a snapshot consistent through `H`.
4. Server replays events after `H` while buffering newer live events.
5. Client installs the snapshot and applies events after `H` in order.
6. Server switches the client to normal live delivery.

Alternatively, if replay history is available from the client's last cursor, replay directly from that cursor and then transition to live delivery without a gap.

The server must make the replay-to-live handoff gap-free. Merely opening a WebSocket and separately requesting a snapshot is not sufficient.

## **4. Step 3 — Deduplicate and process events in order**

Suppose the client receives:

```plaintext
1001
1002
1002  // duplicate
1004  // 1003 missing
1003  // delayed event
```

I would maintain:

* `lastAppliedSequence`
* A bounded buffer for out-of-order events
* A bounded set of recently processed event IDs

Example:

```typescript
let lastAppliedSequence = 1000;

const pendingEvents = new Map<number, TransactionEvent>();
const processedEventIds = new Set<string>();

function receiveEvent(event: TransactionEvent) {
  if (processedEventIds.has(event.eventId)) {
    return;
  }

  if (event.streamSequence <= lastAppliedSequence) {
    return;
  }

  pendingEvents.set(event.streamSequence, event);

  while (pendingEvents.has(lastAppliedSequence + 1)) {
    const next = pendingEvents.get(lastAppliedSequence + 1)!;

    applyTransactionEvent(next);

    pendingEvents.delete(next.streamSequence);
    processedEventIds.add(next.eventId);

    lastAppliedSequence = next.streamSequence;
  }

  if (pendingEvents.size > 0) {
    requestMissingEvents(lastAppliedSequence + 1);
  }
}
```

This is illustrative pseudocode. A production implementation needs bounded buffering, replay timeouts, and a resynchronization path if a missing event cannot be recovered.

**Important:** Do not advance the stream cursor to 1004 while 1003 is missing. Doing so would permanently skip the missing event.

For high-volume streams, use a bounded deduplication window or durable event cursor rather than keeping an unlimited `Set` in memory.

## **5. Step 4 — Apply transaction version checks**

Stream ordering alone is not enough.

For example, an event could arrive from a different partition or a snapshot could already contain a newer version.

Therefore, each transaction needs its own version check:

```typescript
function applyTransactionEvent(
  event: TransactionEvent
) {
  const current = store.getTransaction(
    event.transactionId
  );

  if (
    current &&
    event.transactionVersion <= current.version
  ) {
    return;
  }

  store.applyTransaction(event);
}
```

For deletion, I would also maintain a versioned tombstone so an old delayed update cannot recreate a deleted transaction.

There are two separate correctness checks:

| Check               | Protects against                                  |
| ------------------- | ------------------------------------------------- |
| Stream sequence     | Missing, duplicate and out-of-order stream events |
| Transaction version | Stale updates to an individual transaction        |

If the stream contains patches rather than complete transaction snapshots, patches must be applied in their required order. You cannot simply keep the highest-version patch and discard earlier patches unless the backend guarantees that the later event contains all required state.

## **6. Step 5 — Preserve the user's 50 selected transactions**

This is an important state architecture decision.

**Selection must not be stored inside transaction objects.**

Keep it separately:

```typescript
interface DashboardState {
  entities: Record<string, Transaction>;
  transactionIds: string[];
  selectedIds: Set<string>;
}
```

When installing a new server snapshot:

```typescript
function installSnapshot(snapshot: Transaction[]) {
  transactionStore.setState(state => ({
    ...state,
    entities: Object.fromEntries(
      snapshot.map(tx => [tx.id, tx])
    ),
    transactionIds: snapshot.map(tx => tx.id),

    // Keep selection independent of server data.
    selectedIds: state.selectedIds,
  }));
}
```

This preserves the user's selection while transaction data is refreshed.

There are two important edge cases:

* **Selected transaction still exists:** retain its selection and show its latest data.
* **Selected transaction was deleted or access was revoked:** mark it unavailable or remove it from the actionable selection after authoritative reconciliation. Do not silently act on stale data.

I would also distinguish selected IDs from visible IDs. Searching or filtering should not automatically clear selections outside the current view.

For example:

```plaintext
Selected IDs:
T101, T105, T109, ... (50 IDs)

Current search results:
T101, T109, T200, ...
```

The selection remains 50 items even though only some are currently visible.

Before a bulk action, the backend must revalidate that all selected transactions still exist and that the user is authorized to perform the requested operation.

## **7. Step 6 — Batch reconciliation without freezing React**

15,000 events should not cause 15,000 independent UI updates.

I would:

1. Receive and validate events.
2. Buffer them by sequence.
3. Apply contiguous events in bounded batches.
4. Update normalized entities.
5. Notify only affected row subscriptions.
6. Update aggregate components only when their relevant data changes.

For example:

```typescript
function applyBatch(
  events: TransactionEvent[]
) {
  transactionStore.setState(state => {
    const entities = { ...state.entities };

    for (const event of events) {
      const current = entities[event.transactionId];

      if (
        current &&
        event.transactionVersion <= current.version
      ) {
        continue;
      }

      entities[event.transactionId] = event.payload;
    }

    return { entities };
  });
}
```

This is a simplified illustration; production code must also handle deletions, stream cursor advancement, and atomic reconciliation.

For large recovery batches, I would use bounded chunks rather than one enormous synchronous loop. If processing becomes CPU-intensive, parsing or transformation can move to a Web Worker.

One important distinction: **batching UI updates must not mean dropping business events.** For complete-state updates, intermediate visual states can sometimes be coalesced. For financial ledger events, every event must remain accounted for by the backend and recovery mechanism.

## **8. Step 7 — Persist recovery progress safely**

I would persist the last committed stream cursor in IndexedDB if recovery must survive browser refreshes or crashes.

The cursor should advance only after the corresponding events have been successfully applied to the recoverable client state.

For stronger crash consistency, store the updated entities and cursor in the same IndexedDB transaction:

```plaintext
IndexedDB transaction:
  1. Apply recovered transaction changes.
  2. Update lastAppliedSequence.
  3. Commit both together.
```

Otherwise, a crash could leave the cursor ahead of the stored data, causing events to be skipped after reload.

The server should also support:

* Event retention and replay limits.
* Snapshot fallback when a cursor is too old.
* Paginated replay for large event ranges.
* Stream authorization on reconnect.
* Metrics for replay lag, missing sequences, and recovery duration.

## **9. Complete recovery example**

**Initial client state**

Last applied sequence

**1000**

Selected transactions

**50**

**Connection lost**

15,000 events generated while disconnected.

**Recovery**

* Reconnect from sequence 1000.
* Server confirms replay availability.
* Replay sequences 1001–16000.
* Deduplicate repeated event IDs.
* Buffer out-of-order events.
* Reject stale transaction versions.
* Apply events in bounded batches.

  **Recovered state**

Last applied sequence

16000

Selected transactions

**50 preserved**

Live updates

Resumed

## **10. Interview-ready answer**

"I would implement snapshot-based recovery with event replay. Every WebSocket event would carry a unique event ID, a stream sequence number, and a transaction version.

On reconnect, the client sends its last committed sequence number. The backend either replays missing events or provides a consistent snapshot with a recovery watermark.

The client deduplicates events, buffers out-of-order messages, and applies events in sequence. Transaction-level version checks prevent stale updates from overwriting newer records.

I would keep selected transaction IDs in a separate state store so refreshing transaction data doesn't clear user selection. Finally, I would batch updates, use normalized entities and selective subscriptions, and virtualize the transaction list to keep the dashboard responsive.

The backend remains authoritative, and any unrecoverable sequence gap triggers snapshot reconciliation rather than silently skipping events."

## **11. Senior-level edge cases to prepare**

| Interviewer asks                       | Strong response                                                       |
| -------------------------------------- | --------------------------------------------------------------------- |
| Replay history has expired?            | Fetch consistent snapshot and resume after its watermark.             |
| Same event arrives 10 times?           | Deduplicate by event ID and sequence.                                 |
| Version 12 arrives before 11?          | Buffer or reconcile; don't skip required patches.                     |
| User selected a deleted transaction?   | Preserve selection state until reconciliation, then mark unavailable. |
| Browser crashes during recovery?       | Persist entity changes and cursor atomically.                         |
| 15,000 events overload the browser?    | Bounded batches, backpressure, worker processing, metrics.            |
| User loses permission during recovery? | Reauthorize and remove inaccessible data from the client state.       |

## **Next challenge: snapshot consistency under concurrent writes**

Expert — distributed systems

Imagine the backend starts generating a snapshot at stream sequence `16000`.

While the snapshot is being generated:

* Transaction T101 changes from version 10 to version 11.
* Transaction T102 is created.
* Transaction T103 is deleted.
* New events continue arriving.
* The snapshot takes 8 seconds to finish.

**How would you guarantee that the snapshot and event replay together produce a correct final state, with no missing or duplicated transactions?**

The key concepts to consider are consistent snapshot watermarks, database snapshot isolation, event-log offsets, and atomic replay-to-live handoff.
