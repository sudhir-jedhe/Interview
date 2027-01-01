Your `customIncludes()` implementation is a good starting point. It correctly handles `NaN` and negative `fromIndex` values for ordinary arrays.

However, there are some important differences between your implementation and native `Array.prototype.includes()` that are worth understanding for JavaScript interviews.

# **1. Important correction: SameValueZero**

Native `includes()` uses **SameValueZero** equality, not `===`.

SameValueZero behaves as follows:

| Comparison            | Result  |
| --------------------- | ------- |
| `NaN` and `NaN`       | `true`  |
| `+0` and `-0`         | `true`  |
| `1` and `"1"`         | `false` |
| `{}` and another `{}` | `false` |
| Same object reference | `true`  |

Your implementation handles `NaN` separately, which is correct for these cases.

You can simplify the comparison using `Object.is()` with a special consideration: `Object.is(+0, -0)` is false, whereas SameValueZero considers them equal.

# **2. Improved customIncludes implementation**

```javascript
function customIncludes(searchElement, fromIndex = 0) {
  if (this == null) {
    throw new TypeError("Invalid receiver");
  }

  const obj = Object(this);
  const length = Math.min(
    Math.max(Math.trunc(Number(obj.length)) || 0, 0),
    Number.MAX_SAFE_INTEGER,
  );

  if (length === 0) return false;

  const number = Number(fromIndex);

  let startIndex;

  if (Number.isNaN(number)) {
    startIndex = 0;
  } else if (number === Infinity) {
    return false;
  } else if (number === -Infinity) {
    startIndex = 0;
  } else {
    const integer = Math.trunc(number);
    startIndex = integer >= 0 ? integer : Math.max(length + integer, 0);
  }

  for (let i = startIndex; i < length; i++) {
    const value = obj[i];

    if (
      value === searchElement ||
      (Number.isNaN(value) && Number.isNaN(searchElement))
    ) {
      return true;
    }
  }

  return false;
}
```

This is a practical approximation of the native behavior, not a fully spec-compliant polyfill. In particular, exact `ToLength` and `ToIntegerOrInfinity` conversions have additional coercion requirements.

# **3. Important edge cases**

### **A. Searching for NaN**

```javascript
const arr = [1, 2, NaN, 4];

console.log(arr.includes(NaN)); // true
```

`NaN === NaN` is false, so a plain strict-equality comparison would fail.

### **B. Negative fromIndex**

```javascript
const arr = [10, 20, 30, 40, 50];

console.log(arr.includes(30, -3)); // true
console.log(arr.includes(20, -3)); // false
```

Calculation:

```javascript
length = 5;
fromIndex = -3;

startIndex = Math.max(5 + -3, 0);
// 2
```

Search starts at index 2.

### **C. Positive fromIndex beyond array length**

```javascript
const arr = [1, 2, 3];

console.log(arr.includes(2, 5)); // false
```

### **D. Empty array**

```javascript
console.log([].includes(undefined)); // false
```

### **E. Signed zero**

```javascript
console.log([+0].includes(-0)); // true
```

### **F. Sparse arrays**

```javascript
const arr = [10, , 30];

console.log(arr.includes(undefined)); // true
```

Why?

A hole is read as `undefined` when there is no inherited indexed property.

**Important:** `includes()` does not skip holes.

# **4. includes() vs indexOf() vs find()**

| Feature            | includes()    | indexOf()               | find()                      |
| ------------------ | ------------- | ----------------------- | --------------------------- |
| Comparison         | SameValueZero | Strict equality         | Callback                    |
| Returns            | Boolean       | Index or -1             | Element or undefined        |
| Finds NaN          | Yes           | No                      | Yes, with suitable callback |
| Visits holes       | Yes           | Skips absent properties | Yes                         |
| Supports fromIndex | Yes           | Yes                     | No                          |

Example:

```javascript
const arr = [1, 2, NaN, 4];

console.log(arr.includes(NaN)); // true
console.log(arr.indexOf(NaN)); // -1
console.log(arr.find((x) => Number.isNaN(x))); // NaN
```

# **5. Proxy interview question**

Consider:

```javascript
const arr = new Proxy([10, 20, 30], {
  get(target, property, receiver) {
    console.log("GET:", property);
    return Reflect.get(target, property, receiver);
  },

  has(target, property) {
    console.log("HAS:", property);
    return Reflect.has(target, property);
  },
});

console.log(arr.includes(20));
```

**Key observation:**

- `includes()` performs property reads.
- It does not perform an indexed `in` check.
- Therefore, indexed `get` traps execute, but indexed `has` traps do not.

# **6. Complexity**

| Metric          | Complexity |
| --------------- | ---------- |
| Best case       | O(1)       |
| Average case    | O(n)       |
| Worst case      | O(n)       |
| Auxiliary space | O(1)       |

# **7. Interview practice questions**

**Question 1**

console.log([NaN].includes(NaN));\
console.log([NaN].indexOf(NaN));

Reveal answer

**Question 2**

const arr = [10, , 30];\
console.log(arr.includes(undefined));

Reveal answer

**Question 3**

console.log([10, 20, 30].includes(20, -2));

Reveal answer

**Question 4**

console.log([+0].includes(-0));\
console.log([{}].includes({}));

Reveal answer

**Senior interview takeaway:** Remember these three distinctions:

1. `includes()` uses SameValueZero.
2. `includes()` visits sparse-array holes.
3. `includes()` is generic and can work with array-like objects, not just arrays.
