***cartesian-product-of-arrays.md***

Cartesian product of two JavaScript arrays

The Cartesian product or cross product of two arrays is a new array that contains every possible pair of elements from the two arrays. This can be useful in many mathematical and programming scenarios.

In order to calculate the Cartesian product of two arrays, you can use Array.prototype.reduce() on the first array and Array.prototype.map() on the second array to create each possible pair. Then, you can use the spread operator (...) to concatenate the pairs into a single array.

```js
const crossProduct = (a, b) =>
  a.reduce((acc, x) => [...acc, ...b.map(y => [x, y])], []);

crossProduct([1, 2], ['a', 'b']);
// [[1, 'a'], [1, 'b'], [2, 'a'], [2, 'b']]

```

The **Cartesian product** (or **cross product**) of two arrays is a set of all possible pairs, where each pair consists of one element from the first array and one from the second array.

In JavaScript, you can compute the Cartesian product using a combination of `Array.prototype.reduce()` and `Array.prototype.map()`.

### Explanation of the Code

```javascript
const crossProduct = (a, b) =>
  a.reduce((acc, x) => [...acc, ...b.map(y => [x, y])], []);
```

### Breakdown

- **`a.reduce()`**: This method is used to iterate over each element of array `a` (let's call this `x`).
- **`b.map()`**: For each element `x` of `a`, we map through every element `y` of array `b` to create a pair `[x, y]`.
- **`[x, y]`**: This creates a pair of the form `(x, y)` where `x` is from array `a` and `y` is from array `b`.
- **`acc`**: This is the accumulator that stores the running result of the Cartesian product. It starts as an empty array `[]`.
- **`...` spread operator**: The spread operator is used to concatenate the result of the current step (`b.map(y => [x, y])`) with the accumulator `acc`. This ensures that all pairs from each iteration are added to the result.

### Example 1

```javascript
const result = crossProduct([1, 2], ['a', 'b']);
console.log(result);
```

**Output:**

```javascript
[[1, 'a'], [1, 'b'], [2, 'a'], [2, 'b']]
```

In this example, the Cartesian product of the two arrays `[1, 2]` and `['a', 'b']` generates all combinations of these two arrays, forming four pairs:

- `[1, 'a']`
- `[1, 'b']`
- `[2, 'a']`
- `[2, 'b']`

### Example 2

```javascript
const result2 = crossProduct([3, 4], [5, 6, 7]);
console.log(result2);
```

**Output:**

```javascript
[[3, 5], [3, 6], [3, 7], [4, 5], [4, 6], [4, 7]]
```

Here, the Cartesian product of `[3, 4]` and `[5, 6, 7]` produces six pairs:

- `[3, 5]`
- `[3, 6]`
- `[3, 7]`
- `[4, 5]`
- `[4, 6]`
- `[4, 7]`

### Efficiency Considerations

- **Time Complexity**: O(n * m), where `n` is the length of array `a` and `m` is the length of array `b`. Each element from `a` is paired with every element from `b`, so the time complexity is proportional to the product of the two array lengths.
- **Space Complexity**: O(n * m), since the resulting array stores all the pairs.

### Alternative with `for` Loops

For better readability and to avoid creating intermediate arrays during each iteration, you can also compute the Cartesian product using `for` loops:

```javascript
const crossProduct = (a, b) => {
  const result = [];
  for (let x of a) {
    for (let y of b) {
      result.push([x, y]);
    }
  }
  return result;
};
```

This approach avoids the overhead of using `reduce()` and `map()`, which can be more performant for larger arrays. However, the time and space complexities remain the same as in the original approach.

### Conclusion

The Cartesian product is a useful concept in many problems, and you can compute it in JavaScript with concise and efficient methods using `reduce()` and `map()`, or using simple nested `for` loops for potentially better performance and readability.

Cartesian Product of Arrays – JavaScript Interview Explanation
Your implementation is logically correct. It generates every possible pair by combining one element from array a with every element from array b.

However, there is an important performance improvement: avoid repeatedly spreading the accumulator inside reduce().

Let's review the approaches and their practical use cases.

1. Understand the problem
The Cartesian product of two arrays means:

- Take one element from the first array.
- Combine it with every element from the second array.
- Repeat for every element in the first array.
Example:
const a = [1, 2];
const b = ['a', 'b'];

All possible combinations
Array A
1, 2

Array B
a, b

Cartesian product
1
a
[1, 'a']

1
b
[1, 'b']

2
a
[2, 'a']

2
b
[2, 'b']

Expected output:
[
    [1, 'a'],
    [1, 'b'],
    [2, 'a'],
    [2, 'b']
]

The number of combinations is:
\[
ResultSize=n\times m
\]

Where n and m are the lengths of the two arrays.
2. Approach 1 – Using reduce() and map()
Your original implementation:
const crossProduct = (a, b) =>
    a.reduce(
        (acc, x) => [
            ...acc,
            ...b.map(y => [x, y])
        ],
        []
    );

How it works
For each element of a, map() creates pairs with every element of b.

For example:

First iteration:
x = 1;

b.map(y => [x, y]);

// [[1, 'a'], [1, 'b']]

Second iteration:
x = 2;

// [[2, 'a'], [2, 'b']]

The reduce() accumulator combines the results.
Performance concern
This part:
[...acc, ...b.map(y => [x, y])]

creates a new accumulator array during every iteration and copies all previously generated results.

The total copying can take:
\[
O(mn^2)
\]

for n elements in a and m elements in b, rather than the optimal O(nm).

The output itself still contains O(nm) pairs.
3. Approach 2 – Nested for loops (recommended)
This is the simplest and most efficient eager implementation.
function crossProduct(a, b) {
    const result = [];

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
            result.push([a[i], b[j]]);
        }
    }

    return result;
}

