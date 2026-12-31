***zip-unzip-array.md***

You've provided a clear explanation and implementation of both **zipping** and **unzipping** arrays, as well as zipping and unzipping objects. I'll walk through your code and provide some insights and improvements where applicable. These operations are extremely useful in scenarios where you need to pair elements or split combined data into individual components.

### **Zipping Arrays:**

The `zip` function you implemented correctly combines multiple arrays into a single array of arrays, where each inner array contains elements from the same index of the original arrays.

#### Code

```javascript
const zip = (...arrays) => {
  const maxLength = Math.max(...arrays.map(x => x.length));  // Find the maximum length of input arrays
  return Array.from({ length: maxLength }).map((_, i) => {
    return Array.from({ length: arrays.length }, (_, k) => arrays[k][i]);
  });
};

console.log(zip(['a', 'b'], [1, 2], [true, false])); // [['a', 1, true], ['b', 2, false]]
console.log(zip(['a'], [1, 2], [true, false])); // [['a', 1, true], [undefined, 2, false]]
```

#### Explanation

- **Step 1**: `Math.max(...arrays.map(x => x.length))` calculates the length of the longest array. This helps ensure that the zipped result has the correct number of rows (i.e., the maximum number of elements across the input arrays).
- **Step 2**: `Array.from({ length: maxLength })` creates an array with `maxLength` elements. For each element of this array, we are using `map` to create a new array, where each item corresponds to an element from the input arrays at the same index `i`.
- **Step 3**: Inside the inner `map`, we are collecting values from each array at index `i`, using `arrays[k][i]`.

#### Example Outputs

- `zip(['a', 'b'], [1, 2], [true, false])` results in `[ ['a', 1, true], ['b', 2, false] ]`.
- `zip(['a'], [1, 2], [true, false])` results in `[ ['a', 1, true], [undefined, 2, false] ]` because the first array has only one element.

#### Note

- **Handling Undefined Values**: In cases where the arrays have unequal lengths, the shorter arrays will contribute `undefined` for missing elements (as shown in the second example).
  
### **Unzipping Arrays:**

The `unzip` function reverses the zipping process, splitting an array of arrays back into individual arrays.

#### Code

```javascript
const unzip = arr =>
  arr.reduce(
    (acc, val) => (val.forEach((v, i) => acc[i].push(v)), acc),
    Array.from({
      length: Math.max(...arr.map(x => x.length))  // Get the length of the longest inner array
    }).map(x => [])
  );

console.log(unzip([['a', 1, true], ['b', 2, false]])); // [['a', 'b'], [1, 2], [true, false]]
console.log(unzip([['a', 1, true], ['b', 2]])); // [['a', 'b'], [1, 2], [true]]
```

#### Explanation

- **Step 1**: The `reduce` function iterates over each sub-array of the zipped array and distributes the values across the result arrays.
- **Step 2**: We initialize the result array (`acc`) with empty arrays for each position. The `map(x => [])` creates an array of empty arrays for each index position based on the length of the longest inner array.
- **Step 3**: For each sub-array (`val`), `forEach` is used to push each value to the correct index in the result array (`acc`).

#### Example Outputs

- `unzip([['a', 1, true], ['b', 2, false]])` results in `[ ['a', 'b'], [1, 2], [true, false] ]`.
- `unzip([['a', 1, true], ['b', 2]])` results in `[ ['a', 'b'], [1, 2], [true] ]`.

#### Note

- **Handling Different Lengths**: If the inner arrays have different lengths, the function correctly handles missing values, ensuring that each output array has the correct number of elements.

### **Zipping Arrays into Objects:**

You also have a function that "zips" an array of keys with an array of values to create an object.

#### Code

```javascript
const zipObject = (props, values) =>
  props.reduce((obj, prop, index) => ((obj[prop] = values[index]), obj), {});

console.log(zipObject(['a', 'b', 'c'], [1, 2])); // {a: 1, b: 2, c: undefined}
console.log(zipObject(['a', 'b'], [1, 2, 3])); // {a: 1, b: 2}
```

#### Explanation

- **Step 1**: We use the `reduce` method to build the object. For each `prop` in the `props` array, we assign it the corresponding value from the `values` array at the same index (`values[index]`).
- **Step 2**: The `reduce` function starts with an empty object `{}` and progressively adds key-value pairs to it.

#### Example Outputs

- `zipObject(['a', 'b', 'c'], [1, 2])` results in `{a: 1, b: 2, c: undefined}` because there's no value for `c`, so it gets `undefined`.
- `zipObject(['a', 'b'], [1, 2, 3])` results in `{a: 1, b: 2}` because we stop after filling the available keys with the values.

#### Note

