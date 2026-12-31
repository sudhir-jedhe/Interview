# Approach 1: Callable Function with Method Properties (Hybrid Currying + Chaining)

### Approach 1: Callable Function with Method Properties (Hybrid Currying + Chaining)

This pattern allows you to **mix arbitrary calls**: you can invoke it directly via parentheses `calc(2)(3)` or via explicit methods `.add(4).sub(1).mul(2)` in any order.

```javascript
function compute(initialValue = 0) {
  let currentVal = initialValue;

  // The callable function for parenthetical currying: compute(1)(2)(3)
  function inner(...args) {
    if (args.length > 0) {
      currentVal += args.reduce((acc, n) => acc + n, 0);
    }
    return inner;
  }

  // Method chaining attachments
  inner.add = function (...args) {
    currentVal += args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.sub = function (...args) {
    currentVal -= args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.mul = function (...args) {
    currentVal *= args.reduce((acc, n) => acc * n, 1);
    return inner;
  };

  inner.div = function (...args) {
    for (const n of args) {
      currentVal /= n;
    }
    return inner;
  };

  // Explicit value extraction
  inner.value = function () {
    return currentVal;
  };

  // Implicit value conversion (for string/math coercion)
  inner.valueOf = function () {
    return currentVal;
  };

  inner.toString = function () {
    return String(currentVal);
  };

  return inner;
}

// 1. Pure Parenthetical Currying
console.log(compute(10)(5)(2).value()); // 17

// 2. Pure Method Chaining
console.log(compute(10).add(5).sub(3).mul(2).value()); // 24

// 3. Mixed Invocation (Infinite currying interspersed with methods)
console.log(compute(5)(5).mul(2).sub(4)(10).value()); // ( (5 + 5) * 2 - 4 ) + 10 = 26

// 4. Automatic Value Coercion via valueOf
console.log(+compute(2).add(8).mul(4)); // 40
console.log(compute(10)(5) == 15);      // true

```

---

