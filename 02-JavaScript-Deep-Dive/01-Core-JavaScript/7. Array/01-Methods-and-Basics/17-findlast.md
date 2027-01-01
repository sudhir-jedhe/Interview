Your `customFindLast()` implementation is correct for ordinary arrays, but there are a few important differences from the native `Array.prototype.findLast()` that are worth addressing in a senior JavaScript interview.

## **1. Important issue: sparse arrays**

Your implementation:

```javascript
if (callback.call(thisArg, this[i], i, this)) {
```

reads every index, including holes.

This is actually **correct for native&#x20;**`findLast()`.

Unlike `map()`, `filter()`, and `reduce()`, `findLast()` visits empty slots as if they contain `undefined` (unless an inherited indexed property supplies a value).

Example:

```javascript
const arr = [1, , 3];

arr.findLast((value, index) => {
  console.log(index, value);
  return false;
});
```

Output:

```plaintext
2 3
1 undefined
0 1
```

Do not use `if (i in this)` to skip holes.

## **2. Improved implementation**

A more generic implementation should:

- Reject `null` and `undefined` receivers.
- Validate the callback.
- Convert the receiver to an object.
- Capture the initial length.
- Support array-like objects.
- Preserve native `findLast()` hole behavior.

```javascript
function customFindLast(callback, thisArg) {
  if (this == null) {
    throw new TypeError("Cannot call on null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(this);
  const length = Math.min(
    Math.max(Math.trunc(Number(obj.length)) || 0, 0),
    Number.MAX_SAFE_INTEGER,
  );

  for (let i = length - 1; i >= 0; i--) {
    const value = obj[i];

    if (callback.call(thisArg, value, i, obj)) {
      return value;
    }
  }

  return undefined;
}
```

Install it for testing:

```javascript
Object.defineProperty(Array.prototype, "customFindLast", {
  value: customFindLast,
  writable: true,
  configurable: true,
  enumerable: false,
});
```

For production, prefer a standalone function or a feature-detected polyfill rather than modifying built-in prototypes unnecessarily.

## **3. Important edge cases**

**Case 1: Empty array**

```javascript
[].customFindLast(() => true);
// undefined
```

**Case 2: Sparse array**

```javascript
const arr = [1, , 3];

arr.customFindLast((value) => value === undefined);
// undefined
```

Notice that the result is `undefined`, but the callback can still match the hole.

**Case 3: Inherited indexed property**

```javascript
const arr = [, 2];

Array.prototype[0] = 100;

try {
  console.log(arr.customFindLast((value) => value === 100));
  // 100
} finally {
  delete Array.prototype[0];
}
```

**Case 4: Callback mutation**

```javascript
const arr = [1, 2, 3, 4];

const result = arr.customFindLast((value, index) => {
  if (index === 3) {
    arr[1] = 100;
  }

  return value === 100;
});

console.log(result);
// 100
```

The initial length is captured, but values are read dynamically when each index is reached.

## **4.&#x20;**`findLast()`**&#x20;vs&#x20;**`findLastIndex()`

| Feature            | `findLast()`  | `findLastIndex()` |
| ------------------ | ------------- | ----------------- |
| Search direction   | Right to left | Right to left     |
| Returns            | Element       | Index             |
| No match           | `undefined`   | `-1`              |
| Visits holes       | Yes           | Yes               |
| Supports `thisArg` | Yes           | Yes               |
| Introduced         | ES2023        | ES2023            |

Example:

```javascript
const numbers = [1, 2, 3, 4, 3, 5];

console.log(numbers.findLast((x) => x === 3));
// 3

console.log(numbers.findLastIndex((x) => x === 3));
// 4
```

## **5. Senior interview follow-up questions**

1. Why does `findLast()` visit holes while `filter()` skips them?
2. What happens if the callback deletes an element that hasn't been visited?
3. What happens if the callback appends elements during iteration?
4. How does `findLast()` behave with an array-like object?
5. What is the difference between `findLast()` and `lastIndexOf()`?
6. Why does `findLast()` return `undefined` even when it finds an element whose value is `undefined`?
7. How would you implement `customFindLastIndex()`?
8. How would Proxy `get` traps affect `findLast()`?

**Key takeaway:** `findLast()` uses indexed property reads (`Get`), not a property-existence check (`HasProperty`). That is why holes are visited and can match `undefined`.

# **JavaScript&#x20;**`findLast()`**&#x20;– 8 Advanced Interview Questions**