- **Handling Extra Values**: If the `values` array has more elements than the `props` array, the excess values are ignored.
- **Handling Undefined**: If the `props` array has more elements than the `values` array, the missing values are assigned `undefined`.

### **Unzipping Objects:**

The `unzipObject` function takes an object and separates its keys and values into two arrays.

#### Code

```javascript
const unzipObject = obj => [
  Object.keys(obj),
  Object.values(obj)
];

console.log(unzipObject({a: 1, b: 2, c: 3})); // [['a', 'b', 'c'], [1, 2, 3]]
console.log(unzipObject({a: 1, b: 2})); // [['a', 'b'], [1, 2]]
```

#### Explanation

- **Step 1**: `Object.keys(obj)` retrieves the keys of the object as an array.
- **Step 2**: `Object.values(obj)` retrieves the values of the object as an array.

#### Example Outputs

- `unzipObject({a: 1, b: 2, c: 3})` results in `[ ['a', 'b', 'c'], [1, 2, 3] ]`.
- `unzipObject({a: 1, b: 2})` results in `[ ['a', 'b'], [1, 2] ]`.

### **Summary:**

- **Zip Arrays**: Combine multiple arrays into a single array of arrays, where each inner array contains elements from the same index in the original arrays.
- **Unzip Arrays**: Split a single array of arrays back into individual arrays based on index positions.
- **Zip Arrays into Objects**: Combine two arrays (one of keys and one of values) into an object, with keys mapped to corresponding values.
- **Unzip Objects into Arrays**: Convert an object back into two arrays, one for the keys and one for the values.

These utilities are fundamental in scenarios where you need to manipulate data structures and are great for working with pairs of data like key-value pairs or grouped elements!

# **Zip and Unzip Arrays – JavaScript Interview Explanation**

Your notes cover four useful operations:

1. Zip multiple arrays.
2. Unzip an array of arrays.
3. Zip keys and values into an object.
4. Unzip an object into keys and values.

The implementations are mostly correct. However, there are some important edge cases involving unequal lengths, empty arrays, sparse arrays, and missing values.

## **1. What is zipping?**

Zipping means combining elements from multiple arrays based on their index.

Example:

```javascript
const names = ['Alice', 'Bob'];
const ages = [25, 30];
const active = [true, false];
```

Zipped result:

```javascript
[
    ['Alice', 25, true],
    ['Bob', 30, false]
]
```

**Visual representation**

**Names**

## **Alice**

## **Bob**

**Ages**

## **25**

## **30**

**Active**

## **true**

## **false**

['Alice', 25, true]

Row 1

['Bob', 30, false]

Row 2

The basic rule is:

\\[ result[i]=[a[i],b[i],c[i]] \\]

## **2. Approach 1 – Zip using nested loops (recommended)**

Your implementation uses `reduce()` and `map()`. Here is a simpler implementation using loops.

```javascript
function zip(...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    const result = [];

    for (let i = 0; i < maxLength; i++) {
        const row = [];

        for (let j = 0; j < arrays.length; j++) {
            row.push(arrays[j][i]);
        }

        result.push(row);
    }

    return result;
}
```

Example:

```javascript
console.log(
    zip(
        ['a', 'b'],
        [1, 2],
        [true, false]
    )
);
```

Output:

```javascript
[
    ['a', 1, true],
    ['b', 2, false]
]
```

### **Handling unequal lengths**

```javascript
console.log(
    zip(['a'], [1, 2], [true, false])
);
```

Output:

```javascript
[
    ['a', 1, true],
    [undefined, 2, false]
]
```

We use the longest input array to determine the number of output rows.

**Complexity:**

- Time: O(k × L), where `k` is the number of arrays and `L` is the maximum array length.
- Space: O(k × L) for the output.

## **3. Approach 2 – Zip using map()**

For a concise functional implementation:

```javascript
function zip(...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    return Array.from(
        { length: maxLength },
        (_, index) => arrays.map(arr => arr[index])
    );
}
```

This is close to your original implementation.

One small improvement is using `Array.from({ length: maxLength }, callback)` directly instead of creating an array and then calling `.map()`.

### **Three common zip behaviors**

There is an important interview question: What should happen when input arrays have different lengths?

| Behavior | Rule                              | Example                             |
| -------- | --------------------------------- | ----------------------------------- |
| Longest  | Missing values become `undefined` | `[['a',1],['b',2],['c',undefined]]` |
| Shortest | Stop at shortest array            | `[['a',1],['b',2]]`                 |
| Strict   | Throw if lengths differ           | Error                               |

A shortest-length implementation:

