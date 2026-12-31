# **4. Fibonacci: Memoization interview problem**

This is one of the most important practical memoization questions.

## **Without memoization**

```javascript
function fib(n) {
  if (n <= 1) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
}

console.log(fib(10)); // 55
```

The problem is repeated calculation.

For example:

```plaintext
fib(5)
 |
 |-- fib(4)
 |    |-- fib(3)
 |    |-- fib(2)
 |
 |-- fib(3)
      |-- fib(2)
      |-- fib(1)
```

`fib(3)` and `fib(2)` are calculated multiple times.

**Time complexity:** \\(O(2^n)\\) as a common upper-bound description.

**Space complexity:** \\(O(n)\\) due to the maximum recursive call stack.

## **With memoization**

```javascript
function memoFib() {
  const cache = new Map();

  function fib(n) {
    if (n <= 1) {
      return n;
    }

    if (cache.has(n)) {
      return cache.get(n);
    }

    const result = fib(n - 1) + fib(n - 2);

    cache.set(n, result);

    return result;
  }

  return fib;
}

const fib = memoFib();

console.log(fib(40)); // 102334155
```

Now each Fibonacci value is calculated only once.

| Metric            | Without memoization | With memoization |
| ----------------- | ------------------- | ---------------- |
| Time complexity   | Exponential         | O(n)             |
| Extra cache space | None                | O(n)             |
| Call stack        | O(n)                | O(n)             |

Note that the memoized implementation still has recursive calls. For very large `n`, recursion depth and JavaScript's maximum safe integer limit become relevant.

### **Alternative: Iterative Fibonacci**

```javascript
function fib(n) {
  if (n < 0) {
    throw new RangeError("n must be non-negative");
  }

  let previous = 0;
  let current = 1;

  for (let i = 0; i < n; i++) {
    [previous, current] = [
      current,
      previous + current
    ];
  }

  return previous;
}

console.log(fib(40)); // 102334155
```

This approach has \\(O(n)\\) time and \\(O(1)\\) extra space. It avoids recursion and does not need a persistent cache.

**Senior-level point:** Memoization is not always the best optimization. Sometimes an algorithmic improvement, such as replacing recursion with iteration or dynamic programming, is better.

