***Functional Programming.md***

### 31. Memoize a function taking a single argument

Memoization is a technique that stores the result of expensive function calls and returns the cached result when the same inputs occur again.

```javascript
function memoize(fn) {
  const cache = new Map();
  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    } else {
      const result = fn(arg);
      cache.set(arg, result);
      return result;
    }
  };
}
```

- `memoize`: Caches the result of a function call for a single argument.

---

### 32. Write a pipe function that chains N functions

A `pipe` function takes multiple functions as arguments and returns a new function where the result of one function is passed as input to the next.

```javascript
function pipe(...functions) {
  return function (initialValue) {
    return functions.reduce((value, fn) => fn(value), initialValue);
  };
}
```

- `pipe`: Chains a sequence of functions, passing the result of each to the next.

Example usage:

```javascript
const addOne = (x) => x + 1;
const double = (x) => x * 2;
const pipeResult = pipe(addOne, double);
console.log(pipeResult(3)); // Output: 8 ((3 + 1) * 2)
```

---

### 33. Write a curried function supporting placeholders

Currying transforms a function that takes multiple arguments into a sequence of functions that each take one argument. You can also support placeholders to allow partial application.

```javascript
function curry(fn) {
  const placeholder = Symbol("placeholder");

  function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return function (...nextArgs) {
      const allArgs = args.map((arg) =>
        arg === placeholder ? nextArgs.shift() : arg,
      );
      return curried(...allArgs, ...nextArgs);
    };
  }

  curried.placeholder = placeholder;
  return curried;
}
```

- `curry`: Curries a function and supports placeholders (represented by `Symbol('placeholder')`).

Example usage:

```javascript
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);

console.log(curriedAdd(1)(2)(3)); // Output: 6
console.log(curriedAdd(1, curry.placeholder, 3)(2)); // Output: 6 (supports placeholders)
```

---

### 34. Create a polyfill for `Object.assign`

`Object.assign` copies all enumerable properties from one or more source objects to a target object.

```javascript
if (!Object.assign) {
  Object.assign = function (target, ...sources) {
    if (target == null) {
      throw new TypeError("Cannot convert undefined or null to object");
    }

    target = Object(target); // Ensure the target is an object

    sources.forEach((source) => {
      if (source != null) {
        // Skip null or undefined
        Object.keys(source).forEach((key) => {
          target[key] = source[key];
        });
      }
    });

    return target;
  };
}
```

- `Object.assign`: Copies properties from one or more source objects to a target object.

---

### 35. Write a polyfill for Lodash's `memoize` function

Lodash's `memoize` function caches results based on arguments. Here’s how you can implement it:

```javascript
function memoize(fn, resolver) {
  const cache = new Map();
  return function (...args) {
    const key = resolver ? resolver(...args) : args[0];
    if (cache.has(key)) {
      return cache.get(key);
    } else {
      const result = fn(...args);
      cache.set(key, result);
      return result;
    }
  };
}
```

- `memoize`: Caches results using the function's arguments. Optionally, a custom resolver can be provided to generate a unique key.

---

### 36. Calculate factorial using recursion

A factorial is the product of all positive integers less than or equal to a given number. Here’s a recursive implementation:

```javascript
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
```

- `factorial`: Computes the factorial of `n` using recursion.

Example usage:

```javascript
console.log(factorial(5)); // Output: 120 (5 * 4 * 3 * 2 * 1)
```

---

### 37. Generate Fibonacci numbers up to N

The Fibonacci sequence starts with 0, 1, and each subsequent number is the sum of the two preceding ones. Here’s an implementation to generate Fibonacci numbers up to `N`.

```javascript
function fibonacci(n) {
  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result.slice(0, n);
}
```

- `fibonacci`: Generates an array of Fibonacci numbers up to `N`.

Example usage:

```javascript
console.log(fibonacci(5)); // Output: [0, 1, 1, 2, 3]
```

---

### 38. Implement a custom `_chunk` function like Lodash

The `_chunk` function splits an array into smaller arrays of a specified size.

```javascript
function chunk(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}
```