```javascript
function zipShortest(...arrays) {
    if (arrays.length === 0) return [];

    const minLength = Math.min(
        ...arrays.map(arr => arr.length)
    );

    const result = [];

    for (let i = 0; i < minLength; i++) {
        result.push(arrays.map(arr => arr[i]));
    }

    return result;
}
```

A strict implementation:

```javascript
function zipStrict(...arrays) {
    if (arrays.length === 0) return [];

    const length = arrays[0].length;

    if (!arrays.every(arr => arr.length === length)) {
        throw new Error('Array lengths must be equal');
    }

    return zip(...arrays);
}
```

**Interview tip:** Always clarify whether the expected behavior is longest, shortest, or strict. Different libraries use different conventions.

## **4. What is unzipping?**

Unzipping is the reverse operation: take rows of combined values and separate them into arrays based on their positions.

Example:

```javascript
const zipped = [
    ['Alice', 25, true],
    ['Bob', 30, false]
];
```

Expected:

```javascript
[
    ['Alice', 'Bob'],
    [25, 30],
    [true, false]
]
```

### **Approach 1 – Using nested loops**

```javascript
function unzip(arr) {
    if (arr.length === 0) return [];

    const maxLength = Math.max(
        0,
        ...arr.map(row => row.length)
    );

    const result = Array.from(
        { length: maxLength },
        () => []
    );

    for (const row of arr) {
        for (let i = 0; i < maxLength; i++) {
            result[i].push(row[i]);
        }
    }

    return result;
}
```

Example:

```javascript
console.log(
    unzip([
        ['Alice', 25, true],
        ['Bob', 30, false]
    ])
);
```

Output:

```javascript
[
    ['Alice', 'Bob'],
    [25, 30],
    [true, false]
]
```

### **Handling unequal row lengths**

```javascript
unzip([
    ['a', 1, true],
    ['b', 2]
]);
```

Output:

```javascript
[
    ['a', 'b'],
    [1, 2],
    [true, undefined]
]
```

Notice that the output columns have equal lengths because we insert `undefined` for missing positions.

This is an intentional improvement over your original implementation, which does not insert a missing value when a row is shorter.

## **5. Unzip using reduce()**

Your original implementation:

```javascript
const unzip = arr =>
    arr.reduce(
        (acc, val) => (
            val.forEach((v, i) => acc[i].push(v)),
            acc
        ),
        Array.from({
            length: Math.max(...arr.map(x => x.length))
        }).map(() => [])
    );
```

This works for the example, but it has a subtle behavior with unequal lengths.

```javascript
unzip([
    ['a', 1, true],
    ['b', 2]
]);
```

Your implementation produces:

```javascript
[
    ['a', 'b'],
    [1, 2],
    [true]
]
```

The third output array has only one element. It does not preserve the missing position.

If you want consistent column lengths, use this version:

```javascript
function unzip(arr) {
    const maxLength = Math.max(
        0,
        ...arr.map(row => row.length)
    );

    return Array.from(
        { length: maxLength },
        (_, columnIndex) =>
            arr.map(row => row[columnIndex])
    );
}
```

Output:

```javascript
[
    ['a', 'b'],
    [1, 2],
    [true, undefined]
]
```

**Important distinction:** Your original implementation collects only existing values. The revised implementation preserves positional alignment by inserting `undefined`.

## **6. Zip arrays into objects**

Your original implementation:

```javascript
const zipObject = (props, values) =>
    props.reduce(
        (obj, prop, index) => {
            obj[prop] = values[index];
            return obj;
        },
        {}
    );
```

Example:

```javascript
const props = ['name', 'age', 'city'];
const values = ['Alice', 25, 'Pune'];

console.log(zipObject(props, values));
```

Output:

```javascript
{
    name: 'Alice',
    age: 25,
    city: 'Pune'
}
```

### **Alternative 1 – Object.fromEntries()**

This is a cleaner modern JavaScript solution.

```javascript
function zipObject(props, values) {
    return Object.fromEntries(
        props.map((key, index) => [
            key,
            values[index]
        ])
    );
}
```

### **Alternative 2 – Using a for loop**

```javascript
function zipObject(props, values) {
    const result = {};

    for (let i = 0; i < props.length; i++) {
        result[props[i]] = values[i];
    }

    return result;
}
```

### **Important edge cases**

**Missing values:**

```javascript
zipObject(['a', 'b', 'c'], [1, 2]);
```

Result:

```javascript
{ a: 1, b: 2, c: undefined }
```

**Extra values:**

```javascript
zipObject(['a', 'b'], [1, 2, 3]);
```

Result:

```javascript
{ a: 1, b: 2 }
```

**Duplicate keys:**

```javascript
zipObject(['a', 'b', 'a'], [1, 2, 3]);
```

Result:

