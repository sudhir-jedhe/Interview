# Best Practices for Combining Virtual DOM and Virtualization

## 1. Use Virtualization for Large Lists

When datasets exceed:

```text
500+
1000+
5000+
```

rows.

Examples:

```text
AG Grid
User Tables
Search Results
Audit Logs
Trees
Dropdowns
```

Internal interview examples describe significant performance improvements when virtualization was applied to large dropdown datasets because only visible rows were rendered.

---

## 2. Keep Row Components Lightweight

Bad:

```jsx
<Row>20 nested components 10 hooks expensive calculations</Row>
```

Good:

```jsx
<Row />
```

with minimal rendering logic.

Virtualization reduces row count, but each visible row should still be efficient.

---

## 3. Use `React.memo`

```jsx
const Row = React.memo(({ item }) => {
  return <div>{item.name}</div>;
});
```

Benefits:

```text
Prevent unnecessary row rerenders
```

React's performance guidance highlights memoisation as an important optimisation technique.

---

## 4. Avoid Inline Objects and Functions

Bad:

```jsx
<Row style={{ color: "red" }} onClick={() => handle(id)} />
```

Creates new references every render.

Prefer:

```jsx
const style = useMemo(...)

const handleClick =
  useCallback(...)
```

---

## 5. Use Stable Keys

Bad:

```jsx
key = { index };
```

Good:

```jsx
key={row.id}
```

Stable keys help React reconcile efficiently.

---

## 6. Virtualize Both Rows and Columns

For data grids:

```text
50,000 rows
200 columns
```

Use:

```text
Row Virtualization
+
Column Virtualization
```

AG Grid follows this approach to avoid rendering the entire grid.

---

## 7. Avoid Frequent Global State Updates

Bad:

```text
Redux Update
↓
All Rows Re-render
```

Prefer:

```text
Local State
Selectors
Memoization
```

to minimise updates reaching virtualized components.

---

## 8. Use Overscan Correctly

Example:

```jsx
overscanCount={5}
```

Benefits:

✅ Smooth scrolling

✅ Avoid blank areas

Too much overscan:

```text
More DOM Nodes
```

Too little:

```text
Visible Loading During Fast Scroll
```

---

## 9. Measure with React Profiler

Validate:

```text
Render Count
Commit Time
Dropped Frames
```

Don't assume performance improvements—measure them.

---

## 10. Combine with React Concurrent Features

Modern React supports:

```jsx
useTransition();
startTransition();
```

for non-urgent rendering work.

React's Fiber architecture supports priority-based scheduling, time slicing, batching, and concurrent rendering features.

---

