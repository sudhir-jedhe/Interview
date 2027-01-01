# Effect With No Dependency Array — Runs After Every Render

```js
function RenderLogger() {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    console.log("rendered");
  });
  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```