```javascript
{ a: 3, b: 2 }
```

The last assignment wins.

### **Senior-level consideration: Object keys and prototype safety**

For arbitrary externally supplied keys, consider using:

```javascript
function zipObjectSafe(props, values) {
    const result = Object.create(null);

    for (let i = 0; i < props.length; i++) {
        result[props[i]] = values[i];
    }

    return result;
}
```

This creates an object without `Object.prototype` in its prototype chain. It can be useful when handling keys such as `"__proto__"`.

## **7. Unzip objects into arrays**

Your implementation:

```javascript
const unzipObject = obj => [
    Object.keys(obj),
    Object.values(obj)
];
```

Example:

```javascript
const user = {
    name: 'Alice',
    age: 25,
    city: 'Pune'
};

console.log(unzipObject(user));
```

Output:

```javascript
[
    ['name', 'age', 'city'],
    ['Alice', 25, 'Pune']
]
```

### **Alternative – Object.entries()**

```javascript
function unzipObject(obj) {
    const entries = Object.entries(obj);

    const keys = [];
    const values = [];

    for (const [key, value] of entries) {
        keys.push(key);
        values.push(value);
    }

    return [keys, values];
}
```

### **Reverse operation**

You can reconstruct the object using `Object.fromEntries()`:

```javascript
function reconstructObject(keys, values) {
    return Object.fromEntries(
        keys.map((key, index) => [
            key,
            values[index]
        ])
    );
}
```

Example:

```javascript
const [keys, values] = unzipObject({
    name: 'Alice',
    age: 25
});

console.log(reconstructObject(keys, values));
```

Output:

```javascript
{
    name: 'Alice',
    age: 25
}
```

**Important:** `Object.keys()`, `Object.values()`, and `Object.entries()` operate on own enumerable string-keyed properties. Symbol keys are excluded. Integer-like property names also follow JavaScript's property enumeration ordering rules.

## **8. Real-world React scenario – API data transformation**

Suppose an API returns:

```javascript
const users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 28 }
];
```

You want to display the data in a table.

### **Zip object properties into rows**

```javascript
const columns = ['id', 'name', 'age'];

const rows = users.map(user =>
    columns.map(column => user[column])
);
```

Output:

```javascript
[
    [1, 'Alice', 25],
    [2, 'Bob', 30],
    [3, 'Charlie', 28]
]
```

### **Unzip rows into columns**

```javascript
const columnsData = unzip(rows);
```

Output:

```javascript
[
    [1, 2, 3],
    ['Alice', 'Bob', 'Charlie'],
    [25, 30, 28]
]
```

This format can be useful for charting, CSV exports, and table processing.

For normal React table rendering, keeping the original array of objects is often simpler and avoids unnecessary transformations.

## **9. Important edge cases**

| Scenario         | Zip behavior                        | Unzip behavior                          |
| ---------------- | ----------------------------------- | --------------------------------------- |
| Empty input      | `[]`                                | `[]`                                    |
| One array        | Produces one-element rows           | Produces one column                     |
| Unequal lengths  | Missing values become `undefined`   | Depends on implementation               |
| Duplicate values | Preserved                           | Preserved                               |
| Sparse arrays    | Missing indexes read as `undefined` | Missing indexes need an explicit policy |
| Object elements  | References are preserved            | References are preserved                |

### **Empty input examples**

```javascript
zip();
// []

zip([1, 2]);
// [[1], [2]]

unzip([]);
// []

unzip([[1, 2], [3, 4]]);
// [[1, 3], [2, 4]]
```

### **Sparse arrays**

```javascript
const arr = new Array(3);
arr[1] = 'A';

console.log(arr.length); // 3
console.log(0 in arr);   // false
console.log(arr[0]);    // undefined
```

When zipping, accessing a missing index produces `undefined`. This means the output does not distinguish a missing slot from an explicitly stored `undefined` unless you separately track property presence.

## **10. Complexity comparison**

Let:

- `k` = number of input arrays.
- `L` = maximum input array length.
- `r` = number of rows being unzipped.
- `c` = maximum number of columns.

| Operation         | Time complexity | Output space |
| ----------------- | --------------- | ------------ |
| Zip using loops   | O(k × L)        | O(k × L)     |
| Zip using map     | O(k × L)        | O(k × L)     |
| Unzip using loops | O(r × c)        | O(r × c)     |
| Unzip using map   | O(r × c)        | O(r × c)     |
| Zip object        | O(k)            | O(k)         |
| Unzip object      | O(k)            | O(k)         |

## **11. Advanced interview follow-up questions**

