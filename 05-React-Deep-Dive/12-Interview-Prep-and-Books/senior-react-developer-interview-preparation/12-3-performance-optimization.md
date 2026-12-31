# **3. Performance Optimization**

## **9. How would you optimize a component rendering 10,000+ records?**

Rendering 10,000 DOM elements can create expensive layout, paint and reconciliation work.

I would use a combination of:

1. Virtualization.
2. Server-side pagination.
3. Efficient filtering and sorting.
4. Stable keys.
5. Memoized row components when profiling justifies it.
6. Avoiding unnecessary parent renders.
7. Moving expensive calculations outside the render path where appropriate.

### **Example: Virtualized list**

Install:

```bash
npm install @tanstack/react-virtual
```

Implementation:

```javascript
import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

function TransactionList({ transactions }) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: transactions.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 500,
        overflow: "auto",
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((item) => {
          const transaction = transactions[item.index];

          return (
            <div
              key={transaction.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: item.size,
                transform: `translateY(${item.start}px)`,
              }}
            >
              {transaction.description}
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

Instead of mounting 10,000 rows, the browser renders only the visible rows and a small overscan buffer.

**Senior-level consideration:** Virtualization improves DOM rendering, but it doesn't eliminate the cost of fetching, sorting or filtering 10,000 records. For very large datasets, combine it with server-side pagination and filtering.

## **10. How does **`React.memo`** work, and when should you avoid it?**

`React.memo` is a higher-order component that memoizes a component's rendered output based on its props.

By default, React compares each prop using `Object.is`.

If the props are unchanged, React can skip rendering that component because of its parent's render.

### **Example**

```javascript
const UserCard = React.memo(function UserCard({ user }) {
  console.log("UserCard rendered");

  return <h3>{user.name}</h3>;
});
```

Parent:

```javascript
function Dashboard() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({ name: "John" }), []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>

      <UserCard user={user} />
    </>
  );
}
```

Because the `user` reference remains stable, the child can skip rendering when only `count` changes.

### **When should you avoid React.memo?**

- Component is already inexpensive.
- Props change on nearly every render.
- Memoization comparison costs more than rendering.
- It makes the code harder to understand.
- Performance profiling shows no meaningful improvement.

Important: `React.memo` does not prevent renders caused by the component's own state or consumed Context changing.

## **11. What are code splitting and lazy loading?**

**Code splitting:** Dividing the JavaScript application into separate bundles.

**Lazy loading:** Loading a component or module only when required.

Example:

```javascript
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
```

Benefits:

- Reduces initial JavaScript download.
- Avoids loading unused features.
- Improves initial loading for large applications.
- Supports route-level loading.

Potential downside: lazy-loaded chunks can introduce loading delays when users first open a feature. Use loading fallbacks and preload strategically for likely next actions.

## **12. Which tools and techniques help identify unnecessary re-renders?**

| Tool                      | Purpose                                  |
| ------------------------- | ---------------------------------------- |
| React DevTools Profiler   | Identify render frequency and duration   |
| React DevTools Components | Inspect props, state and Context         |
| Browser Performance panel | Analyze JavaScript, layout and paint     |
| React `<Profiler>`        | Collect programmatic render measurements |
| Why Did You Render        | Development-time render diagnostics      |
| Chrome Lighthouse         | Audit loading and performance            |
| Web Vitals                | Measure real-user experience             |

Example with React Profiler:

```javascript
import { Profiler } from "react";

function onRender(id, phase, actualDuration, baseDuration) {
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
  });
}

function App() {
  return (
    <Profiler id="Dashboard" onRender={onRender}>
      <Dashboard />
    </Profiler>
  );
}
```

- `actualDuration`: time spent rendering the committed update.
- `baseDuration`: estimated time to render the subtree without memoization optimizations.

Use profiling builds or appropriate development tools when measuring. Development StrictMode can intentionally invoke render-related logic more than once to help detect problems, so don't treat every development render count as production behavior.

