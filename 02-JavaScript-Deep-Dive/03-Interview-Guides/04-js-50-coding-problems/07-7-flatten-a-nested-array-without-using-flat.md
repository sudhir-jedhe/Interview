# Flatten a nested array without using .flat()

## **7. Flatten a nested array without using **`.flat()`

**Problem:**

```javascript
const input = [1, [2, [3, 4], 5], 6];
```

Expected:

```javascript
[1, 2, 3, 4, 5, 6];
```

**Recursive solution:**

```javascript
function flattenArray(array) {
  const result = [];

  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flattenArray(input));
```

**Iterative solution:**

```javascript
function flattenIterative(array) {
  const result = [];
  const stack = [...array].reverse();

  while (stack.length) {
    const item = stack.pop();

    if (Array.isArray(item)) {
      stack.push(...item.reverse());
    } else {
      result.push(item);
    }
  }

  return result;
}
```

**Optimization:**

- Iterative implementation avoids recursion stack overflow.
- For extremely large arrays, avoid spreading huge arrays into function calls.
- Decide how to handle sparse arrays and circular references.

**Complexity:** O(n) time and O(n) space for n total elements.

