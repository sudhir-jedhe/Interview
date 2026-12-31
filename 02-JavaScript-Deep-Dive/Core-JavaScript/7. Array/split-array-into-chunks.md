***split-array-into-chunks.md***

The code examples provided demonstrate various methods for splitting an array or iterable into chunks, using different approaches based on chunk size or number of chunks. Let's break down each approach in detail:

### 1. **Splitting an Array into Chunks of a Given Size**

This method divides an array into chunks of a specified size. If the array cannot be evenly divided, the last chunk will contain the remaining elements.

```javascript
const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
    arr.slice(i * size, i * size + size)
  );

console.log(chunk([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
```

- **Explanation**:
  - `Math.ceil(arr.length / size)` determines how many chunks are needed by dividing the array's length by the chunk size and rounding up.
  - `Array.from()` creates an array with the number of chunks, and each chunk is filled by slicing the original array.

### 2. **Splitting an Array into a Given Number of Chunks**

This method divides an array into a specified number of chunks. The size of each chunk is dynamically calculated.

```javascript
const chunkIntoN = (arr, n) => {
  const size = Math.ceil(arr.length / n);
  return Array.from({ length: n }, (v, i) =>
    arr.slice(i * size, i * size + size)
  );
};

console.log(chunkIntoN([1, 2, 3, 4, 5, 6, 7], 4)); // [[1, 2], [3, 4], [5, 6], [7]]
```

- **Explanation**:
  - `Math.ceil(arr.length / n)` calculates the size of each chunk when you want `n` chunks in total.
  - `Array.from()` creates the chunks and `arr.slice()` is used to extract them.

### 3. **Splitting an Array with a Minimum Chunk Size**

This method ensures that the last chunk has at least a minimum size. If the remainder of the array can't form a chunk of the specified size, it ensures that the remaining elements are added to the last chunk if they are smaller than the minimum chunk size.

```javascript
const chunkWithMinSize = (arr, chunkSize, minChunkSize = 0) => {
  const remainder = arr.length % chunkSize;
  const isLastChunkTooSmall = remainder < minChunkSize;
  const totalChunks = isLastChunkTooSmall
    ? Math.floor(arr.length / chunkSize)
    : Math.ceil(arr.length / chunkSize);

  return Array.from({ length: totalChunks }, (_, i) => {
    const chunk = arr.slice(i * chunkSize, i * chunkSize + chunkSize);
    if (i === totalChunks - 1 && isLastChunkTooSmall)
      chunk.push(...arr.slice(-remainder)); // Add the remaining elements to the last chunk
    return chunk;
  });
};

const x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
console.log(chunkWithMinSize(x, 5, 3)); // [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11]]
console.log(chunkWithMinSize(x, 4, 2)); // [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11]]
```

- **Explanation**:
  - The method checks if the last chunk will be too small by comparing the remainder (`arr.length % chunkSize`) with the `minChunkSize`.
  - If the remainder is smaller than `minChunkSize`, it combines the remaining elements into the last chunk.

### 4. **Splitting an Iterable into Chunks of a Given Size (Generator Function)**

This method works for any iterable (like a Set, Map, or even a string) and uses a generator function to yield chunks of the iterable.

```javascript
const chunkify = function* (itr, size) {
  let chunk = [];
  for (const v of itr) {
    chunk.push(v);
    if (chunk.length === size) {
      yield chunk; // Yield chunk when it reaches the specified size
      chunk = []; // Reset the chunk for the next set of values
    }
  }
  if (chunk.length) yield chunk; // Yield any remaining elements
};

const x = new Set([1, 2, 1, 3, 4, 1, 2, 5]);
console.log([...chunkify(x, 2)]); // [[1, 2], [3, 4], [5]]
```

- **Explanation**:
  - This function works by creating a generator `chunkify` that pushes values into a `chunk` array until it reaches the specified size.
  - The generator `yield`s the chunk whenever it reaches the specified size, and if there are remaining values after the loop, it yields them as the final chunk.

### Summary of Methods

- **`chunk(arr, size)`**: Splits an array into chunks of a specified size.
- **`chunkIntoN(arr, n)`**: Splits an array into `n` chunks, calculating the size of each chunk.
- **`chunkWithMinSize(arr, chunkSize, minChunkSize)`**: Splits an array into chunks with the option of ensuring the last chunk is at least a minimum size.
- **`chunkify(itr, size)`**: Splits an iterable (e.g., Set, Map) into chunks using a generator function.

### Key Points

- **Array Slicing**: `arr.slice(start, end)` is used to extract chunks of the array.
- **Math Methods**: `Math.ceil()` is used to round up for an uneven distribution, ensuring that chunks are distributed correctly.
- **Generator Functions**: `function*` is used to handle iterables like Sets or Maps, where you don't know the length in advance.

