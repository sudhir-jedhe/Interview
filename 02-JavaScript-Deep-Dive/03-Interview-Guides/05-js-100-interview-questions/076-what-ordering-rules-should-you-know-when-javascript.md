# Question 76: What ordering rules should you know when JavaScript enumerates an object's ow

### Question 76: What ordering rules should you know when JavaScript enumerates an object's own property keys?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** Ordinary objects order own keys into three groups: **1.** ascending numeric array-index strings (`0`, `1`, `2`, `10`), **2.** remaining string keys in insertion order, and **3.** Symbol keys in insertion order.
- **Detailed Explanation:**
- Canonical array indices ($0 \le i < 2^{32} - 1$) are always sorted numerically first regardless of insertion order.
- Negative numbers (`"-1"`), floats (`"1.5"`), and leading-zero strings (`"01"`) are treated as regular strings and follow insertion order.
- `Object.keys()` returns enumerable own strings; `Reflect.ownKeys()` returns all own strings (enumerable + non-enumerable) followed by own Symbols.

- **Example:**

```javascript
const obj = { b: 1, 10: 2, 2: 3, a: 4, [Symbol("s")]: 5 };
console.log(Reflect.ownKeys(obj));
// ["2", "10", "b", "a", Symbol(s)]
```

- **Practical Guidance:** Never rely on plain objects when numeric string keys need insertion-order preservation—use a `Map` or `Array` instead.

---