Example:
console.log(
    crossProduct([1, 2], ['a', 'b'])
);

Output:
[
    [1, 'a'],
    [1, 'b'],
    [2, 'a'],
    [2, 'b']
]

Dry run
Outer loop Inner loop Generated pair
1 a [1, 'a']
1 b [1, 'b']
2 a [2, 'a']
2 b [2, 'b']
Complexity:

- Time: O(n × m).
- Space: O(n × m) for the result.
This is asymptotically optimal when returning every pair because the output itself has n × m elements.

1. Approach 3 – Using flatMap() and map()
flatMap() maps each element and flattens the resulting arrays by one level.
function crossProduct(a, b) {
    return a.flatMap(x =>
        b.map(y => [x, y])
    );
}

Example:
crossProduct([1, 2], ['a', 'b']);

Output:
[
    [1, 'a'],
    [1, 'b'],
    [2, 'a'],
    [2, 'b']
]

Why does flatMap() work?

map() alone creates nested arrays:
[
    [[1, 'a'], [1, 'b']],
    [[2, 'a'], [2, 'b']]
]

flatMap() flattens one level:
[
    [1, 'a'],
    [1, 'b'],
    [2, 'a'],
    [2, 'b']
]

Complexity: O(n × m) time and O(n × m) output space.

This is concise and readable, but nested loops are often easier to debug and reason about.
5. Approach 4 – Using recursion
Recursion is useful when you want to generalize Cartesian products to multiple arrays.

For two arrays:
function crossProductRecursive(a, b) {
    const result = [];

    function helper(index, current) {
        if (index === a.length) {
            result.push(current);
            return;
        }

        for (const value of b) {
            helper(index + 1, [...current, value]);
        }
    }

    // This particular helper generates selections
    // from repeated copies of b, not a × b.
}

For the actual two-array problem, a recursive helper can instead iterate through both dimensions:
function crossProductRecursive(a, b) {
    const result = [];

    function helper(i, j) {
        if (i >= a.length) return;

        if (j >= b.length) {
            helper(i + 1, 0);
            return;
        }

        result.push([a[i], b[j]]);
        helper(i, j + 1);
    }

    helper(0, 0);
    return result;
}

This produces the same result as nested loops.

Complexity:

- Time: O(n × m).
- Output space: O(n × m).
- Call stack: O(n × m) in this particular implementation because it makes one recursive call per pair.
For this problem, nested loops are preferable because recursion adds overhead without providing a benefit.

1. Cartesian product of more than two arrays
This is a common senior-level follow-up.

Suppose we have:
const arrays = [
    [1, 2],
    ['S', 'M'],
    ['Red', 'Blue']
];

Expected output:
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

Approach A – Using reduce()
function cartesianProduct(arrays) {
    return arrays.reduce(
        (result, currentArray) =>
            result.flatMap(existing =>
                currentArray.map(value => [
                    ...existing,
                    value
                ])
            ),
        [[]]
    );
}

Example:
console.log(cartesianProduct([
    [1, 2],
    ['S', 'M'],
    ['Red', 'Blue']
]));

The initial value [[]] is important. It represents one empty combination, which can be extended with the first array.
Approach B – Using nested iteration with reduce()
function cartesianProduct(arrays) {
    let result = [[]];

    for (const currentArray of arrays) {
        const nextResult = [];

        for (const combination of result) {
            for (const value of currentArray) {
                nextResult.push([
                    ...combination,
                    value
                ]);
            }
        }

        result = nextResult;
    }

    return result;
}