The key concept behind these questions is the difference between **Get** (reading a property) and **HasProperty** (checking whether a property exists).

- `findLast()` uses property reads (`Get`).
- `filter()` uses property-existence checks (`HasProperty`) before reading values.

Let's understand each question with examples.

## **1. Why does&#x20;**`findLast()`**&#x20;visit holes while&#x20;**`filter()`**&#x20;skips them?**

A sparse array contains empty slots called holes.

```javascript
const arr = [10, , 30];

console.log(arr.length); // 3
console.log(1 in arr); // false
```

### `findLast()`**&#x20;visits holes**

```javascript
arr.findLast((value, index) => {
  console.log(index, value);
  return false;
});
```

Output:

```plaintext
2 30
1 undefined
0 10
```

`findLast()` reads every index using Get semantics.

Conceptually:

```javascript
const value = arr[index];
```

When index `1` is a hole, the read produces `undefined`, unless an inherited property exists.

### `filter()`**&#x20;skips holes**

```javascript
arr.filter((value, index) => {
  console.log(index, value);
  return true;
});
```

Output:

```plaintext
0 10
2 30
```

`filter()` checks whether the property exists before reading it.

Conceptually:

```javascript
if (index in arr) {
  const value = arr[index];
}
```

### **Comparison**

| Method            | Internal behavior | Visits holes? |
| ----------------- | ----------------- | ------------- |
| `findLast()`      | Get               | Yes           |
| `find()`          | Get               | Yes           |
| `findLastIndex()` | Get               | Yes           |
| `filter()`        | HasProperty + Get | No            |
| `map()`           | HasProperty + Get | No            |
| `reduce()`        | HasProperty + Get | No            |

**Interview takeaway:** `findLast()` can match an empty slot using `value === undefined`, while `filter()` skips that slot.

## **2. What happens if the callback deletes an element that hasn't been visited?**

`findLast()` captures the initial length, but reads each value dynamically.

It does not cache all array values before iteration.

Example:

```javascript
const arr = [10, 20, 30, 40];

const result = arr.findLast((value, index) => {
  console.log(index, value);

  if (index === 3) {
    delete arr[1];
  }

  return false;
});
```

Output:

```plaintext
3 40
2 30
1 undefined
0 10
```

Why?

1. The search starts at index `3`.
2. The callback deletes index `1`.
3. The search reaches index `1`.
4. Reading the deleted property returns `undefined`.
5. The callback still executes.

Compare this with `filter()`:

```javascript
const arr = [10, 20, 30, 40];

arr.filter((value, index) => {
  if (index === 3) {
    delete arr[1];
  }

  console.log(index, value);
  return true;
});
```

Output:

```plaintext
0 10
2 30
3 40
```

`filter()` checks property existence when it reaches each index, so it skips the deleted property.

**Interview takeaway:** Deleting an unvisited property affects subsequent reads, but does not change the captured iteration range.

## **3. What happens if the callback appends elements during iteration?**

The initial array length is captured before iteration.

Therefore, elements appended beyond the original length are not visited.

```javascript
const arr = [10, 20, 30];

const result = arr.findLast((value, index) => {
  console.log(index, value);

  if (index === 2) {
    arr.push(40, 50);
  }

  return false;
});

console.log(arr);
```

Output:

```plaintext
2 30
1 20
0 10

[10, 20, 30, 40, 50]
```

Although the array length becomes `5`, the search only considers the original indexes `2`, `1`, and `0`.

### **What if an existing future index is modified?**

```javascript
const arr = [10, 20, 30, 40];

arr.findLast((value, index) => {
  if (index === 3) {
    arr[1] = 100;
  }

  console.log(index, value);
  return false;
});
```

Output:

```plaintext
3 40
2 30
1 100
0 10
```

The updated value is read when index `1` is reached.

**Remember these rules:**

| Mutation                      | Behavior                              |
| ----------------------------- | ------------------------------------- |
| Append beyond original length | Not visited                           |
| Modify unvisited index        | New value is read                     |
| Delete unvisited index        | `undefined` is read                   |
| Modify visited index          | Callback is not repeated              |
| Change array length           | Initial iteration range remains fixed |

## **4. How does&#x20;**`findLast()`**&#x20;behave with an array-like object?**

`findLast()` is a generic method. It does not require its receiver to be an actual array.

It only needs a `length` property and indexed properties.

Example:

