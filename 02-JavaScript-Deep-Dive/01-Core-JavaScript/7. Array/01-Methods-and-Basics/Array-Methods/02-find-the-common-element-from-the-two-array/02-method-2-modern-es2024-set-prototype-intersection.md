# Method 2: Modern ES2024 Set.prototype.intersection()

### Method 2: Modern ES2024 `Set.prototype.intersection()`

* Native browser support across modern runtimes (Node 22+, Chrome 122+, Safari 17+).

```javascript
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

const common = [...setA.intersection(setB)];
console.log(common); 
// Output: [3, 4]

```

---

