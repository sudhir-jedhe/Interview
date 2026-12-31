# Question 65: What is the difference between an iterable and an iterator in JavaScript?

### Question 65: What is the difference between an iterable and an iterator in JavaScript?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** An **iterable** is an object implementing `[Symbol.iterator]()` to return an iterator, while an **iterator** is an object with a `.next()` method returning `{ value, done }` step objects.
- **Detailed Explanation:**
- Built-in iterables include `Array`, `String`, `Map`, `Set`, `TypedArray`, and `arguments`. Plain objects `{}` are not iterable by default.
- Any syntax expecting an iterable (`for...of`, `[...spread]`, `Array.from()`, `Promise.all()`) invokes `[Symbol.iterator]()` and pulls values lazily via `.next()`.

- **Example:**

```javascript
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};
console.log([...range]); // [1, 2, 3]
```

- **Connection:** Generator functions automatically return objects that implement both the iterable and iterator protocols.

---