# `split-array-into-chunks.md`**&#x20;— Four Ways to Split Arrays and Iterables**

Your notes cover four useful chunking patterns. The first, second, and fourth approaches are conceptually correct, but there are important edge cases in the second and third implementations.

The biggest distinction to understand for a senior JavaScript interview is:

1. **Chunk by size:** Every chunk contains at most a fixed number of elements.
2. **Chunk into N groups:** Divide the elements into a specified number of groups as evenly as possible.
3. **Minimum chunk size:** Avoid creating an undersized final chunk.
4. **Chunk an iterable:** Process values lazily without requiring an array.

Let's correct each implementation and compare the alternatives.

## **1. Split an array into chunks of a given size**

Your original implementation:

```javascript
const chunk = (arr, size) =>
    Array.from(
        { length: Math.ceil(arr.length / size) },
        (_, i) => arr.slice(i * size, i * size + size)
    );
```

This works for positive integer sizes, but it needs input validation.

**Recommended implementation:**

```javascript
function chunk(arr, size) {
    if (!Array.isArray(arr) || !Number.isInteger(size) || size <= 0) {
        throw new Error("Invalid input");
    }

    const result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }

    return result;
}

console.log(chunk([1, 2, 3, 4, 5], 2));

// [[1, 2], [3, 4], [5]]
```

### **Alternative: Using Array.from()**

```javascript
function chunk(arr, size) {
    if (!Array.isArray(arr) || !Number.isInteger(size) || size <= 0) {
        throw new Error("Invalid input");
    }

    const count = Math.ceil(arr.length / size);

    return Array.from({ length: count }, (_, i) => {
        const start = i * size;
        return arr.slice(start, start + size);
    });
}
```

### **Alternative: Using reduce()**

```javascript
function chunk(arr, size) {
    if (!Array.isArray(arr) || !Number.isInteger(size) || size <= 0) {
        throw new Error("Invalid input");
    }

    return arr.reduce((result, value, index) => {
        const groupIndex = Math.floor(index / size);

        if (!result[groupIndex]) {
            result[groupIndex] = [];
        }

        result[groupIndex].push(value);

        return result;
    }, []);
}
```

All three approaches take O(n) time and O(n) output space.

## **2. Split an array into exactly N chunks**

Your original implementation:

```javascript
const chunkIntoN = (arr, n) => {
    const size = Math.ceil(arr.length / n);

    return Array.from({ length: n }, (_, i) =>
        arr.slice(i * size, i * size + size)
    );
};
```

There is an important issue here.

Using `Math.ceil()` for chunk size does not always distribute elements evenly.

For example:

```javascript
chunkIntoN([1, 2, 3, 4, 5, 6, 7], 4);
```

Your implementation produces:

```javascript
[
    [1, 2],
    [3, 4],
    [5, 6],
    [7]
]
```

This is valid, but the best-balanced distribution is also:

```javascript
[
    [1, 2],
    [3, 4],
    [5, 6],
    [7]
]
```

Now consider 10 elements and 4 groups.

The original approach produces:

```javascript
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [10]
]
```

A more balanced distribution is:

```javascript
[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8],
    [9, 10]
]
```

### **Recommended implementation: Quotient and remainder**

```javascript
function chunkIntoN(arr, n) {
    if (!Array.isArray(arr) || !Number.isInteger(n) || n <= 0) {
        throw new Error("Invalid input");
    }

    const result = [];

    const baseSize = Math.floor(arr.length / n);
    const remainder = arr.length % n;

    let start = 0;

    for (let i = 0; i < n; i++) {
        const currentSize = baseSize + (i < remainder ? 1 : 0);

        result.push(arr.slice(start, start + currentSize));

        start += currentSize;
    }

    return result;
}

console.log(chunkIntoN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4));

// [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8],
//   [9, 10]
// ]
```

**How it works:**

- `baseSize` calculates the minimum number of elements per group.
- `remainder` calculates how many extra elements must be distributed.
- The first `remainder` groups receive one additional element.

If `n` is greater than the number of elements, this implementation returns some empty groups. If exactly N nonempty groups are required, reject `n > arr.length` when the array is nonempty.

## **3. Split an array with a minimum final chunk size**

Your third implementation has an important bug:

```javascript
arr.slice(-remainder)
```

When `remainder` is `0`, `-0` is still `0`, so:

```javascript
arr.slice(-0)
```

returns the entire array.

For example, an array of 10 elements with `chunkSize = 5` can produce incorrect output.

There is another issue: if the array is shorter than `chunkSize`, `Math.floor(arr.length / chunkSize)` becomes zero, and your implementation can return an empty result, losing all elements.