```javascript
const obj = {
  0: "A",
  1: "B",
  2: "C",
  length: 3,
};

const result = Array.prototype.findLast.call(obj, (value) => value === "B");

console.log(result);
// B
```

### **Custom implementation supporting array-like objects**

```javascript
function customFindLast(callback, thisArg) {
  if (this == null) {
    throw new TypeError("Invalid receiver");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(this);

  const number = Number(obj.length);

  const length =
    Number.isNaN(number) || number <= 0
      ? 0
      : Math.min(Math.floor(number), Number.MAX_SAFE_INTEGER);

  for (let i = length - 1; i >= 0; i--) {
    const value = obj[i];

    if (callback.call(thisArg, value, i, obj)) {
      return value;
    }
  }

  return undefined;
}
```

Usage:

```javascript
const obj = {
  0: 10,
  1: 20,
  2: 30,
  length: 3,
};

console.log(customFindLast.call(obj, (value) => value > 15));
// 30
```

Other array-like objects include:

- `arguments`
- DOM collections
- Custom objects with indexed properties and a `length`.

**Interview takeaway:** `findLast()` is generic because it operates on indexed properties and length, not array-specific internal methods.

## **5. What is the difference between&#x20;**`findLast()`**&#x20;and&#x20;**`lastIndexOf()`**?**

Both search from right to left, but they use different matching strategies.

### `findLast()`

Uses a callback.

```javascript
const numbers = [10, 20, 30, 20, 40];

console.log(numbers.findLast((value) => value > 20));
// 40
```

### `lastIndexOf()`

Uses strict equality.

```javascript
console.log(numbers.lastIndexOf(20));
// 3
```

### **Comparison**

| Feature             | `findLast()`           | `lastIndexOf()`   |
| ------------------- | ---------------------- | ----------------- |
| Matching            | Callback               | Strict equality   |
| Search direction    | Right to left          | Right to left     |
| Return value        | Element                | Index             |
| No match            | `undefined`            | `-1`              |
| Visits holes        | Yes                    | No                |
| Supports conditions | Yes                    | No                |
| NaN matching        | Callback can match NaN | NaN never matches |
| Supports `thisArg`  | Yes                    | No                |

### **Important NaN example**

```javascript
const arr = [1, NaN, 3];

console.log(arr.findLast(Number.isNaN));
// NaN

console.log(arr.lastIndexOf(NaN));
// -1
```

`lastIndexOf()` uses strict equality, and:

```javascript
NaN === NaN; // false
```

## **6. Why does&#x20;**`findLast()`**&#x20;return&#x20;**`undefined`**&#x20;even when it finds an element whose value is&#x20;**`undefined`**?**

Because `undefined` is both:

- A possible array element.
- The return value when no matching element is found.

Example:

```javascript
const arr = [10, undefined, 30];

const result = arr.findLast((value) => value === undefined);

console.log(result);
// undefined
```

We cannot determine whether the result means:

1. A matching element was found.
2. No matching element was found.

### **Solution 1: Use&#x20;**`findLastIndex()`

```javascript
const index = arr.findLastIndex((value) => value === undefined);

if (index !== -1) {
  console.log("Found at index:", index);
} else {
  console.log("Not found");
}
```

### **Solution 2: Use a result object**

```javascript
function findLastWithStatus(array, callback) {
  const index = array.findLastIndex(callback);

  return index === -1
    ? { found: false, value: undefined }
    : {
        found: true,
        value: array[index],
        index,
      };
}
```

Example:

```javascript
console.log(
  findLastWithStatus([10, undefined, 30], (value) => value === undefined),
);

// {
//   found: true,
//   value: undefined,
//   index: 1
// }
```

**Interview takeaway:** Never use the returned value alone to determine whether a match was found when `undefined` is a valid matching value.

## **7. How would you implement&#x20;**`customFindLastIndex()`**?**

**Problem statement:** Return the index of the last element satisfying a callback condition, searching from right to left.

**Input**

```javascript
const numbers = [10, 20, 30, 20, 40];

numbers.findLastIndex((value) => value === 20);
```

**Output**

```plaintext
3
```

### **Implementation**

```javascript
function customFindLastIndex(callback, thisArg) {
  if (this == null) {
    throw new TypeError("Invalid receiver");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const obj = Object(this);

  const number = Number(obj.length);

  const length =
    Number.isNaN(number) || number <= 0
      ? 0
      : Math.min(Math.floor(number), Number.MAX_SAFE_INTEGER);

  for (let i = length - 1; i >= 0; i--) {
    const value = obj[i];

    if (callback.call(thisArg, value, i, obj)) {
      return i;
    }
  }

  return -1;
}
```

