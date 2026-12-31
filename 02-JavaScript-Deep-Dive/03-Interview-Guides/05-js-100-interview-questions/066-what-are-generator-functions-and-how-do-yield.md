# Question 66: What are generator functions, and how do yield and next() work?

### Question 66: What are generator functions, and how do `yield` and `next()` work?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** A generator function (`function*`) returns a pausable generator object; each `.next()` call resumes execution until the next `yield` expression, returning `{ value, done }` without blocking the thread.
- **Detailed Explanation:**
- Invoking `genFn()` does not execute its body; it initializes the generator in a suspended state.
- Passing an argument to `gen.next(val)` injects `val` as the result of the suspended `yield` expression inside the generator.
- Generators enable lazy evaluation, infinite sequences, and custom state machines.

- **Example:**

```javascript
function* idGenerator() {
  let id = 1;
  while (true) {
    const reset = yield id++;
    if (reset) id = 1;
  }
}

const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next(true).value); // 1
```

- **Intermediate Boundary:** Async generators (`async function*`) extend this exact pull-based model with `await` and `for await...of`.

---

