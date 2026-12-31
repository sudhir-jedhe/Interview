# Why can async functions create race conditions?

## **33. Why can async functions create race conditions?**

Because asynchronous operations may complete in a different order from the order in which they started.

Example:

```javascript
async function search(query) {
  const response = await fetch(`/api/search?q=${query}`);

  return response.json();
}
```

Imagine:

```plaintext
Request 1: React
Request 2: Redux

Request 2 finishes first.
Request 1 finishes later.
```

The old React response might overwrite the newer Redux result.

Fix with `AbortController`:

```javascript
let controller;

async function search(query) {
  controller?.abort();

  controller = new AbortController();

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
    signal: controller.signal,
  });

  return response.json();
}
```

In production, also protect state updates with request identity or query keys.