### **Test cases**

```javascript
console.log(
  customFindLastIndex.call([10, 20, 30, 20], (value) => value === 20),
);
// 3

console.log(customFindLastIndex.call([10, 20, 30], (value) => value > 100));
// -1

console.log(
  customFindLastIndex.call([10, , 30], (value) => value === undefined),
);
// 1
```

### **Complexity**

- Time: \\(O(N)\\) worst case.
- Space: \\(O(1)\\) auxiliary space.

The implementation is a practical approximation of the native method. A fully specification-compatible polyfill would also need to reproduce ECMAScript conversion semantics and other observable details.

## **8. How would Proxy&#x20;**`get`**&#x20;traps affect&#x20;**`findLast()`**?**

This is an important JavaScript internals question.

`findLast()` reads the `length` property and then reads indexed properties using Get semantics.

A Proxy can intercept these reads.

### **Example**

```javascript
const target = [10, 20, 30];

const proxy = new Proxy(target, {
  get(target, property, receiver) {
    console.log("GET:", property);

    return Reflect.get(target, property, receiver);
  },
});

const result = proxy.findLast((value) => value > 15);

console.log(result);
```

Conceptual output:

```plaintext
GET: findLast
GET: length
GET: 2
30
```

The exact output is affected by the initial property access used to retrieve `findLast` from the Proxy.

The method then:

1. Reads `length`.
2. Reads index `2`.
3. Calls the callback.
4. Stops because the callback returns `true`.

### **Example: Proxy modifies returned values**

```javascript
const proxy = new Proxy([10, 20, 30], {
  get(target, property, receiver) {
    if (property === "2") {
      return 100;
    }

    return Reflect.get(target, property, receiver);
  },
});

console.log(proxy.findLast((value) => value > 50));
// 100
```

The Proxy intercepts the indexed read and supplies `100`.

### **Example: Proxy throws an error**

```javascript
const proxy = new Proxy([10, 20, 30], {
  get(target, property, receiver) {
    if (property === "2") {
      throw new Error("Access denied");
    }

    return Reflect.get(target, property, receiver);
  },
});

try {
  proxy.findLast(() => true);
} catch (error) {
  console.log(error.message);
  // Access denied
}
```

The exception propagates out of `findLast()`.

### `findLast()`**&#x20;vs&#x20;**`filter()`**&#x20;with Proxy traps**

```javascript
const proxy = new Proxy([10, , 30], {
  get(target, property, receiver) {
    console.log("GET:", property);
    return Reflect.get(target, property, receiver);
  },

  has(target, property) {
    console.log("HAS:", property);
    return Reflect.has(target, property);
  },
});
```

With `findLast()`:

```javascript
proxy.findLast(() => false);
```

The method reads indexes but does not perform an indexed `has` check.

With `filter()`:

```javascript
proxy.filter(() => true);
```

The method performs `has` checks for indexed properties before reading present values.

| Operation               | `findLast()` | `filter()`             |
| ----------------------- | ------------ | ---------------------- |
| Reads length            | Yes          | Yes                    |
| Indexed `get`           | Yes          | For present properties |
| Indexed `has`           | No           | Yes                    |
| Reads holes             | Yes          | No                     |
| Can trigger Proxy traps | Yes          | Yes                    |

**Senior interview takeaway:** A Proxy can make indexed reads observable and can change the values seen by `findLast()`. The method's Get-based semantics explain why it visits holes and why the Proxy's `get` trap is central to its behavior.

## **Final revision: 8 important concepts**

| Concept            | Remember                                      |
| ------------------ | --------------------------------------------- |
| Holes              | `findLast()` visits them                      |
| Deletion           | Future deleted indexes read as `undefined`    |
| Appending          | New indexes beyond initial length are ignored |
| Array-like objects | Supported                                     |
| `lastIndexOf()`    | Strict equality and returns index             |
| `undefined` result | Ambiguous without an index/status             |
| `findLastIndex()`  | Returns `-1` when no match                    |
| Proxy              | `get` traps intercept indexed reads           |

**Most important interview question:** Why does `findLast()` visit holes but `filter()` skips them?

Answer: Because `findLast()` uses Get for every index, whereas `filter()` first uses HasProperty and only reads existing properties.
