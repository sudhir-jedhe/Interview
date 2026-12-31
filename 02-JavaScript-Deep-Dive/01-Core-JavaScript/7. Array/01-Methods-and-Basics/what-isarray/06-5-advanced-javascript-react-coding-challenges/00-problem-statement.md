# **5 Advanced JavaScript & React Coding Challenges – Solutions**

These are senior-level interview exercises. For each problem, we'll cover the implementation, dry run, edge cases, and time/space complexity.

## **1. Implement custom **`filter()`** while preserving sparse-array behavior**

### **Problem**

Implement your own `filter()` method that:

- Accepts a callback and optional `thisArg`.
- Skips empty slots.
- Preserves the order of matching elements.
- Returns a new array.
- Does not modify the original array.

### **Solution**

```javascript
function customFilter(callback, thisArg) {
    if (this == null) {
        throw new TypeError('Array is null or undefined');
    }

    if (typeof callback !== 'function') {
        throw new TypeError('Callback must be a function');
    }

    const source = Object(this);
    const length = source.length >>> 0;

    const result = [];

    for (let index = 0; index < length; index++) {
        // Skip holes
        if (index in source) {
            const value = source[index];

            if (
                callback.call(
                    thisArg,
                    value,
                    index,
                    source
                )
            ) {
                result.push(value);
            }
        }
    }

    return result;
}
```

### **Example 1: Normal array**

```javascript
const numbers = [10, 15, 20, 25, 30];

const result = customFilter.call(
    numbers,
    value => value > 20
);

console.log(result);
// [25, 30]
```

### **Example 2: Sparse array**

```javascript
const numbers = [10, , 20, , 30];

const result = customFilter.call(
    numbers,
    value => value >= 20
);

console.log(result);
// [20, 30]
```

### **Example 3: Explicit undefined versus hole**

```javascript
const arr = [10, undefined, , 30];

const result = customFilter.call(
    arr,
    value => value === undefined
);

console.log(result);
// [undefined]

console.log(result.length);
// 1
```

Notice that:

- The explicit `undefined` is visited.
- The hole is skipped.

### **Why use **`index in source`**?**

```javascript
const arr = [10, , 30];

console.log(1 in arr); // false
console.log(arr[1]);   // undefined
```

Checking `index in source` distinguishes a missing property from a property whose value is `undefined`.

### **Complexity**

- Time: O(n)
- Auxiliary space: O(k), where k is the number of matching elements.

**Interview follow-up:** What if the array has inherited indexed properties?

The `in` operator includes inherited properties, which is consistent with native `filter()` behavior. Using `Object.hasOwn()` instead would produce different behavior.

## **2. Implement custom **`reduce()`** with correct handling of an omitted initial value**

### **Problem**

Implement `reduce()` with these requirements:

1. Accept a callback.
2. Accept an optional initial value.
3. If the initial value is omitted, use the first existing array element as the accumulator.
4. Skip sparse-array holes.
5. Throw an error for an empty array without an initial value.

### **Solution**

```javascript
function customReduce(callback, initialValue) {
    if (this == null) {
        throw new TypeError('Array is null or undefined');
    }

    if (typeof callback !== 'function') {
        throw new TypeError('Callback must be a function');
    }

    const source = Object(this);
    const length = source.length >>> 0;

    let accumulator;
    let index = 0;

    // Check whether initialValue was supplied
    if (arguments.length >= 2) {
        accumulator = initialValue;
    } else {
        // Find the first existing index
        let found = false;

        while (index < length) {
            if (index in source) {
                accumulator = source[index];
                index++;
                found = true;
                break;
            }

            index++;
        }

        if (!found) {
            throw new TypeError(
                'Reduce of empty array with no initial value'
            );
        }
    }

    for (; index < length; index++) {
        if (index in source) {
            accumulator = callback(
                accumulator,
                source[index],
                index,
                source
            );
        }
    }

    return accumulator;
}
```

### **Example 1: With initial value**

```javascript
const numbers = [10, 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value,
    100
);

console.log(result);
// 160
```

Dry run:

| Iteration | Accumulator | Current value | Result |
| --------- | ----------- | ------------- | ------ |
| Initial   | 100         | -             | 100    |
| 1         | 100         | 10            | 110    |
| 2         | 110         | 20            | 130    |
| 3         | 130         | 30            | 160    |

### **Example 2: Without initial value**

```javascript
const numbers = [10, 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value
);

console.log(result);
// 60
```

Here, `10` becomes the initial accumulator. The callback starts from index 1.

### **Example 3: Sparse array**

```javascript
const numbers = [, , 10, , 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value
);

console.log(result);
// 60
```

The first existing value, `10`, becomes the accumulator.

### **Example 4: Empty array**

```javascript
customReduce.call(
    [],
    (acc, value) => acc + value
);
```

Throws:

```plaintext
TypeError: Reduce of empty array with no initial value
```

But:

```javascript
const result = customReduce.call(
    [],
    (acc, value) => acc + value,
    0
);

console.log(result);
// 0
```

### **Important interview trap**

Never check whether the initial value is truthy.

Incorrect:

```javascript
if (initialValue) {
    accumulator = initialValue;
}
```

This fails for valid initial values such as:

```javascript
0
false
''
null
undefined
```

Instead, use:

```javascript
arguments.length >= 2
```

This distinguishes an omitted argument from an explicitly supplied `undefined`.

### **Complexity**

- Time: O(n)
- Auxiliary space: O(1)

**Senior-level note:** This implementation covers the important array-like and sparse-array behavior, but a fully specification-compliant polyfill must also account for details such as `ToLength`, proxies, and property access semantics.

## **3. Write a function to remove holes from a sparse array without removing explicit **`undefined`** values**

### **Problem**

Given:

```javascript
const arr = [10, , undefined, 20, , 30];
```

Return:

```javascript
[10, undefined, 20, 30]
```

Requirements:

- Remove only empty slots.
- Preserve explicit `undefined`.
- Preserve element order.
- Do not modify the original array.

