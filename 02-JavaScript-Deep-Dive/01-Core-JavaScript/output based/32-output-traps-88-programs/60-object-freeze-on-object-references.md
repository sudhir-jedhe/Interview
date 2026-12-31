# Object.freeze() on Object References (4.20.59 AM.png)

### 1. `Object.freeze()` on Object References (`4.20.59 AM.png`)

```javascript
const box = { x: 10, y: 20 };
Object.freeze(box);

const shape = box;
shape.x = 100;
shape.z = 20;

console.log(shape);

```

* **Explanation:** `Object.freeze(box)` makes the object immutable (properties cannot be modified or added). Because `shape` references the exact same frozen object in memory, mutations fail silently in non-strict mode.
* **Output:** `{ x: 10, y: 20 }`

---