1. What is the difference between zip-longest and zip-shortest?
2. How would you implement zip using only `reduce()`?
3. How would you unzip arrays with unequal lengths while preserving indexes?
4. How would you zip two arrays into an array of objects?
5. How would you convert an array of objects into an array of arrays?
6. How would you handle duplicate keys in `zipObject()`?
7. What happens when you use `Object.fromEntries()` with duplicate keys?
8. How do sparse arrays affect zip and unzip?
9. How would you implement zip using a generator?
10. How would you zip large API datasets without allocating the entire result?

**My recommendation for senior React interviews:** Understand the three zip behaviors (longest, shortest, strict), positional alignment during unzip, and `Object.fromEntries()`. These are the most important practical concepts.

# **Zip and Unzip – 10 Advanced JavaScript Interview Answers**

## **1. What is the difference between zip-longest and zip-shortest?**

Both operations combine arrays by matching elements at the same index. The difference is how they handle arrays with unequal lengths.

### **Zip-longest**

Continues until the longest array is exhausted. Missing values are filled with `undefined` (or another specified default).

```javascript
const a = ['A', 'B', 'C'];
const b = [1, 2];

zipLongest(a, b);
```

Output:

```javascript
[
    ['A', 1],
    ['B', 2],
    ['C', undefined]
]
```

Implementation:

```javascript
function zipLongest(...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    const result = [];

    for (let i = 0; i < maxLength; i++) {
        result.push(
            arrays.map(arr => arr[i])
        );
    }

    return result;
}
```

### **Zip-shortest**

Stops when the shortest array is exhausted.

```javascript
const a = ['A', 'B', 'C'];
const b = [1, 2];

zipShortest(a, b);
```

Output:

```javascript
[
    ['A', 1],
    ['B', 2]
]
```

Implementation:

```javascript
function zipShortest(...arrays) {
    if (arrays.length === 0) return [];

    const minLength = Math.min(
        ...arrays.map(arr => arr.length)
    );

    const result = [];

    for (let i = 0; i < minLength; i++) {
        result.push(
            arrays.map(arr => arr[i])
        );
    }

    return result;
}
```

### **Comparison**

| Feature          | Zip-longest             | Zip-shortest            |
| ---------------- | ----------------------- | ----------------------- |
| Iteration length | Maximum length          | Minimum length          |
| Missing values   | Filled with `undefined` | Not included            |
| Data loss        | Preserves all positions | Discards extra elements |
| Common use       | Data alignment          | Pairing matched records |

**Interview takeaway:** Use zip-longest when preserving every input position matters. Use zip-shortest when only complete pairs or rows are useful.

## **2. How would you implement zip using only&#x20;**`reduce()`**?**

We can use `reduce()` on the first array and build each row by reading the same index from the other arrays.

### **Implementation**

```javascript
function zipReduce(...arrays) {
    if (arrays.length === 0) return [];

    return arrays[0].reduce((result, _, index) => {
        const row = arrays.map(arr => arr[index]);

        result.push(row);

        return result;
    }, []);
}
```

Example:

```javascript
console.log(
    zipReduce(
        ['A', 'B'],
        [1, 2],
        [true, false]
    )
);
```

Output:

```javascript
[
    ['A', 1, true],
    ['B', 2, false]
]
```

**Important:** This is zip-shortest only if the first array is the shortest. Otherwise, missing values appear for shorter arrays.

For zip-longest, use the maximum-length array as the iteration source:

```javascript
function zipLongestReduce(...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    return Array.from(
        { length: maxLength }
    ).reduce((result, _, index) => {
        result.push(
            arrays.map(arr => arr[index])
        );

        return result;
    }, []);
}
```

### **Complexity**

- Time: O(k × L).
- Space: O(k × L) for the result.

Here, `k` is the number of arrays and `L` is the number of output rows.

## **3. How would you unzip arrays with unequal lengths while preserving indexes?**

This is an important distinction.

Consider:

```javascript
const input = [
    ['A', 1, true],
    ['B', 2],
    ['C']
];
```

We want to preserve the missing positions rather than simply collect existing values.

Expected output:

```javascript
[
    ['A', 'B', 'C'],
    [1, 2, undefined],
    [true, undefined, undefined]
]
```

### **Implementation**

```javascript
function unzipPreserveIndexes(arr) {
    const maxColumns = Math.max(
        0,
        ...arr.map(row => row.length)
    );

    const result = [];

    for (let col = 0; col < maxColumns; col++) {
        const column = [];

        for (let row = 0; row < arr.length; row++) {
            column.push(arr[row][col]);
        }

        result.push(column);
    }

    return result;
}
```

### **Dry run**

Input:

```javascript
[
    ['A', 1, true],
    ['B', 2],
    ['C']
]
```