- `chunk`: Splits an array into subarrays of size `size`.

Example usage:

```javascript
console.log(chunk([1, 2, 3, 4, 5], 2)); // Output: [[1, 2], [3, 4], [5]]
```

---

### 39. Implement `compose`, combining functions from right to left

`compose` combines functions from right to left, meaning the rightmost function is called first.

```javascript
function compose(...fns) {
  return function (value) {
    return fns.reverse().reduce((acc, fn) => fn(acc), value);
  };
}
```

- `compose`: Composes a series of functions, executing from right to left.

Example usage:

```javascript
const addOne = (x) => x + 1;
const double = (x) => x * 2;
const composed = compose(double, addOne);
console.log(composed(3)); // Output: 8 ((3 + 1) * 2)
```

---

### 40. Implement lazy evaluation for a chain of functions

Lazy evaluation means deferring computation until the result is needed. Here's a way to implement it with a function chain:

```javascript
function lazy(fn) {
  let value;
  let isEvaluated = false;

  const evaluate = () => {
    if (!isEvaluated) {
      value = fn();
      isEvaluated = true;
    }
    return value;
  };

  return {
    run: evaluate,
    map: (mapper) => lazy(() => mapper(evaluate())),
  };
}
```

- `lazy`: Allows you to chain functions lazily.

Example usage:

```javascript
const lazyValue = lazy(() => 5)
  .map((x) => x * 2)
  .map((x) => x + 1);
console.log(lazyValue.run()); // Output: 11
```

---

### 41. Flatten an array of arrays using `reduce`

You can flatten a nested array using `reduce` by iterating through each subarray and concatenating them.

```javascript
function flatten(array) {
  return array.reduce(
    (acc, item) => acc.concat(Array.isArray(item) ? flatten(item) : item),
    [],
  );
}
```

- `flatten`: Flattens a nested array using recursion and `reduce`.

Example usage:

```javascript
console.log(flatten([1, [2, [3, 4]], 5])); // Output: [1, 2, 3, 4, 5]
```

---

These implementations cover a variety of important functional programming concepts in JavaScript, from currying and memoization to higher-order functions like `pipe`, `compose`, and lazy evaluation.

************************

Your **Functional Programming** notes are good and cover several important senior JavaScript interview problems. However, a few implementations need corrections, particularly **currying with placeholders,&#x20;**`Object.assign`**, memoization, and&#x20;**`compose`.

Below is a review of each implementation, including important edge cases.

# **31. Memoize a function taking a single argument**

Correct

Your implementation is correct for a function with one argument.

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }

    const result = fn(arg);
    cache.set(arg, result);

    return result;
  };
}
```

**Example:**

```javascript
function square(n) {
  console.log("Calculating...");
  return n * n;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5)); // Calculating... 25
console.log(memoizedSquare(5)); // 25 (cached)
console.log(memoizedSquare(6)); // Calculating... 36
```

**Important interview points:**

- `Map` supports different key types, including objects.
- `cache.has()` is better than checking `cache.get()` because a function may return `undefined`.
- This implementation caches by argument identity for objects.
- It assumes the function is deterministic and has no relevant side effects.

**Complexity:** Average O(1) cache lookup and insertion, excluding the original function's execution.

# **32. Pipe function**

Correct

Your implementation is correct.

```javascript
function pipe(...functions) {
  return function (initialValue) {
    return functions.reduce(
      (value, fn) => fn(value),
      initialValue
    );
  };
}
```

A `pipe` function executes functions from **left to right**.

```javascript
const addOne = x => x + 1;
const double = x => x * 2;
const subtractThree = x => x - 3;

const calculate = pipe(addOne, double, subtractThree);

