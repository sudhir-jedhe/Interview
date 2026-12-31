***check-array-values-are-truthy.md***

Your article is a great explanation of how to truth-check values in JavaScript arrays using various methods such as `every`, `some`, and a few additional checks to ensure all or any of the values satisfy certain conditions. Let's walk through and expand upon these concepts with more examples and clarifications:

### 1. **Check if all values in an array are truthy**

You can use `Array.prototype.every()` combined with the `Boolean` function to check if all values in an array are truthy.

#### Example

```javascript
const all = (arr, fn = Boolean) => arr.every(fn);

console.log(all([4, 2, 3], x => x > 1)); // true
console.log(all([1, 2, 3])); // true
console.log(all([0, 2, 3])); // false (because 0 is falsy)
```

Here:

- `arr.every(fn)` checks if every element in the array passes the condition defined by the `fn` callback.
- `Boolean` is the default function that checks if each value is truthy. You can replace `Boolean` with any custom condition.

#### Additional Example

```javascript
console.log(all([1, 2, 3], x => x > 0)); // true
console.log(all([1, -2, 3], x => x > 0)); // false
```

### 2. **Check if any values in an array are truthy**

To check if at least one element in an array is truthy, you can use `Array.prototype.some()` with `Boolean` as the default function.

#### Example

```javascript
const any = (arr, fn = Boolean) => arr.some(fn);

console.log(any([0, 1, 2, 0], x => x >= 2)); // true
console.log(any([0, 0, 0])); // false (no truthy values)
```

Here:

- `arr.some(fn)` checks if at least one element in the array satisfies the condition.
- `Boolean` is the default callback, which checks if any value is truthy.

#### Additional Example

```javascript
console.log(any([0, '', null, 'hello'])); // true (because 'hello' is truthy)
console.log(any([false, 0, undefined, null])); // false (no truthy values)
```

### 3. **Check if all values in an array are falsy**

To check if **none** of the values in an array are truthy, you can use `Array.prototype.some()` with `Boolean` negated to check for falsy values.

#### Example

```javascript
const none = (arr, fn = Boolean) => !arr.some(fn);

console.log(none([0, 1, 3, 0], x => x == 2)); // true (because no element is equal to 2)
console.log(none([0, 0, 0])); // true (all values are falsy)
console.log(none([1, 2, 3])); // false (there are truthy values)
```

Here:

- `arr.some(fn)` checks if any value is truthy, and by negating it (`!`), you ensure it checks if none of the values are truthy.

#### Additional Example

```javascript
console.log(none([null, undefined, false])); // true (all are falsy)
console.log(none([null, true, false])); // false (because `true` is truthy)
```

### 4. **Check if all objects have a given property**

This is useful for validating objects in an array, ensuring that they all contain a particular property.

#### Example

```javascript
const truthCheckCollection = (collection, pre) =>
  collection.every(obj => obj[pre]);

console.log(truthCheckCollection(
  [
    { user: 'Tinky-Winky', sex: 'male' },
    { user: 'Dipsy', sex: 'male' },
  ],
  'sex'
)); // true
```

Here:

- `arr.every(fn)` checks if every object in the collection contains the property specified by `pre`.
- The callback function `obj => obj[pre]` checks if the property exists and is truthy (if you want to check the existence of the property, regardless of its truthy or falsy value, you can use `obj.hasOwnProperty(pre)` instead).

#### Additional Example

```javascript
console.log(truthCheckCollection(
  [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
  ],
  'age'
)); // true

console.log(truthCheckCollection(
  [
    { name: 'Alice', age: 25 },
    { name: 'Bob' }, // Missing 'age' property
  ],
  'age'
)); // false
```

### Summary

- **`every()`**: Use it when you want to check if **every element** in an array satisfies a condition (truthy or custom condition).
- **`some()`**: Use it when you want to check if **at least one element** in an array satisfies a condition (truthy or custom condition).
- **`!some()`**: Use it when you want to check if **none of the elements** in an array are truthy.
- **`truthCheckCollection()`**: Use it when you want to check if **all objects in an array** contain a specific property (and optionally whether the property value is truthy).

These techniques can be very powerful for array validation, data cleaning, and checks within arrays of various data types!

# **Cartesian Product – 10 Advanced JavaScript Interview Questions**

## **1. Why is the original&#x20;**`reduce()`**&#x20;implementation potentially O(mn²)?**

Original code:

```javascript
const crossProduct = (a, b) =>
    a.reduce(
        (acc, x) => [...acc, ...b.map(y => [x, y])],
        []
    );
```

Let:

- `n` = length of array `a`.
- `m` = length of array `b`.

For every element in `a`:

1. `b.map()` creates `m` pairs.
2. `[...acc]` copies all previously generated pairs.
3. The accumulator gets replaced with a new array.

Consider `a = [1, 2, 3]` and `b = ['a', 'b']`.

| Iteration | Existing pairs copied | New pairs |
| --------- | --------------------- | --------- |
| 1         | 0                     | 2         |
| 2         | 2                     | 2         |
| 3         | 4                     | 2         |

Total copying:

\\[ m(0+1+2+\cdots +(n-1)) \\]

\\[ =O(mn^2) \\]

The `map()` operations themselves take O(mn), but repeated accumulator copying dominates.

### **Optimized alternative**

```javascript
function crossProduct(a, b) {
    const result = [];

    for (const x of a) {
        for (const y of b) {
            result.push([x, y]);
        }
    }

    return result;
}
```

- Time: O(n × m).
- Output space: O(n × m).
- No repeated copying of the accumulated result.

**Interview takeaway:** Avoid spreading a growing accumulator inside `reduce()` when you can mutate a local accumulator that is not shared outside the function.

## **2. Why does the Cartesian product contain n × m combinations?**

Every element in the first array can pair with every element in the second array.

Example:

```javascript
const a = [1, 2, 3];
const b = ['A', 'B'];
```

**Combination count**

# **3**

# **×**

# **2**

# **=**

# **6**

3 choices from A, 2 choices from B

1

[1, A]

[1, B]

2

[2, A]

[2, B]

3

[3, A]

[3, B]

Mathematically:

\\[ |A\times B|=|A|\times|B| \\]

For example, if the first array has 100 elements and the second has 200 elements:

\\[ 100\times200=20,000 \\]

There are 20,000 pairs.

This assumes we count array positions, so duplicate values can produce duplicate pairs.

**Interview takeaway:** The number of output combinations determines the minimum time required to materialize the complete result.

## **3. How would you generate a Cartesian product of three or more arrays?**

Use a generalized approach.

Input:

```javascript
const arrays = [
    [1, 2],
    ['S', 'M'],
    ['Red', 'Blue']
];
```

Expected output:

```javascript
[
    [1, 'S', 'Red'],
    [1, 'S', 'Blue'],
    [1, 'M', 'Red'],
    [1, 'M', 'Blue'],
    [2, 'S', 'Red'],
    [2, 'S', 'Blue'],
    [2, 'M', 'Red'],
    [2, 'M', 'Blue']
]
```

### **Approach A – Using reduce()**

```javascript
function cartesianProduct(arrays) {
    return arrays.reduce(
        (result, currentArray) => {
            const next = [];

            for (const combination of result) {
                for (const value of currentArray) {
                    next.push([...combination, value]);
                }
            }

            return next;
        },
        [[]]
    );
}
```

Why start with `[[]]`?

It represents one empty combination. The first array extends it into single-element combinations, and each subsequent array extends those combinations.

### **Approach B – Recursive generator**

```javascript
function* cartesianProduct(arrays, index = 0, current = []) {
    if (index === arrays.length) {
        yield [...current];
        return;
    }

    for (const value of arrays[index]) {
        current.push(value);

        yield* cartesianProduct(
            arrays,
            index + 1,
            current
        );

        current.pop();
    }
}
```

Usage:

```javascript
const arrays = [
    [1, 2],
    ['S', 'M'],
    ['Red', 'Blue']
];

for (const combination of cartesianProduct(arrays)) {
    console.log(combination);
}
```

The generator creates combinations lazily instead of building the complete result.

### **Complexity**

For `k` arrays with lengths \\(n_1,n_2,\ldots,n_k\\):

\\[ N=n_1\times n_2\times\cdots\times n_k \\]

- Total generation time: O(k × N).
- Eager output space: O(k × N).
- Generator auxiliary space: O(k) for recursion and the current combination, excluding yielded results.

## **4. How would you avoid storing all combinations in memory?**

Use a **generator function** with `yield`.

A normal function creates and returns the complete result array. A generator produces one combination whenever the consumer requests the next value.

```javascript
function* crossProductGenerator(a, b) {
    for (const x of a) {
        for (const y of b) {
            yield [x, y];
        }
    }
}
```

