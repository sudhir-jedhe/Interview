# Option 2: Using map + filter

### Option 2: Using `map` + `filter`

`map` **always returns an array of the exact same length** as the original array. If you try to use `map` alone with an `if` statement, elements that fail the condition return `undefined`:

```javascript
// ❌ Map alone gives undefined for values <= 2:
const wrongMap = arr.map(num => {
  if (num > 2) return num;
});
console.log(wrongMap); // [undefined, undefined, 3, 4, 5]

```

To use `map` correctly to get `[3, 4, 5]`, you must filter out `undefined` or `null` values afterward:

```javascript
// ✅ Correct way using map:
const arr = [1, 2, 3, 4, 5];

const result = arr
  .map(num => (num > 2 ? num : null))
  .filter(num => num !== null);

console.log(result); // [3, 4, 5]

```

---

### Modern Alternative: `flatMap()`

If you want the mapping syntax without having to manually clean up `undefined`/`null` values, use `flatMap()`. Returning an empty array `[]` removes the item completely:

```javascript
const arr = [1, 2, 3, 4, 5];

const result = arr.flatMap(num => (num > 2 ? [num] : []));

console.log(result); // [3, 4, 5]

```

---

### Key Takeaway

* Use **`filter()`** or **`forEach()`** for simple filtering tasks.
* Use **`flatMap()`** if you want to filter and transform values at the same time in a single step.
