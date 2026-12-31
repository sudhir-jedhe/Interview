# Implement Promise.race() polyfill

## **12. Implement Promise.race() polyfill**

**Problem:** Settle when the first input Promise settles, whether fulfilled or rejected.

```javascript
function myPromiseRace(iterable) {
  return new Promise((resolve, reject) => {
    let items;

    try {
      items = Array.from(iterable);
    } catch (error) {
      reject(error);
      return;
    }

    for (const item of items) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

myPromiseRace([
  new Promise((resolve) => setTimeout(() => resolve("First"), 100)),

  new Promise((resolve) => setTimeout(() => resolve("Second"), 500)),
]).then(console.log);

// First
```

**Important:** If the iterable is empty, the returned Promise remains pending forever.