Complexity: If there are k arrays with lengths \(n_1,n_2,\ldots,n_k\), the output contains:
\[
N=\prod_{i=1}^{k}n_i
\]

combinations.

Time and output space are at least O(N × k), because every combination contains k values.
7. Approach 6 – Generator for memory-efficient processing
What if the arrays contain thousands of elements and we don't want to store every combination in memory?

Use a generator.
function* cartesianProductGenerator(a, b) {
    for (const x of a) {
        for (const y of b) {
            yield [x, y];
        }
    }
}

Example:
const combinations =
    cartesianProductGenerator([1, 2], ['a', 'b']);

for (const pair of combinations) {
    console.log(pair);
}

Output:
[1, 'a']
[1, 'b']
[2, 'a']
[2, 'b']

You can stop processing early:
for (const pair of cartesianProductGenerator(
    [1, 2, 3],
    ['a', 'b', 'c']
)) {
    console.log(pair);

    if (pair[0] === 2 && pair[1] === 'a') {
        break;
    }
}

Unlike the eager approaches, the generator does not create the complete result array.

- Time to generate all pairs: O(n × m).
- Auxiliary space: O(1), excluding each yielded pair.
- Useful when you need only some combinations or want to process them one at a time.

1. Important edge cases
Input Expected result
crossProduct([], [1, 2]) []
crossProduct([1, 2], []) []
crossProduct([1], ['a']) [[1, 'a']]
crossProduct([1, 1], ['a']) [[1, 'a'], [1, 'a']]
crossProduct([null], [undefined]) [[null, undefined]]
Duplicate values
Cartesian product preserves duplicates because it combines array positions, not unique values.
crossProduct([1, 1], ['a']);

// [[1, 'a'], [1, 'a']]

If you need unique combinations, deduplication is a separate requirement.
Object references
const a = [{ id: 1 }];
const b = ['Red', 'Blue'];

const result = crossProduct(a, b);

The generated pairs contain references to the original object. The Cartesian product does not deep-clone objects.
Empty arrays and multiple arrays
For two arrays, if either input is empty, the result is empty.

For the generalized product of zero arrays, the mathematical convention is [[]], representing one empty combination. The reduce() implementation above follows that convention.
9. Real-world React scenario
Imagine an e-commerce application where customers select:

- Product size: Small, Medium, Large.
- Product color: Red, Blue.
- Delivery type: Standard, Express.
You need to generate every possible product configuration.
const sizes = ['S', 'M', 'L'];
const colors = ['Red', 'Blue'];
const deliveryTypes = ['Standard', 'Express'];

const combinations = cartesianProduct([
    sizes,
    colors,
    deliveryTypes
]);

console.log(combinations.length); // 12

Each combination can be converted into a product configuration:
const configurations = combinations.map(
    ([size, color, deliveryType], index) => ({
        id: index + 1,
        size,
        color,
        deliveryType
    })
);

This can be used for:

- Product variant generation.
- Filter combinations.
- Test data generation.
- Dynamic form options.
- Configuration management.
Senior-level consideration: Cartesian products can grow exponentially when adding more dimensions. Avoid rendering thousands of combinations at once. Use pagination, filtering, virtualization, or lazy generation.

1. Interview comparison
Approach Time Additional space Best use
reduce() + spread O(mn²) O(mn) Learning functional methods
Nested loops O(nm) O(nm) output Recommended
flatMap() + map() O(nm) O(nm) Concise implementation
Recursion O(nm) O(nm) output + stack Learning recursion
Generator O(nm) total O(1) auxiliary Lazy processing
2. Advanced interview questions
3. Why is the original reduce() implementation potentially O(mn²)?
4. Why does the Cartesian product contain n × m combinations?
5. How would you generate a Cartesian product of three or more arrays?
6. How would you avoid storing all combinations in memory?
7. How would you generate only the first 100 combinations?
8. How would you remove duplicate combinations?
9. How would you handle an empty array?
10. How would you generate combinations from arrays of objects?
11. How would you implement Cartesian product without map, reduce, or flatMap?
12. How would you optimize rendering 100,000 combinations in React?
My recommendation for interviews: Start with nested loops to explain the algorithm, then demonstrate flatMap() as a functional alternative and a generator for memory-efficient processing. The key insight is that generating all combinations already requires O(n × m) output work.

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

**Important distinction for interviews:** Cartesian product generates every possible combination. It is different from a mathematical combination problem where order may not matter and elements may be selected without replacement.
