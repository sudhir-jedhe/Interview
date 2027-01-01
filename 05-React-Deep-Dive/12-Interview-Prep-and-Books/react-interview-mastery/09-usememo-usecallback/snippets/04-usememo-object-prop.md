# Snippet: useMemo to Avoid Recreating an Object Passed to a Memoized Child

```js
const Chart = React.memo(function Chart({ config }) {
  console.log("Chart render");
  return <canvas />;
});

function Dashboard({ data }) {
  const config = useMemo(() => ({ type: "line", data }), [data]);
  return <Chart config={config} />;
}
```
