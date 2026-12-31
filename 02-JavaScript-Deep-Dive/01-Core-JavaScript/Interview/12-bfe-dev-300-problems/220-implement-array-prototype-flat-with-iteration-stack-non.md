# Implement Array.prototype.flat() with Iteration / Stack (Non-Recursive)

### 220. Implement `Array.prototype.flat()` with Iteration / Stack (Non-Recursive)

Flattens nested array structures up to depth $d$ without recursive call-stack overhead.

```javascript
Array.prototype.myFlatIterative = function (depth = 1) {
  const maxDepth = Number(depth) || 0;
  if (maxDepth <= 0) return this.slice();

  // Stack elements maintain [item, remainingDepth]
  const stack = this.map((item) => [item, maxDepth]);
  const result = [];

  while (stack.length > 0) {
    const [current, currentDepth] = stack.pop();

    if (Array.isArray(current) && currentDepth > 0) {
      // Push in reverse to preserve original sequential ordering
      for (let i = current.length - 1; i >= 0; i--) {
        if (i in current) {
          stack.push([current[i], currentDepth - 1]);
        }
      }
    } else {
      result.push(current);
    }
  }

  return result.reverse();
};

```

