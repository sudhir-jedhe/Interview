## **20. Why are sparse arrays problematic?**

Sparse arrays contain empty slots rather than actual values.

```javascript
const arr = [];

arr[3] = "React";

console.log(arr.length); // 4
console.log(arr); // [empty × 3, 'React']
```

Problems:

- Some array methods skip empty slots.
- Iteration behavior can be surprising.
- Memory and performance characteristics differ.
- Developers may confuse empty slots with `undefined`.

```javascript
const arr = new Array(3);

console.log(arr.map((x) => x)); // Empty array slots remain
```

Prefer explicit initialization when appropriate:

```javascript
const arr = Array.from({ length: 3 }, () => undefined);
```

# **4. Objects, References and Immutability**

