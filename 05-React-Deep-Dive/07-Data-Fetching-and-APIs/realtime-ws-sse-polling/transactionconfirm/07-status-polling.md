# Status Polling

Many payment gateways are asynchronous.

```tsx
async function pollStatus(id) {
  const interval =
    setInterval(async () => {
      const result =
        await fetchStatus(id);

      if (
        result.status ===
        "SUCCESS"
      ) {
        setStatus("SUCCESS");
        clearInterval(interval);
      }

      if (
        result.status ===
        "FAILED"
      ) {
        setStatus("FAILED");
        clearInterval(interval);
      }
    }, 2000);
}
```

***