console.log(calculate(5));
// (5 + 1) * 2 - 3
// 9
```

Execution:

1. `5` → `addOne(5)` → `6`
2. `6` → `double(6)` → `12`
3. `12` → `subtractThree(12)` → `9`

**Edge case:** With no functions, `pipe()` returns an identity function.

```javascript
console.log(pipe()(10)); // 10
```

# **33. Curried function supporting placeholders**

Needs correction

Your implementation works for the simple example, but it does not correctly handle all placeholder combinations.

For example, when multiple placeholders are supplied, the implementation can consume arguments incorrectly. It also invokes the original function based on argument count rather than checking whether all required positions have been filled.

Here is a more reliable implementation:

```javascript
function curry(fn) {
  const PLACEHOLDER = Symbol("placeholder");

  function curried(...args) {
    return function collect(...nextArgs) {
      const merged = [...args];

      let nextIndex = 0;

      for (let i = 0; i < merged.length; i++) {
        if (merged[i] === PLACEHOLDER && nextIndex < nextArgs.length) {
          merged[i] = nextArgs[nextIndex++];
        }
      }

      merged.push(...nextArgs.slice(nextIndex));

      const complete = merged.length >= fn.length &&
        merged.slice(0, fn.length).every(
          value => value !== PLACEHOLDER
        );

      if (complete) {
        return fn(...merged);
      }

      return curried(...merged);
    };
  }

  curried.placeholder = PLACEHOLDER;
  return curried;
}
```

**Example:**

```javascript
const add = (a, b, c) => a + b + c;

const curriedAdd = curry(add);
const _ = curriedAdd.placeholder;

console.log(curriedAdd(1)(2)(3)); // 6

console.log(curriedAdd(1, 2)(3)); // 6

console.log(curriedAdd(1, _, 3)(2)); // 6

console.log(curriedAdd(_, 2)(1, 3)); // 6
```

**Interview concept:**

- Currying transforms a multi-argument function into a sequence of function calls.
- A placeholder represents an argument position that will be supplied later.
- Partial application fixes some arguments without necessarily creating a one-argument-at-a-time sequence.

**Important limitation:** This implementation uses `fn.length` to determine the required arity. Default parameters and rest parameters can make `fn.length` unsuitable for that purpose.

# **34. Polyfill for Object.assign**

Needs correction

Your implementation handles common cases, but `Object.keys()` only copies enumerable own string-keyed properties. Native `Object.assign()` also copies enumerable own symbol-keyed properties.

A closer implementation:

```javascript
if (!Object.assign) {
  Object.assign = function (target, ...sources) {
    if (target === null || target === undefined) {
      throw new TypeError("Cannot convert null or undefined to object");
    }

    const output = Object(target);

    for (const source of sources) {
      if (source === null || source === undefined) {
        continue;
      }

      const sourceObject = Object(source);

      for (const key of Reflect.ownKeys(sourceObject)) {
        const descriptor = Object.getOwnPropertyDescriptor(
          sourceObject,
          key
        );

        if (descriptor && descriptor.enumerable) {
          output[key] = sourceObject[key];
        }
      }
    }

    return output;
  };
}
```

**Example:**

```javascript
const symbolKey = Symbol("id");

const source = {
  name: "Alex",
  age: 30,
  [symbolKey]: 101
};

const result = Object.assign({}, source);

console.log(result.name);       // Alex
console.log(result[symbolKey]); // 101
```

**Important interview points:**

- Copies enumerable own properties.
- Copies both string and symbol keys.
- Performs a shallow copy.
- Does not preserve property descriptors.
- Mutates and returns the target object.
- Later source properties overwrite earlier ones.
- Getters on source objects can execute during copying.

Note: A fully spec-compliant polyfill has additional edge cases, including property assignment failures and abrupt completion. This is a useful interview implementation, not a complete specification reproduction.

# **35. Lodash-style memoize**

Needs correction

Your implementation works for basic cases, but it does not cache based on all arguments by default.

For example:

```javascript
function add(a, b) {
  return a + b;
}
```

Calling your memoized function with `(2, 3)` and `(2, 5)` produces the same cache key (`2`).

A better implementation:

```javascript
function memoize(fn, resolver) {
  const cache = new Map();

  function memoized(...args) {
    const key = resolver
      ? resolver.apply(this, args)
      : args[0];

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  }

  memoized.cache = cache;

  return memoized;
}
```

**Example using a resolver:**

```javascript
function add(a, b) {
  console.log("Calculating...");
  return a + b;
}