Usage:

```javascript
const generator = crossProductGenerator(
    [1, 2, 3],
    ['A', 'B']
);

console.log(generator.next().value);
// [1, 'A']

console.log(generator.next().value);
// [1, 'B']

console.log(generator.next().value);
// [2, 'A']
```

You can also process combinations without retaining them:

```javascript
for (const pair of crossProductGenerator(
    [1, 2, 3],
    ['A', 'B']
)) {
    console.log(pair);
}
```

### **Eager versus lazy generation**

| Feature                              | Normal array        | Generator           |
| ------------------------------------ | ------------------- | ------------------- |
| Creates all combinations immediately | Yes                 | No                  |
| Stores all combinations              | Yes                 | No                  |
| Can stop early                       | Yes, after creation | Yes                 |
| Auxiliary space                      | O(n × m)            | O(1) for two arrays |
| Total generation time                | O(n × m)            | O(n × m)            |

**Real-world scenario:** If you need to examine millions of product configurations but only process them one at a time, a generator avoids allocating a massive result array.

## **5. How would you generate only the first 100 combinations?**

There are two good approaches.

### **Approach A – Generator with early stopping**

Reuse the generator from Question 4.

```javascript
function firstNCombinations(a, b, limit = 100) {
    const result = [];

    if (limit <= 0) return result;

    for (const pair of crossProductGenerator(a, b)) {
        result.push(pair);

        if (result.length === limit) {
            break;
        }
    }

    return result;
}
```

Usage:

```javascript
const result = firstNCombinations(
    [1, 2, 3, 4, 5],
    ['A', 'B', 'C'],
    5
);

console.log(result);
```

Output:

```javascript
[
    [1, 'A'],
    [1, 'B'],
    [1, 'C'],
    [2, 'A'],
    [2, 'B']
]
```

### **Approach B – Stop directly using nested loops**

```javascript
function firstNCombinations(a, b, limit = 100) {
    const result = [];

    if (limit <= 0) return result;

    for (const x of a) {
        for (const y of b) {
            result.push([x, y]);

            if (result.length === limit) {
                return result;
            }
        }
    }

    return result;
}
```

**Complexity:**

- Time: O(min(limit, n × m)).
- Space: O(min(limit, n × m)).

### **Senior-level consideration: Pagination**

If a UI requests combinations page by page, you can skip the first `offset` combinations and generate the next `pageSize` combinations.

For two arrays, the position of a combination can be calculated without generating preceding combinations:

```javascript
function getCombinationAt(a, b, index) {
    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= a.length * b.length ||
        b.length === 0
    ) {
        return undefined;
    }

    const i = Math.floor(index / b.length);
    const j = index % b.length;

    return [a[i], b[j]];
}
```

Example:

```javascript
const a = [1, 2, 3];
const b = ['A', 'B'];

console.log(getCombinationAt(a, b, 4));
// [3, 'A']
```

This is useful for random access and pagination.

## **6. How would you remove duplicate combinations?**

There are different interpretations of duplicates.

### **Approach A – Primitive values using Set**

For primitive values, we can create a unique key for each pair.

```javascript
function uniqueCrossProduct(a, b) {
    const result = [];
    const seen = new Set();

    for (const x of a) {
        for (const y of b) {
            const key = JSON.stringify([x, y]);

            if (!seen.has(key)) {
                seen.add(key);
                result.push([x, y]);
            }
        }
    }

    return result;
}
```

Example:

```javascript
const a = [1, 1, 2];
const b = ['A', 'A'];

console.log(uniqueCrossProduct(a, b));
```

Output:

```javascript
[
    [1, 'A'],
    [2, 'A']
]
```

### **Approach B – Deduplicate inputs first**

If both input arrays contain primitive values, another solution is:

```javascript
function uniqueCrossProduct(a, b) {
    const uniqueA = [...new Set(a)];
    const uniqueB = [...new Set(b)];

    const result = [];

    for (const x of uniqueA) {
        for (const y of uniqueB) {
            result.push([x, y]);
        }
    }

    return result;
}
```

This is usually more efficient because we avoid generating duplicate pairs in the first place.

### **Important: Object values**

`JSON.stringify()` is not a universal deep-equality solution.

It can behave unexpectedly with:

- Circular references.
- `undefined`, functions, and symbols.
- Different object property arrangements.
- Special objects such as Date, Map, and Set.

