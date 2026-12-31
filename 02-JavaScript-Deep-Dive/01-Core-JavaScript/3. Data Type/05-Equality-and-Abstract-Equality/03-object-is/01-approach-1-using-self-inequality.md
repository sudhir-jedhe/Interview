# Approach 1: Using self-inequality

### **Approach 1: Using self-inequality**

Correct

```javascript
function is(a, b) {
  if (a !== a) {
    return b !== b;
  }

  if (a === 0 && b === 0) {
    return 1 / a === 1 / b;
  }

  return a === b;
}
```

**Explanation:**

First, detect `NaN`.

```javascript
NaN !== NaN; // true
```

Only `NaN` is unequal to itself.

Then detect positive and negative zero:

```javascript
1 / +0; // Infinity
1 / -0; // -Infinity
```

Comparing their reciprocals distinguishes the two zeros.

For every other value, strict equality is sufficient.

