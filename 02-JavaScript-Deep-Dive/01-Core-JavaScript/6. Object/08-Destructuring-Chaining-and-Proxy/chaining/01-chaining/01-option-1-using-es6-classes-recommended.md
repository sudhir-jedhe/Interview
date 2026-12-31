# Option 1: Using ES6 Classes (Recommended)

### Option 1: Using ES6 Classes (Recommended)

In a class setup, every operation returns `new ClassName(...)` with the newly calculated value.

```javascript
class ImmutableCalculator {
  constructor(total = 0) {
    // freeze the instance to prevent external mutation
    this.total = total;
    Object.freeze(this);
  }

  add(val) {
    return new ImmutableCalculator(this.total + val);
  }

  subtract(val) {
    return new ImmutableCalculator(this.total - val);
  }

  multiply(val) {
    return new ImmutableCalculator(this.total * val);
  }

  divide(val) {
    return new ImmutableCalculator(this.total / val);
  }

  value() {
    return this.total;
  }
}

// Usage:
const initial = new ImmutableCalculator(10);

const resultA = initial.add(5).multiply(2);      // (10 + 5) * 2 = 30
const resultB = initial.subtract(4).divide(2);   // (10 - 4) / 2 = 3

console.log(initial.value()); // 10 (Unchanged!)
console.log(resultA.value()); // 30
console.log(resultB.value()); // 3

```

---

