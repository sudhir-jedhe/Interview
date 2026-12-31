# Why do arrays perform differently from objects?

#### 19. Why do arrays perform differently from objects?

Arrays in JavaScript are specialized objects designed for ordered list manipulations. Engine implementations (V8) optimize arrays stored as contiguous memory locations (**Fast Elements / Packed Elements**) for $O(1)$ index lookup access.

Key-value Objects use hash maps or dictionary lookups, which incur higher property lookup and shape transition overhead.

```javascript
const packedArray = [10, 20, 30, 40]; // Engine stores as contiguous packed array
console.log(packedArray[2]); // Fast O(1) indexed offset access

const hashObject = { key1: 10, key2: 20 }; // Dictionary lookup

```

---

