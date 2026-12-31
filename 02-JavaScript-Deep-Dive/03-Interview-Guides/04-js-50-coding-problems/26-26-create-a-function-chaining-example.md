# Create a function chaining example

## **26. Create a function chaining example**

**Problem:** Execute multiple operations through chained method calls.

```javascript
class Calculator {
  constructor(value = 0) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this;
  }

  subtract(num) {
    this.value -= num;
    return this;
  }

  multiply(num) {
    this.value *= num;
    return this;
  }

  getResult() {
    return this.value;
  }
}

const result = new Calculator(10).add(5).multiply(2).subtract(10).getResult();

console.log(result); // 20
```

**Key concept:** Each operation returns `this`, allowing another method to be called on the same instance.

Real-world use:

- Query builders.
- DOM APIs.
- jQuery-style APIs.
- Configuration APIs.