| Input row | Column 0 | Column 1  | Column 2  |
| --------- | -------- | --------- | --------- |
| Row 1     | A        | 1         | true      |
| Row 2     | B        | 2         | undefined |
| Row 3     | C        | undefined | undefined |

The output contains three columns, each with three positions.

**Complexity:**

- Time: O(r × c).
- Space: O(r × c) for the output.

Here, `r` is the number of rows and `c` is the maximum row length.

## **4. How would you zip two arrays into an array of objects?**

Suppose we have two arrays:

```javascript
const names = ['Alice', 'Bob', 'Charlie'];
const ages = [25, 30, 28];
```

Expected output:

```javascript
[
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 28 }
]
```

### **Approach A – Using map()**

```javascript
function zipToObjects(names, ages) {
    return names.map((name, index) => ({
        name,
        age: ages[index]
    }));
}
```

This follows the length of `names`. If `ages` is shorter, missing ages become `undefined`.

### **Approach B – Generic keys and values**

```javascript
function zipToObjects(keys, ...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    return Array.from({ length: maxLength }, (_, index) => {
        const obj = {};

        for (let i = 0; i < keys.length; i++) {
            obj[keys[i]] = arrays[i]?.[index];
        }

        return obj;
    });
}
```

Usage:

```javascript
const result = zipToObjects(
    ['name', 'age', 'city'],
    ['Alice', 'Bob'],
    [25, 30],
    ['Pune', 'Mumbai']
);
```

Output:

```javascript
[
    { name: 'Alice', age: 25, city: 'Pune' },
    { name: 'Bob', age: 30, city: 'Mumbai' }
]
```

This implementation assumes one input array per key. If an array is missing for a key, its value is `undefined`.

**Complexity:** O(k × L) time and O(k × L) output space.

## **5. How would you convert an array of objects into an array of arrays?**

This is the reverse transformation.

Input:

```javascript
const users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 28 }
];
```

Expected output:

```javascript
[
    [1, 'Alice', 25],
    [2, 'Bob', 30],
    [3, 'Charlie', 28]
]
```

### **Approach A – Using map()**

```javascript
function objectsToArrays(users) {
    return users.map(user => [
        user.id,
        user.name,
        user.age
    ]);
}
```

### **Approach B – Dynamic keys**

```javascript
function objectsToArrays(users, keys) {
    return users.map(user =>
        keys.map(key => user[key])
    );
}
```

Usage:

```javascript
const result = objectsToArrays(users, [
    'id',
    'name',
    'age'
]);
```

Output:

```javascript
[
    [1, 'Alice', 25],
    [2, 'Bob', 30],
    [3, 'Charlie', 28]
]
```

### **Approach C – Convert to table data**

Sometimes we also need the column names:

```javascript
function objectsToTable(users, keys) {
    return {
        headers: keys,
        rows: users.map(user =>
            keys.map(key => user[key])
        )
    };
}
```

Usage:

```javascript
objectsToTable(users, ['id', 'name', 'age']);
```

Output:

```javascript
{
    headers: ['id', 'name', 'age'],
    rows: [
        [1, 'Alice', 25],
        [2, 'Bob', 30],
        [3, 'Charlie', 28]
    ]
}
```

**Real-world use cases:**

- Exporting API data to CSV.
- Preparing data for chart libraries.
- Transforming table data.
- Creating spreadsheet rows.

## **6. How would you handle duplicate keys in&#x20;**`zipObject()`**?**

Consider:

```javascript
const keys = ['name', 'age', 'name'];
const values = ['Alice', 25, 'Bob'];
```

What should happen to the duplicate `name` key?

With normal object assignment:

```javascript
function zipObject(keys, values) {
    const result = {};

    for (let i = 0; i < keys.length; i++) {
        result[keys[i]] = values[i];
    }

    return result;
}
```

Output:

```javascript
{
    name: 'Bob',
    age: 25
}
```

The last assignment overwrites the earlier value.

### **Alternative A – Keep the first value**

```javascript
function zipObjectFirst(keys, values) {
    const result = {};

    for (let i = 0; i < keys.length; i++) {
        if (!Object.hasOwn(result, keys[i])) {
            result[keys[i]] = values[i];
        }
    }

    return result;
}
```

Output:

```javascript
{
    name: 'Alice',
    age: 25
}
```

### **Alternative B – Collect all values**

```javascript
function zipObjectAll(keys, values) {
    const result = Object.create(null);

    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];

        if (!Object.hasOwn(result, key)) {
            result[key] = [];
        }

        result[key].push(values[i]);
    }

    return result;
}
```

Output:

```javascript
{
    name: ['Alice', 'Bob'],
    age: [25]
}
```

### **Comparison**

