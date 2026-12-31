# 3 Ways to Convert a Set to an Array (10.52.41 PM.png)

### 8. 3 Ways to Convert a `Set` to an `Array` (`10.52.41 PM.png`)

```javascript
const mySet = new Set([1, 2, 3]);

// Way 1: Spread Syntax
const way1 = [...mySet];

// Way 2: Array.from()
const way2 = Array.from(mySet);

// Way 3: Array.prototype.concat
const way3 = Array.prototype.concat.apply([], mySet); 
// (or: const way3 = []; mySet.forEach(v => way3.push(v)))

```

---

