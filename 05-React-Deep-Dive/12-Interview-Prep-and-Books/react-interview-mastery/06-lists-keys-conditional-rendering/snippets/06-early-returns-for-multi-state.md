# Snippet: Multiple early returns for conditional rendering instead of nested ternaries

```js
function Status({ state }) {
  if (state === "loading") return <Spinner />;
  if (state === "error") return <ErrorMessage />;
  if (state === "empty") return <EmptyState />;
  return <DataView />;
}
```