| Strategy          | Duplicate key behavior    |
| ----------------- | ------------------------- |
| Last wins         | Overwrites previous value |
| First wins        | Ignores later values      |
| Collect all       | Stores values in an array |
| Reject duplicates | Throws an error           |

**Senior-level takeaway:** Duplicate handling should be determined by the business requirement. Don't silently overwrite data if duplicate keys indicate invalid input.

## **7. What happens when you use&#x20;**`Object.fromEntries()`**&#x20;with duplicate keys?**

`Object.fromEntries()` creates an object from key-value pairs.

When duplicate keys occur, **the last value wins**.

Example:

```javascript
const entries = [
    ['name', 'Alice'],
    ['age', 25],
    ['name', 'Bob']
];

const result = Object.fromEntries(entries);

console.log(result);
```

Output:

```javascript
{
    name: 'Bob',
    age: 25
}
```

### **Why?**

JavaScript processes the entries in iteration order. Each assignment to an existing property replaces its value.

### **Alternative: Keep all duplicate values**

```javascript
function fromEntriesWithDuplicates(entries) {
    const result = Object.create(null);

    for (const [key, value] of entries) {
        if (!Object.hasOwn(result, key)) {
            result[key] = [];
        }

        result[key].push(value);
    }

    return result;
}
```

Example:

```javascript
fromEntriesWithDuplicates([
    ['name', 'Alice'],
    ['age', 25],
    ['name', 'Bob']
]);
```

Output:

```javascript
{
    name: ['Alice', 'Bob'],
    age: [25]
}
```

**Important:** `Object.fromEntries()` also accepts iterable entries, not just arrays.

```javascript
const map = new Map([
    ['name', 'Alice'],
    ['age', 25]
]);

console.log(Object.fromEntries(map));
```

Output:

```javascript
{
    name: 'Alice',
    age: 25
}
```

## **8. How do sparse arrays affect zip and unzip?**

A sparse array contains empty slots (holes), not necessarily explicit `undefined` values.

Example:

```javascript
const a = ['A', , 'C'];

console.log(a.length); // 3
console.log(1 in a);   // false
console.log(a[1]);     // undefined
```

There is an important distinction:

```javascript
const sparse = ['A', , 'C'];
const dense = ['A', undefined, 'C'];

console.log(1 in sparse); // false
console.log(1 in dense);  // true
```

Both return `undefined` when reading index 1, but their structures are different.

### **Sparse arrays during zip**

```javascript
function zip(a, b) {
    const result = [];

    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        result.push([a[i], b[i]]);
    }

    return result;
}

const a = ['A', , 'C'];
const b = [1, 2, 3];

console.log(zip(a, b));
```

Output:

```javascript
[
    ['A', 1],
    [undefined, 2],
    ['C', 3]
]
```

The indexed access reads a hole as `undefined`.

### **Sparse arrays during unzip**

```javascript
const input = [
    ['A', , 'C'],
    ['B', 2, 'D']
];
```

Using indexed access:

```javascript
function unzip(arr) {
    const columns = Math.max(
        0,
        ...arr.map(row => row.length)
    );

    const result = [];

    for (let col = 0; col < columns; col++) {
        const column = [];

        for (let row = 0; row < arr.length; row++) {
            column.push(arr[row][col]);
        }

        result.push(column);
    }

    return result;
}
```

Output:

```javascript
[
    ['A', 'B'],
    [undefined, 2],
    ['C', 'D']
]
```

The hole becomes an explicit `undefined` in the output.

### **Important JavaScript method differences**

| Method         | Behavior with holes           |
| -------------- | ----------------------------- |
| `map()`        | Skips holes                   |
| `forEach()`    | Skips holes                   |
| `reduce()`     | Skips holes                   |
| `Array.from()` | Converts holes to `undefined` |
| `for...of`     | Reads holes as `undefined`    |
| Indexed access | Reads holes as `undefined`    |

**Interview takeaway:** If positional alignment matters, use indexed access or `Array.from()`. Don't rely on `map()` or `forEach()` to visit every array index.

## **9. How would you implement zip using a generator?**

A generator produces zipped rows one at a time instead of allocating the complete output.

### **Zip-longest generator**

```javascript
function* zipGenerator(...arrays) {
    const maxLength = Math.max(
        0,
        ...arrays.map(arr => arr.length)
    );

    for (let i = 0; i < maxLength; i++) {
        yield arrays.map(arr => arr[i]);
    }
}
```

Usage:

```javascript
const generator = zipGenerator(
    ['A', 'B', 'C'],
    [1, 2],
    [true, false]
);

console.log(generator.next().value);
// ['A', 1, true]

console.log(generator.next().value);
// ['B', 2, false]

console.log(generator.next().value);
// ['C', undefined, undefined]
```

