# Create a sum() (Function Overloading / Currying)

### 23. Create a `sum()` (Function Overloading / Currying)

```javascript
function sum(num) {
  const inner = function (nextNum) {
    return nextNum !== undefined ? sum(num + nextNum) : num;
  };

  // Coercion support: sum(1)(2) == 3
  inner.valueOf = () => num;
  inner[Symbol.toPrimitive] = () => num;

  return inner;
}

```

---