For objects, define what makes two values equivalent.

For example, if products are considered equal by ID:

```javascript
const key = `${x.id}:${y.id}`;
```

This assumes IDs cannot contain ambiguous separators; a structured encoding or nested Map is safer for arbitrary IDs.

**Interview takeaway:** Decide whether uniqueness means reference identity, primitive value equality, or equality by a business key before implementing deduplication.

## **7. How would you handle an empty array?**

For two arrays, if either array is empty, the Cartesian product is empty.

```javascript
crossProduct([], [1, 2]);
// []

crossProduct([1, 2], []);
// []
```

Why?

There is no element available from the empty array to form a pair.

### **Implementation**

```javascript
function crossProduct(a, b) {
    if (a.length === 0 || b.length === 0) {
        return [];
    }

    const result = [];

    for (const x of a) {
        for (const y of b) {
            result.push([x, y]);
        }
    }

    return result;
}
```

### **Important distinction: zero input arrays**

For a generalized Cartesian product, there is a mathematical convention:

```javascript
cartesianProduct([]);
// [[]]
```

This means there is exactly one combination containing no selected values.

But:

```javascript
cartesianProduct([[], [1, 2]]);
// []
```

Because the first input array has no possible choice.

This distinction is important when implementing generalized products using `reduce()` with `[[]]` as the initial accumulator.

## **8. How would you generate combinations from arrays of objects?**

The Cartesian product works with objects just as it works with numbers and strings.

Example:

```javascript
const sizes = [
    { id: 1, name: 'Small' },
    { id: 2, name: 'Medium' }
];

const colors = [
    { id: 10, name: 'Red' },
    { id: 20, name: 'Blue' }
];
```

### **Generate object combinations**

```javascript
function productVariants(sizes, colors) {
    const result = [];

    for (const size of sizes) {
        for (const color of colors) {
            result.push({
                size,
                color
            });
        }
    }

    return result;
}
```

Output:

```javascript
[
    {
        size: { id: 1, name: 'Small' },
        color: { id: 10, name: 'Red' }
    },
    {
        size: { id: 1, name: 'Small' },
        color: { id: 20, name: 'Blue' }
    },
    {
        size: { id: 2, name: 'Medium' },
        color: { id: 10, name: 'Red' }
    },
    {
        size: { id: 2, name: 'Medium' },
        color: { id: 20, name: 'Blue' }
    }
]
```

### **Generate combinations with three dimensions**

```javascript
function productVariants(sizes, colors, materials) {
    const result = [];

    for (const size of sizes) {
        for (const color of colors) {
            for (const material of materials) {
                result.push({
                    size,
                    color,
                    material
                });
            }
        }
    }

    return result;
}
```

### **Important React consideration**

These combinations hold references to the original objects.

If you mutate:

```javascript
sizes[0].name = 'Extra Small';
```

The corresponding combinations will also reflect that changed name.

For React applications, prefer immutable updates instead of mutating source objects.

## **9. How would you implement Cartesian product without map(), reduce(), or flatMap()?**

Use simple nested `for` loops.

```javascript
function crossProduct(a, b) {
    const result = [];

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
            const pair = [];

            pair.push(a[i]);
            pair.push(b[j]);

            result.push(pair);
        }
    }

    return result;
}
```

Example:

```javascript
console.log(crossProduct([1, 2], ['A', 'B']));
```

Output:

```javascript
[
    [1, 'A'],
    [1, 'B'],
    [2, 'A'],
    [2, 'B']
]
```

### **Alternative: Generalized implementation without array methods**

```javascript
function cartesianProduct(arrays) {
    let result = [[]];

    for (let i = 0; i < arrays.length; i++) {
        const nextResult = [];

        for (let j = 0; j < result.length; j++) {
            for (let k = 0; k < arrays[i].length; k++) {
                const combination = [];

                // Copy existing combination
                for (let x = 0; x < result[j].length; x++) {
                    combination.push(result[j][x]);
                }

                combination.push(arrays[i][k]);
                nextResult.push(combination);
            }
        }

        result = nextResult;
    }

    return result;
}
```

Example:

```javascript
console.log(cartesianProduct([
    [1, 2],
    ['A', 'B'],
    ['Red', 'Blue']
]));
```

This implementation uses only loops and `push()`.

**Complexity:** For `k` arrays and `N` total combinations:

- Time: O(k × N).
- Output space: O(k × N).

