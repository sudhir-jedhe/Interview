# Option 1: Using await inside an async function

#### Option 1: Using `await` inside an `async` function

```js
async function fetchData() { return 1; }
(async () => {
  const result = await fetchData();
  console.log(result);  // Logs: 1
})();
```

