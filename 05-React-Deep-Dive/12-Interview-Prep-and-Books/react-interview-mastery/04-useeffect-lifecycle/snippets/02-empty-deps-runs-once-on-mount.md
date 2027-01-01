# Empty Dependency Array — Runs Once, on Mount Only

```js
function MountLogger() {
  React.useEffect(() => {
    console.log("mounted");
  }, []);
  return <p>Loaded</p>;
}
```
