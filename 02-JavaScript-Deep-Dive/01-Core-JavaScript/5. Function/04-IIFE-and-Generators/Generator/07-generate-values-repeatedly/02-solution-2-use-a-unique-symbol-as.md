# Solution 2: Use a unique Symbol as a sentinel

### **Solution 2: Use a unique Symbol as a sentinel**

Another approach is to define a special value representing "no update."

```javascript
const NO_UPDATE = Symbol("NO_UPDATE");

function* repeatGenerator(value) {
  while (true) {
    const newValue = yield value;

    if (newValue !== NO_UPDATE) {
      value = newValue;
    }
  }
}

const gen = repeatGenerator(5);

console.log(gen.next().value);             // 5
console.log(gen.next(undefined).value);    // undefined
console.log(gen.next(NO_UPDATE).value);    // undefined
console.log(gen.next(100).value);          // 100
```

Here, `undefined` is a valid update, and `NO_UPDATE` means retain the current value.

One detail: calling `next()` without an argument produces `undefined`, so this implementation treats that as an update to `undefined`. The caller must explicitly pass `NO_UPDATE` to retain the value.

### **Which approach should you choose?**

| Approach                 | Advantage             | Limitation                             |
| ------------------------ | --------------------- | -------------------------------------- |
| Object `{update, value}` | Explicit and readable | Requires an object input               |
| Unique Symbol            | Simple sentinel       | Caller must know and pass the sentinel |

I recommend the object approach when designing a public API because the intent is explicit.

## **5. Combined interview exercise**

Let's combine these concepts into one robust dynamic cycling generator.

Requirements:

- Accept a non-empty array.
- Support a starting index.
- Support positive and negative jumps.
- Allow `undefined` as a valid array value.
- Accept jumps through `next()`.
- Keep the current index if no jump is requested.

### **Final implementation**

```javascript
function cycleGenerator(arr, startIndex = 0) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new TypeError("Expected a non-empty array");
  }

  if (!Number.isInteger(startIndex)) {
    throw new TypeError("Start index must be an integer");
  }

  const length = arr.length;

  const normalize = (index) =>
    ((index % length) + length) % length;

  return (function* () {
    let index = normalize(startIndex);

    while (true) {
      const input = yield arr[index];

      if (input?.jump !== undefined) {
        if (!Number.isInteger(input.jump)) {
          throw new TypeError("Jump must be an integer");
        }

        index = normalize(index + input.jump);
      }
    }
  })();
}
```

### **Usage**

```javascript
const gen = cycleGenerator([10, 20, undefined, 40, 50], 0);

console.log(gen.next().value); 
// 10

console.log(gen.next({ jump: 1 }).value); 
// 20

console.log(gen.next({ jump: 1 }).value); 
// undefined

console.log(gen.next({ jump: -1 }).value); 
// 20

console.log(gen.next({ jump: -2 }).value); 
// 50
```

Notice that `undefined` is a legitimate array value. It does not mean that the generator has finished. The generator is still running because `done` remains `false`.

## **6. Quick interview revision**

| Concept              | Key takeaway                                              |
| -------------------- | --------------------------------------------------------- |
| First `next()`       | Starts generator; its argument is ignored                 |
| Subsequent `next()`  | Argument becomes the previous `yield` expression's result |
| Negative modulo      | Can produce negative indexes                              |
| Normalization        | `((index % length) + length) % length`                    |
| Empty array          | Validate before using modulo                              |
| Undefined update     | Use an explicit update indicator or sentinel              |
| Generator validation | Runs on first `next()`                                    |
| Immediate validation | Use a normal wrapper function                             |

**One senior-level point to remember:** `undefined` as a yielded value does not mean the generator is finished. Always check the `done` property to determine whether iteration has completed.

```javascript
const result = gen.next();

if (!result.done) {
  console.log("Generated value:", result.value);
} else {
  console.log("Generator completed");
}
```

This distinction is particularly important when building custom iterators, lazy data pipelines, pagination systems, and streaming utilities.