### **Zip-shortest generator**

```javascript
function* zipShortestGenerator(...arrays) {
    if (arrays.length === 0) return;

    const minLength = Math.min(
        ...arrays.map(arr => arr.length)
    );

    for (let i = 0; i < minLength; i++) {
        yield arrays.map(arr => arr[i]);
    }
}
```

### **Convert generator output into an array**

```javascript
const result = [
    ...zipGenerator(
        ['A', 'B'],
        [1, 2]
    )
];

console.log(result);
```

Output:

```javascript
[
    ['A', 1],
    ['B', 2]
]
```

### **When should you use generators?**

- Processing large datasets.
- Reading records in batches.
- Stopping when a particular condition is met.
- Avoiding allocation of a complete result array.

**Complexity:**

- Total time: O(k × L).
- Auxiliary space: O(k) per generated row, excluding the input arrays.
- The generator retains its iteration state rather than storing all output rows.

## **10. How would you zip large API datasets without allocating the entire result?**

This is a practical senior React and JavaScript scenario.

Imagine two API datasets:

```javascript
const userIds = [1, 2, 3, 4, 5];
const userNames = [
    'Alice',
    'Bob',
    'Charlie',
    'David',
    'Emma'
];
```

Suppose the datasets contain millions of records. Creating one huge zipped array could consume significant memory.

### **Approach A – Process records using a generator**

```javascript
function* zipGenerator(ids, names) {
    const length = Math.min(
        ids.length,
        names.length
    );

    for (let i = 0; i < length; i++) {
        yield {
            id: ids[i],
            name: names[i]
        };
    }
}
```

Process one record at a time:

```javascript
for (const user of zipGenerator(userIds, userNames)) {
    await saveUser(user);
}
```

Here, `saveUser()` represents an asynchronous processing function.

This avoids creating a complete zipped result array, although the two original arrays are still in memory.

### **Approach B – Process in batches**

If the processing function supports batches, this can improve throughput.

```javascript
async function processInBatches(ids, names, batchSize = 100) {
    const length = Math.min(ids.length, names.length);

    for (let i = 0; i < length; i += batchSize) {
        const batch = [];

        const end = Math.min(i + batchSize, length);

        for (let j = i; j < end; j++) {
            batch.push({
                id: ids[j],
                name: names[j]
            });
        }

        await saveBatch(batch);
    }
}
```

Benefits:

- Creates only a small batch at a time.
- Controls memory consumption.
- Can reduce the number of API/database calls.
- Waits for each batch before creating the next.

### **Approach C – Fetch paginated API data**

For very large datasets, the best solution is often to avoid downloading everything first.

```javascript
async function processAllUsers() {
    let page = 1;
    const pageSize = 100;

    while (true) {
        const response = await fetch(
            `/api/users?page=${page}&limit=${pageSize}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (data.users.length === 0) {
            break;
        }

        const batch = data.users.map(user => ({
            id: user.id,
            name: user.name
        }));

        await saveBatch(batch);

        if (!data.hasNextPage) {
            break;
        }

        page++;
    }
}
```

This assumes the API returns `users` and `hasNextPage`.

**Recommended data-processing flow**

**Paginated API**

Fetch a limited number of records

**Transform / Zip**

Combine corresponding fields

**Process Batch**

Save or process records

**Fetch Next Page**

Repeat until no records remain

### **Comparison**

| Approach         | Memory requirement          | Best use              |
| ---------------- | --------------------------- | --------------------- |
| Normal zip       | Entire output               | Small datasets        |
| Generator        | One output row at a time    | Sequential processing |
| Batch processing | One batch                   | Large datasets        |
| API pagination   | One fetched page plus batch | Very large API data   |

**Senior-level insight:** If two arrays come from separate API calls, don't automatically assume their indexes represent matching records. Verify that both datasets use the same ordering and pagination. When possible, join records using a stable ID rather than array position.

## **Final interview revision**

| Question | Key concept                                   |
| -------- | --------------------------------------------- |
| 1        | Longest vs shortest                           |
| 2        | Functional implementation with reduce         |
| 3        | Preserve positional alignment                 |
| 4        | Zip arrays into objects                       |
| 5        | Objects into arrays                           |
| 6        | Duplicate-key policies                        |
| 7        | Last duplicate wins in `Object.fromEntries()` |
| 8        | Sparse array semantics                        |
| 9        | Lazy iteration with generators                |
| 10       | Streaming, batching, and pagination           |

**My recommendation:** For a senior JavaScript interview, pay particular attention to Questions 3, 6, 8, and 10. They test more than syntax: they reveal whether you understand data integrity, JavaScript array behavior, and memory-efficient processing.