const memoizedAdd = memoize(
  add,
  (a, b) => `${a}-${b}`
);

console.log(memoizedAdd(2, 3)); // Calculating... 5
console.log(memoizedAdd(2, 3)); // 5 (cached)
console.log(memoizedAdd(2, 5)); // Calculating... 7
```

**Important:** The resolver must generate unique keys for the argument combinations that should be treated as different calls. String concatenation can cause collisions in some cases, so it is not a universally safe key strategy.

Lodash's memoize also exposes its cache and uses the first argument as the default key.

# **36. Factorial using recursion**

Needs validation

Your recursive logic is correct for positive integers, but it does not validate invalid input.

```javascript
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Input must be a non-negative integer");
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
console.log(factorial(0)); // 1
```

Mathematically:

\\[ 5! = 5 \times 4 \times 3 \times 2 \times 1 = 120 \\]

**Complexity:**

- Time: O(n)
- Stack space: O(n)

JavaScript does not generally guarantee tail-call optimization, so large inputs can cause a stack overflow.

# **37. Generate Fibonacci numbers up to N**

Clarify the requirement

Your implementation generates the first `N` Fibonacci numbers, not Fibonacci numbers up to a maximum numeric value `N`.

For example:

```javascript
fibonacci(5);
// [0, 1, 1, 2, 3]
```

If the requirement is to generate the first `N` numbers, your implementation is fine for positive `N`, but it should handle zero and negative values cleanly.

```javascript
function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("N must be a non-negative integer");
  }

  const result = [];

  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);

    [a, b] = [b, a + b];
  }

  return result;
}

console.log(fibonacci(5)); // [0, 1, 1, 2, 3]
console.log(fibonacci(0)); // []
```

**Complexity:**

- Time: O(n)
- Space: O(n), because the result array stores N numbers.

If the question means "generate all Fibonacci numbers less than or equal to a given maximum value", the stopping condition should instead depend on the Fibonacci value.

# **38. Implement chunk like Lodash**

Needs validation

Your implementation works for positive integer sizes, but it can enter an infinite loop when `size` is zero.

A safer implementation:

```javascript
function chunk(array, size = 1) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("Size must be a positive integer");
  }

  const result = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}
```

**Example:**

```javascript
console.log(chunk([1, 2, 3, 4, 5], 2));
// [[1, 2], [3, 4], [5]]

console.log(chunk([1, 2, 3], 1));
// [[1], [2], [3]]

console.log(chunk([], 2));
// []
```

**Complexity:**

- Time: O(n)
- Space: O(n), including the resulting subarrays.

# **39. Compose functions**

Small improvement needed

Your implementation works, but `fns.reverse()` mutates the original array of functions.

A better implementation:

```javascript
function compose(...fns) {
  return function (initialValue) {
    return fns.reduceRight(
      (value, fn) => fn(value),
      initialValue
    );
  };
}
```

**Example:**

```javascript
const addOne = x => x + 1;
const double = x => x * 2;
const subtractThree = x => x - 3;

const calculate = compose(
  subtractThree,
  double,
  addOne
);

console.log(calculate(5));
// 5 -> addOne -> 6
// 6 -> double -> 12
// 12 -> subtractThree -> 9
```

**Difference between pipe and compose:**

**Pipe: Left to right**

Input

f1

f2

Output

**Compose: Right to left**

Input

f2

f1

Output

| Feature               | Pipe                    | Compose                |
| --------------------- | ----------------------- | ---------------------- |
| Execution order       | Left to right           | Right to left          |
| Implementation        | `reduce()`              | `reduceRight()`        |
| First function called | First supplied          | Last supplied          |
| Common use            | Readable data pipelines | Functional composition |

Both examples handle unary functions and synchronous values. Supporting multiple initial arguments or asynchronous functions requires additional design.

# **40. Lazy evaluation**

Correct for this use case

Your implementation correctly defers execution until `.run()` is called and caches the result.

```javascript
function lazy(fn) {
  let value;
  let isEvaluated = false;

  const evaluate = () => {
    if (!isEvaluated) {
      value = fn();
      isEvaluated = true;
    }

    return value;
  };

  return {
    run: evaluate,

    map: mapper =>
      lazy(() => mapper(evaluate()))
  };
}
```

**Example:**

```javascript
const lazyValue = lazy(() => {
  console.log("Executing calculation");
  return 5;
})
  .map(x => x * 2)
  .map(x => x + 1);

