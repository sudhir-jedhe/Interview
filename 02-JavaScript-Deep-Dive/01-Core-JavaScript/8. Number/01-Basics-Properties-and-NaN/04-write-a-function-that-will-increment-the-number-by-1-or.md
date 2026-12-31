# Stateless Function with Default Parameter (Simplest)

Depending on whether you want a **stateless pure function** or a **stateful closure/factory** (connecting directly to the closure and currying patterns we just covered), here are the cleanest TypeScript/JavaScript ways to write it:

---

### 1. Stateless Function with Default Parameter (Simplest)

Use a default parameter (`step = 1`) so calling `increment(n)` adds `1`, while passing a second argument `increment(n, 5)` adds any custom step.

```typescript
const increment = (num: number, step = 1): number => num + step;

console.log(increment(10));    // 11
console.log(increment(10, 5)); // 15
console.log(increment(10, -2)); // 8

```

---

### 2. Curried / Factory Incrementer (Reusable Step Configuration)

If you want to pre-configure the step size once and reuse the resulting unary function across `.map()` pipelines or event handlers:

```typescript
const createIncrementer = (step = 1) => (num: number): number => num + step;

const addOne = createIncrementer();     // step defaults to 1
const addTen = createIncrementer(10);

console.log(addOne(5));                 // 6
console.log([1, 2, 3].map(addTen));     // [11, 12, 13]

```

---

### 3. Stateful Counter Closure (Remembers & Increments Internal State)

If the function should maintain its own running total across calls without you passing the current number back in each time:

```typescript
function createCounter(initialValue = 0, defaultStep = 1) {
  let current = initialValue;

  return (step = defaultStep): number => {
    current += step;
    return current;
  };
}

const next = createCounter(0); // Starts at 0, increments by 1 by default
console.log(next());           // 1
console.log(next());           // 2
console.log(next(5));          // 7

```
