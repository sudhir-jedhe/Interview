# Solution 2: Parallel Execution (Use map() + Promise.all())

#### Solution 2: Parallel Execution (Use `map()` + `Promise.all()`)

If all items can be processed simultaneously (faster performance):

```javascript
async function processItemsInParallel(items) {
  console.log('Start');

  // 1. Create an array of pending Promises using .map()
  const promises = items.map(async (item) => {
    const result = await fetchItemData(item);
    console.log(`Finished ${item}`);
    return result;
  });

  // 2. Wait for all promises to resolve simultaneously
  const results = await Promise.all(promises);

  console.log('Done'); // Runs after ALL promises complete
}

```

**Why it works:** `.map()` collects the returned Promises into an array, and `Promise.all()` pauses execution until every Promise in that array resolves.

---