## **10. How would you optimize rendering 100,000 combinations in React?**

This is an important senior React interview scenario.

Imagine a product configuration page with:

- 100 sizes.
- 100 colors.
- 10 materials.

Total combinations:

\\[ 100\times100\times10=100,000 \\]

Rendering all 100,000 React elements simultaneously can cause:

- Expensive initial rendering.
- Large DOM size.
- Slow scrolling.
- Increased memory consumption.
- Sluggish interactions.

### **Solution 1 – Virtualization (recommended)**

Render only the visible items rather than all 100,000.

Libraries include:

- `react-window`
- `@tanstack/react-virtual`

Example using `@tanstack/react-virtual`:

```javascript
import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

function ProductList({ products }) {
    const parentRef = useRef(null);

    const virtualizer = useVirtualizer({
        count: products.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 50,
        overscan: 5
    });

    return (
        <div
            ref={parentRef}
            style={{
                height: '500px',
                overflow: 'auto'
            }}
        >
            <div
                style={{
                    height: `${virtualizer.getTotalSize()}px`,
                    position: 'relative'
                }}
            >
                {virtualizer.getVirtualItems().map(item => (
                    <div
                        key={products[item.index].id}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: `${item.size}px`,
                            transform: `translateY(${item.start}px)`
                        }}
                    >
                        {products[item.index].name}
                    </div>
                ))}
            </div>
        </div>
    );
}
```

This example assumes fixed-height rows of approximately 50 pixels.

**Virtualization concept**

Illustrative viewport showing a small visible section of a much larger list.

Items above viewport (not rendered)

**Product 101**

Visible

**Product 102**

Visible

**Product 103**

Visible

**Product 104**

Visible

**Product 105**

Visible

Remaining items (not rendered)

Only visible rows and a small overscan region need to be mounted.

### **Solution 2 – Pagination**

Instead of displaying all combinations:

```javascript
const pageSize = 50;

const startIndex = (currentPage - 1) * pageSize;

const visibleProducts = products.slice(
    startIndex,
    startIndex + pageSize
);
```

Pagination reduces the number of displayed elements.

For very large datasets, consider generating combinations on demand rather than creating the full 100,000-item array first.

### **Solution 3 – React.memo**

Memoize individual product rows when their props remain unchanged.

```javascript
const ProductRow = React.memo(function ProductRow({ product }) {
    return (
        <div>
            {product.name} - {product.price}
        </div>
    );
});
```

This can prevent unnecessary row re-renders when the parent renders again, provided the relevant props retain their references or values.

### **Solution 4 – useMemo**

Memoize expensive combination generation when its inputs have not changed.

```javascript
const combinations = React.useMemo(() => {
    return cartesianProduct([
        sizes,
        colors,
        materials
    ]);
}, [sizes, colors, materials]);
```

Important: `useMemo` avoids recalculation when dependencies are unchanged, but it does not reduce the cost of initially generating 100,000 combinations. It also retains the generated result in memory.

### **Recommended senior-level architecture**

| Technique             | Purpose                                     |
| --------------------- | ------------------------------------------- |
| Lazy generation       | Avoid creating all combinations immediately |
| Pagination            | Show a limited number of results            |
| Virtualization        | Render only visible rows                    |
| React.memo            | Avoid unnecessary child rendering           |
| useMemo               | Avoid unnecessary recalculation             |
| Server-side filtering | Reduce data transferred to the client       |
| Stable keys           | Preserve correct component identity         |

**Best practical combination:** Generate or fetch only the required page, apply filtering before rendering, and use virtualization if the displayed result set is still large.

## **Final interview revision**

| Question                      | Main concept                        |
| ----------------------------- | ----------------------------------- |
| 1. Original reduce complexity | Repeated accumulator copying        |
| 2. Number of combinations     | Multiplication principle            |
| 3. Three or more arrays       | Generalized Cartesian product       |
| 4. Avoid memory allocation    | Generator and lazy evaluation       |
| 5. First 100 combinations     | Early termination                   |
| 6. Remove duplicates          | Set and equality semantics          |
| 7. Empty arrays               | Empty product rules                 |
| 8. Arrays of objects          | Object references and business keys |
| 9. No array methods           | Nested loops                        |
| 10. React performance         | Virtualization and memoization      |

**Important distinction for interviews:** Cartesian product generates every possible combination. It is different from a mathematical combination problem where order may not matter and elements may be selected without replacement.x
