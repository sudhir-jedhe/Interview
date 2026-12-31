# How to Make a Plain Object Iterable

In JavaScript, an **iterable object** is any object that implements the **iterable protocol**—meaning it defines a `[Symbol.iterator]()` method that returns an **iterator** (an object with a `next()` method returning `{ value, done }`).

Built-in iterables include `Array`, `String`, `Map`, `Set`, `TypedArray`, `arguments`, and DOM `NodeList`. Plain objects (`{ a: 1, b: 2 }`) are **not** iterable by default, so trying to use `for...of` or spread (`[...obj]`) on them throws a `TypeError`.

---

### How to Make a Plain Object Iterable

#### 1. Using `[Symbol.iterator]` manually

```js
const range = {
  from: 1,
  to: 3,

  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;

    return {
      next() {
        if (current <= last) {
          return { value: current++, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  },
};

for (const num of range) {
  console.log(num); // 1, 2, 3
}

console.log([...range]); // [1, 2, 3]
```

#### 2. Using a generator function (`*[Symbol.iterator]()`)

Generators implement the iterator protocol automatically, which makes custom iterables much cleaner:

```js
const user = {
  name: "Sudhir",
  role: "Senior Frontend Developer",
  location: "Pune",

  *[Symbol.iterator]() {
    for (const [key, value] of Object.entries(this)) {
      yield [key, value];
    }
  },
};

for (const [key, value] of user) {
  console.log(`${key}: ${value}`);
}
// name: Sudhir
// role: Senior Frontend Developer
// location: Pune
```

---

### What Works With Any Iterable Object

Once an object implements `[Symbol.iterator]()`, it works seamlessly with:

- `for...of` loops
- Spread syntax: `[...iterable]`
- Array destructuring: `const [first, second] = iterable`
- `Array.from(iterable)`
- `new Set(iterable)` / `new Map(iterable)`
- `Promise.all(iterable)` / `Promise.race(iterable)`
- `yield* iterable` inside another generator

---

### Quick Distinction (Common Interview Question)

- **Iterable:** Implements `[Symbol.iterator]()` (can be looped with `for...of`).
- **Array-like:** Has a `length` property and indexed keys (e.g., `{ 0: 'a', 1: 'b', length: 2 }`), which is **not** necessarily iterable unless it also defines `[Symbol.iterator]()`.
- **Async iterable:** Implements `[Symbol.asyncIterator]()` and is consumed with `for await...of` (or `Array.fromAsync()`).