### **Corrected implementation**

The intended behavior is to merge an undersized final chunk into the preceding chunk.

```javascript
function chunkWithMinSize(arr, chunkSize, minChunkSize = 0) {
    if (
        !Array.isArray(arr) ||
        !Number.isInteger(chunkSize) ||
        chunkSize <= 0 ||
        !Number.isInteger(minChunkSize) ||
        minChunkSize < 0 ||
        minChunkSize > chunkSize
    ) {
        throw new Error("Invalid input");
    }

    if (arr.length === 0) {
        return [];
    }

    const result = [];

    for (let i = 0; i < arr.length; i += chunkSize) {
        result.push(arr.slice(i, i + chunkSize));
    }

    const last = result[result.length - 1];

    if (result.length > 1 && last.length < minChunkSize) {
        result[result.length - 2].push(...last);
        result.pop();
    }

    return result;
}
```

### **Test cases**

```javascript
const x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

console.log(chunkWithMinSize(x, 5, 3));
// [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11]]

console.log(chunkWithMinSize(x, 4, 2));
// [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11]]

console.log(chunkWithMinSize([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5, 2));
// [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]]

console.log(chunkWithMinSize([1, 2], 5, 3));
// [[1, 2]]
```

**Important design consideration:** When the entire input is smaller than `minChunkSize`, there is no way to satisfy the minimum without inventing elements. This implementation preserves all input values and returns one smaller group.

Also, the preceding chunk can become larger than `chunkSize` after merging. That is intentional in this interpretation of the requirement.

## **4. Split any iterable using a generator**

Your fourth approach is particularly useful because it works with more than arrays.

Your original implementation is correct for positive integer sizes, but should validate the inputs.

### **Improved implementation**

```javascript
function* chunkify(iterable, size) {
    if (
        iterable == null ||
        typeof iterable[Symbol.iterator] !== "function" ||
        !Number.isInteger(size) ||
        size <= 0
    ) {
        throw new Error("Invalid iterable or chunk size");
    }

    let chunk = [];

    for (const value of iterable) {
        chunk.push(value);

        if (chunk.length === size) {
            yield chunk;
            chunk = [];
        }
    }

    if (chunk.length > 0) {
        yield chunk;
    }
}
```

### **Example 1: Array**

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log([...chunkify(numbers, 2)]);

// [[1, 2], [3, 4], [5]]
```

### **Example 2: Set**

```javascript
const values = new Set([1, 2, 1, 3, 4, 5]);

console.log([...chunkify(values, 2)]);

// [[1, 2], [3, 4], [5]]
```

A `Set` removes duplicate values before chunking.

### **Example 3: String**

```javascript
console.log([...chunkify("JAVASCRIPT", 3)]);

// [
//   ["J", "A", "V"],
//   ["A", "S", "C"],
//   ["R", "I", "P"],
//   ["T"]
// ]
```

Strings are iterated by Unicode code points, not necessarily by user-perceived characters.

### **Example 4: Map**

```javascript
const users = new Map([
    ["user1", "Sudhir"],
    ["user2", "Alex"],
    ["user3", "John"]
]);

console.log([...chunkify(users, 2)]);

// [
//   [["user1", "Sudhir"], ["user2", "Alex"]],
//   [["user3", "John"]]
// ]
```

A `Map` iterator yields key-value pairs.

### **Why use a generator?**

A normal chunk function builds all groups immediately:

```javascript
const result = chunk(numbers, 2);
```

A generator produces a group when the consumer requests it:

```javascript
const iterator = chunkify(numbers, 2);

console.log(iterator.next().value);
// [1, 2]

