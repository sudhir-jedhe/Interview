# Snippet: Basic list rendering with a stable key

```js
function Fruits() {
  const fruits = [
    { id: "a1", name: "Apple" },
    { id: "a2", name: "Banana" },
  ];
  return (
    <ul>
      {fruits.map((f) => (
        <li key={f.id}>{f.name}</li>
      ))}
    </ul>
  );
}
```
