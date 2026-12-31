# Array.prototype.reverse() Mutation (9.01.13 PM.png)

### 4. `Array.prototype.reverse()` Mutation (`9.01.13 PM.png`)

```javascript
const arr = [1, 2, 3, 4];
const reversed = arr.reverse();

console.log('reve', reversed);

```

* **Explanation:** `.reverse()` reverses an array **in place** (mutating the original `arr`) and returns a reference to that same array.
* **Output:** `reve [4, 3, 2, 1]` *(and `arr` is also mutated to `[4, 3, 2, 1]`)*.
* *(Note: To reverse without mutating the original, use ES2023 `arr.toReversed()` or `[...arr].reverse()`)*.

---

