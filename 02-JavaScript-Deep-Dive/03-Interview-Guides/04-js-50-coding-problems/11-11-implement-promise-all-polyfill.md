# Implement Promise.all() polyfill

## **11. Implement Promise.all() polyfill**

**Problem:** Resolve when all promises resolve. Reject when one rejects.

```javascript
function myPromiseAll(iterable) {
  return new Promise((resolve, reject) => {
    let items;

    try {
      items = Array.from(iterable);
    } catch (error) {
      reject(error);
      return;
    }

    const results = [];
    let completed = 0;

    if (items.length === 0) {
      resolve([]);
      return;
    }

    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value;
        completed++;

        if (completed === items.length) {
          resolve(results);
        }
      }, reject);
    });
  });
}

myPromiseAll([Promise.resolve(10), 20, Promise.resolve(30)]).then(console.log);

// [10, 20, 30]
```

**Important concepts:**

- Output order matches input order, not completion order.
- Non-Promise values are accepted.
- Empty input resolves immediately with `[]`.
- A rejection rejects the returned Promise.
- Other operations are not automatically cancelled.

**Complexity:** O(n) time and O(n) result space, excluding the underlying asynchronous operations.

