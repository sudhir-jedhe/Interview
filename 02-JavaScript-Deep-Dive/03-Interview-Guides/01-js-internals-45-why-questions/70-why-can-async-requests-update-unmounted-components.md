# Why can async requests update unmounted components?

## **25. Why can async requests update unmounted components?**

An asynchronous request can finish after the component that started it has unmounted or changed its inputs.

The request itself is independent of the component lifecycle.

Use cleanup:

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch(url, {
        signal: controller.signal,
      });

      const data = await response.json();
      setData(data);
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadData();

  return () => controller.abort();
}, [url]);
```

This also prevents an old request from updating the component after the URL changes.