console.log(iterator.next().value);
// [3, 4]
```

This is called **lazy evaluation**.

One important distinction: using `[...chunkify(largeIterable, size)]` materializes all the chunks, so it removes much of the memory advantage. Process each yielded group before requesting the next one.

## **5. Comparison of all four approaches**

| Requirement               | Best approach                | Time         |
| ------------------------- | ---------------------------- | ------------ |
| Fixed chunk size          | `for` + `slice()`            | O(n)         |
| Exactly N balanced groups | Quotient + remainder         | O(n + N)     |
| Minimum final chunk size  | Merge undersized final group | O(n)         |
| Any iterable              | Generator                    | O(n) overall |

Space complexity:

- Array chunking: O(n) for all output chunks.
- Generator chunking: O(k) additional memory for the current chunk, excluding what the consumer retains.
- Balanced grouping: O(n) for output plus O(N) group containers.

## **6. Dry run: Splitting into N balanced groups**

Input:

```javascript
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const n = 4;
```

Calculate:

\\[ baseSize = \lfloor 10/4 \rfloor = 2 \\]

\\[ remainder = 10 \bmod 4 = 2 \\]

The first two groups get one extra element.

| Group | Elements    | Size |
| ----- | ----------- | ---- |
| 1     | `[1, 2, 3]` | 3    |
| 2     | `[4, 5, 6]` | 3    |
| 3     | `[7, 8]`    | 2    |
| 4     | `[9, 10]`   | 2    |

**Balanced group distribution**

**Group 1**\
`1 · 2 · 3`

3 items

**Group 2**\
`4 · 5 · 6`

3 items

**Group 3**\
`7 · 8`

2 items

**Group 4**\
`9 · 10`

2 items

**Maximum size difference: 1**

## **7. Real-world scenarios**

**Scenario 1: API bulk requests**

Suppose you have 1,000 records and the backend accepts only 100 records per request.

```javascript
for (const batch of chunkify(records, 100)) {
    await sendBatchToAPI(batch);
}
```

**Scenario 2: React product grid**

Display products in rows of four:

```javascript
function ProductGrid({ products }) {
    const rows = chunk(products, 4);

    return (
        <div>
            {rows.map((row, index) => (
                <div key={index} className="product-row">
                    {row.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ))}
        </div>
    );
}
```

**Scenario 3: Parallel processing**

Process batches concurrently, but limit the number of active requests. Chunking alone does not control concurrency; use a worker pool or concurrency limiter.

**Scenario 4: Stream processing**

Read values from a stream and yield batches as they arrive, without loading the entire dataset into memory.

## **8. Important edge cases**

| Scenario                            | Expected behavior             |
| ----------------------------------- | ----------------------------- |
| Empty array                         | `[]`                          |
| Chunk size is zero                  | Reject                        |
| Negative chunk size                 | Reject                        |
| Decimal chunk size                  | Reject                        |
| Chunk size larger than array        | One group                     |
| N larger than array length          | N groups, some empty          |
| Minimum size larger than chunk size | Reject                        |
| Exact division                      | No extra or empty final group |
| String iterable                     | Groups of code points         |
| Empty generator input               | Yields nothing                |

## **9. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is the difference between chunk size and number of chunks?

Chunk size specifies the maximum elements in each group. Number of chunks specifies how many groups should be created.

2.Why do we use Math.ceil() when calculating chunk count?

Because a remaining partial chunk still requires a separate group.

3.Why is Math.floor() used when splitting into N balanced groups?

It calculates the minimum group size. The remainder is then distributed across the first groups.

4.What is the difference between slice() and splice()?

slice() creates a shallow copy without modifying the original. splice() modifies the array.

5.What is a generator function?

A function declared with function\* that can pause execution with yield and resume when the consumer requests another value.

6.What is lazy evaluation?

Values are produced only when requested instead of computing the complete result immediately.

7.Can generators process infinite iterables?

Yes, one item or chunk at a time, provided the consumer does not try to exhaust the infinite iterable.

8.Why is [...generator] potentially memory-intensive?

It consumes the entire generator and stores all yielded values in a new array.

9.How would you split an array into exactly N balanced groups?

Calculate baseSize using Math.floor(length / N), calculate the remainder, and distribute one extra element to the first remainder groups.

10\. What is the bug in slice(-0)?

Negative zero is treated like zero, so slice(-0) is equivalent to slice(0) and returns the entire array.

11\. How would you ensure the final chunk has a minimum size?

If the final chunk is smaller than the threshold, merge it into the preceding chunk or redistribute elements according to the specified requirement.

12\. What is the difference between Iterable and Iterator?

An iterable provides a Symbol.iterator method. An iterator provides a next() method that returns an iteration result.

13\. Does a Map behave like an array during iteration?

No. A Map is iterable and produces key-value pairs, not array elements by index.

14\. How would you process batches with limited concurrency?

Use a fixed number of workers that each consume the next available batch, rather than starting all promises simultaneously.

15\. How would you implement chunking for an async iterable?

Use \`for await...of\` inside an async generator, accumulate values until the chunk reaches the requested size, yield it, and yield any remaining values at the end.

Hide all answers

## **10. Final interview takeaway**

Remember these distinctions:

- **Fixed-size chunking:** `for` loop + `slice()`.
- **Exactly N balanced groups:** quotient + remainder.
- **Minimum final chunk size:** merge or redistribute the remainder.
- **Lazy iterable chunking:** generator + `yield`.
- **Async stream chunking:** async generator + `for await...of`.

For a senior JavaScript interview, the most important thing is to clarify whether the interviewer wants a fixed chunk size, exactly N balanced groups, or lazy processing. These are three different requirements and should not be solved with the same assumptions.
