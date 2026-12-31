# Approach 1: Class Methods Returning this via Promises (Standard Async Chaining)

### Approach 1: Class Methods Returning `this` via Promises (Standard Async Chaining)

The most straightforward way is to make each chained method an `async` function (or return a Promise) that resolves to `this`.

Because `async` functions automatically wrap return values in a Promise, calling `.then()` or `await` between calls allows sequential execution:

```javascript
class AsyncCalculator {
  constructor(initialValue = 0) {
    this.total = initialValue;
  }

  // Helper to simulate asynchronous delay
  async delay(ms = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async add(val) {
    await this.delay();
    this.total += val;
    return this; // Resolves to the instance
  }

  async subtract(val) {
    await this.delay();
    this.total -= val;
    return this;
  }

  async multiply(val) {
    await this.delay();
    this.total *= val;
    return this;
  }

  async value() {
    await this.delay();
    return this.total;
  }
}

```

#### How to consume it

**1. Using Promise `.then()` chaining:**

```javascript
const calc = new AsyncCalculator();

calc.add(10)
  .then((c) => c.subtract(2))
  .then((c) => c.multiply(5))
  .then((c) => c.value())
  .then((result) => console.log(result)); // Output after 2s: 40

```

**2. Using `await` sequentially:**

```javascript
async function run() {
  const calc = new AsyncCalculator();
  
  await calc.add(10);
  await calc.subtract(2);
  await calc.multiply(5);
  const result = await calc.value();

  console.log(result); // Output: 40
}

run();

```

---

