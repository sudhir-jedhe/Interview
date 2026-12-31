# Solution 1: Sequential Execution (Use for...of loop)

#### Solution 1: Sequential Execution (Use `for...of` loop)

If each item must wait for the previous item to finish processing before starting:

```javascript
async function processItemsSequentially(items) {
  console.log('Start');

  for (const item of items) {
    const result = await fetchItemData(item); // ✅ Pauses loop until Promise resolves
    console.log(`Finished ${item}`);
  }

  console.log('Done'); // Runs ONLY after all items are done
}

```

**Why it works:** The standard `for...of` loop executes within the scope of the parent `async` function, so `await` actually pauses the loop iteration.

---