console.log("Before run");

console.log(lazyValue.run()); // 11
console.log(lazyValue.run()); // 11
```

Output:

```plaintext
Before run
Executing calculation
11
11
```

Notice that the calculation executes only once.

**Important interview distinction:**

- Lazy evaluation: delays computation until needed.
- Memoization: caches a result so repeated requests can reuse it.
- Your implementation combines both concepts.

If the computation throws an error, your current implementation does not cache that error; a later `.run()` attempts the computation again.

# **41. Flatten nested arrays using reduce**

Correct

Your recursive implementation is correct for ordinary nested arrays.

```javascript
function flatten(array) {
  return array.reduce((acc, item) => {
    return acc.concat(
      Array.isArray(item) ? flatten(item) : item
    );
  }, []);
}

console.log(flatten([1, [2, [3, 4]], 5]));
// [1, 2, 3, 4, 5]
```

A simpler native JavaScript alternative:

```javascript
const result = [1, [2, [3, 4]], 5].flat(Infinity);

console.log(result);
// [1, 2, 3, 4, 5]
```

**Complexity:**

- Time: O(n), where `n` is the total number of elements in the nested structure.
- Space: O(n) for the flattened result, plus recursion overhead.

One edge case: circular arrays will cause infinite recursion in your implementation unless you explicitly detect cycles.

# **Senior React/JavaScript interview takeaways**

These are the concepts I would prioritize from this section:

| Topic            | What an interviewer may test                       |
| ---------------- | -------------------------------------------------- |
| Memoization      | Cache keys, closures, memory management            |
| Pipe and compose | Higher-order functions, `reduce` and `reduceRight` |
| Currying         | Closures, argument accumulation, placeholders      |
| Object.assign    | Shallow copying, symbols, property descriptors     |
| Factorial        | Recursion, base cases, stack overflow              |
| Fibonacci        | Iteration vs recursion, time complexity            |
| Chunk            | Array slicing, validation, edge cases              |
| Lazy evaluation  | Deferred execution and caching                     |
| Flatten          | Recursion, nested data structures                  |

## **Test yourself: senior-level scenarios**

**Knowledge check**

5/5 answered

**1. A memoized API function receives two arguments: userId and role. What is the main problem with using only args[0] as the cache key?**

It causes every call to execute twice

Different roles for the same user may incorrectly share a cached result

Map cannot store numbers

**Correct**

The cache key must distinguish calls whose results can differ. A resolver or composite key is needed.

**2. Why is reduceRight used in compose?**

It sorts functions

It executes functions from right to left

It makes functions asynchronous

**Correct**

reduceRight starts with the rightmost supplied function, matching compose semantics.

**3. What is the key difference between lazy evaluation and memoization?**

They are identical

Lazy evaluation delays work; memoization reuses previously computed results

Memoization always delays execution

**Correct**

They solve different problems, although one implementation can use both.

**4. Why can Object.assign({}, source) be different from a deep clone?**

It copies only enumerable own properties and does so shallowly

It copies no nested objects

It always removes symbols

**Incorrect — correct answer: It copies only enumerable own properties and does so shallowly**

Nested object references are shared after a shallow copy.

**5. What can go wrong if chunk() accepts a size of zero?**

It returns an empty array

The loop may never advance

It reverses the array

**Correct**

The increment i += size becomes i += 0, so the loop can run forever.

**Score: 4 / 5**

Try again

**My recommendation:** Pay special attention to memoization, currying with placeholders, `pipe` vs `compose`, and shallow vs deep copying. These topics are particularly useful for senior JavaScript interviews because interviewers can easily extend them with real-world edge cases.
