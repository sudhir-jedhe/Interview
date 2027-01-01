Your explanation is correct. One important interview clarification: **an odd-length array cannot be divided into two exactly equal-sized parts.** You must decide which half receives the extra element.

## **1. Improved reusable implementation**

```javascript
function divideArray(arr, extraInFirst = true) {
  const mid = extraInFirst
    ? Math.ceil(arr.length / 2)
    : Math.floor(arr.length / 2);

  return [arr.slice(0, mid), arr.slice(mid)];
}

console.log(divideArray([1, 2, 3, 4, 5, 6, 7]));
// [[1, 2, 3, 4], [5, 6, 7]]

console.log(divideArray([1, 2, 3, 4, 5, 6, 7], false));
// [[1, 2, 3], [4, 5, 6, 7]]
```

## **2. Divide into N approximately equal parts**

A common senior-level follow-up is dividing an array into a configurable number of chunks.

```javascript
function divideIntoParts(arr, parts) {
  if (!Number.isInteger(parts) || parts <= 0) {
    throw new TypeError("Parts must be a positive integer");
  }

  const result = [];
  const baseSize = Math.floor(arr.length / parts);
  const remainder = arr.length % parts;

  let start = 0;

  for (let i = 0; i < parts; i++) {
    const size = baseSize + (i < remainder ? 1 : 0);

    result.push(arr.slice(start, start + size));
    start += size;
  }

  return result;
}

console.log(divideIntoParts([1, 2, 3, 4, 5, 6, 7], 3));
```

Output:

```javascript
[
  [1, 2, 3],
  [4, 5],
  [6, 7],
];
```

The first `remainder` chunks receive one extra element.

## **3. Important edge cases**

```javascript
divideIntoParts([], 3);
// [[], [], []]

divideIntoParts([1, 2], 4);
// [[1], [2], [], []]

divideIntoParts([1, 2, 3], 1);
// [[1, 2, 3]]

divideIntoParts([1, 2, 3], 0);
// TypeError
```

## **4. Complexity**

For an input of length \\(n\\):

| Operation                   | Complexity |
| --------------------------- | ---------- |
| Calculate midpoint          | O(1)       |
| Divide into two using slice | O(n)       |
| Divide into k parts         | O(n + k)   |
| Additional output space     | O(n + k)   |

## **5. Interview follow-up questions**

1. Divide an array into two equal parts without using `slice()`.
2. Divide an array into N equal-sized chunks.
3. Divide an array into chunks of a fixed size, such as 3.
4. Split an array into two parts without modifying the original.
5. Implement array chunking using `reduce()`.
6. Implement array chunking using an iterative loop.
7. Handle sparse arrays while splitting.
8. Divide a large array into batches for API requests.

**Important distinction:** Dividing into N balanced parts and dividing into fixed-size chunks are two different problems. The first distributes elements evenly; the second uses a specified maximum chunk size.

# **JavaScript Array Splitting and Chunking – 8 Interview Problems**

These problems test array traversal, remainder distribution, immutability, sparse arrays, `reduce()`, and batch processing.

First, understand the difference:

- **Equal split:** Divide elements as evenly as possible.
- **Fixed-size chunks:** Every chunk has a maximum specified size.
- **Batch processing:** Process chunks sequentially or concurrently, often for API requests.

## **1. Divide an array into two equal parts without using&#x20;**`slice()`

**Problem statement:** Split an array into two parts. If its length is odd, put the extra element in the first part.

**Input:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

**Output:**

```javascript
[
  [1, 2, 3, 4],
  [5, 6, 7],
];
```

**Solution:**

```javascript
function divideArray(arr) {
  const mid = Math.ceil(arr.length / 2);

  const first = [];
  const second = [];

  for (let i = 0; i < arr.length; i++) {
    if (i < mid) {
      first.push(arr[i]);
    } else {
      second.push(arr[i]);
    }
  }

  return [first, second];
}

console.log(divideArray([1, 2, 3, 4, 5, 6, 7]));
```

**Explanation:**

- `Math.ceil()` gives the first part the extra element.
- The loop visits each index once.
- `push()` builds two new arrays.

**Complexity:** Time O(n), space O(n).

## **2. Divide an array into N equal-sized chunks**

**Problem statement:** Divide an array into a specified number of approximately equal-sized parts.

**Input:**

```javascript
arr = [1, 2, 3, 4, 5, 6, 7];
parts = 3;
```

**Output:**

```javascript
[
  [1, 2, 3],
  [4, 5],
  [6, 7],
];
```

**Solution:**

```javascript
function divideIntoParts(arr, parts) {
  if (!Number.isInteger(parts) || parts <= 0) {
    throw new TypeError("parts must be a positive integer");
  }

  const result = [];

  const baseSize = Math.floor(arr.length / parts);
  const remainder = arr.length % parts;

  let start = 0;

  for (let i = 0; i < parts; i++) {
    const size = baseSize + (i < remainder ? 1 : 0);

    const chunk = [];

    for (let j = start; j < start + size; j++) {
      chunk.push(arr[j]);
    }

    result.push(chunk);
    start += size;
  }

  return result;
}

console.log(divideIntoParts([1, 2, 3, 4, 5, 6, 7], 3));
```

**Explanation:**

For 7 elements and 3 parts:

- Base size = `Math.floor(7 / 3)` = 2.
- Remainder = `7 % 3` = 1.
- First chunk gets 3 elements.
- Remaining chunks get 2 elements each.

**Complexity:** Time O(n + parts), space O(n + parts).

## **3. Divide an array into fixed-size chunks**

**Problem statement:** Split an array into chunks containing at most 3 elements.

**Input:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

**Output:**

```javascript
[[1, 2, 3], [4, 5, 6], [7]];
```

**Solution:**

```javascript
function chunkArray(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new TypeError("size must be a positive integer");
  }

  const result = [];

  for (let i = 0; i < arr.length; i += size) {
    const chunk = [];

    for (let j = i; j < Math.min(i + size, arr.length); j++) {
      chunk.push(arr[j]);
    }

    result.push(chunk);
  }

  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));
```

**Complexity:** Time O(n), space O(n).

**Difference from question 2:** The chunk size is fixed, so the final chunk may be smaller.

## **4. Split an array into two parts without modifying the original**

**Problem statement:** Create two independent outer arrays while keeping the original unchanged.

```javascript
function splitArray(arr) {
  const mid = Math.ceil(arr.length / 2);

  const first = [];
  const second = [];

  for (let i = 0; i < arr.length; i++) {
    if (i < mid) {
      first.push(arr[i]);
    } else {
      second.push(arr[i]);
    }
  }

  return { first, second };
}

const original = [10, 20, 30, 40, 50];

const result = splitArray(original);

result.first.push(100);

console.log(result.first); // [10, 20, 30, 100]
console.log(original); // [10, 20, 30, 40, 50]
```

**Important:** This is a shallow split. If elements are objects, their references are shared.

```javascript
const original = [{ id: 1 }, { id: 2 }];
const result = splitArray(original);

result.first[0].id = 100;

console.log(original[0].id); // 100
```

The outer arrays are independent, but nested objects are not cloned.

## **5. Implement array chunking using&#x20;**`reduce()`

**Problem statement:** Divide an array into chunks of 3 using `reduce()`.

**Input:**

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

**Output:**

```javascript
[[1, 2, 3], [4, 5, 6], [7]];
```

**Solution:**

```javascript
function chunkWithReduce(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new TypeError("size must be a positive integer");
  }

  return arr.reduce((result, value) => {
    if (result.length === 0 || result[result.length - 1].length === size) {
      result.push([]);
    }

    result[result.length - 1].push(value);

    return result;
  }, []);
}

console.log(chunkWithReduce([1, 2, 3, 4, 5, 6, 7], 3));
```

**Explanation:**

1. `reduce()` traverses the array.
2. If there is no current chunk or the current chunk is full, create a new chunk.
3. Push the current value into the last chunk.
4. Return the accumulated chunks.

**Complexity:** Time O(n), space O(n).

**Important edge case:** `reduce()` skips holes in sparse arrays. This implementation therefore compacts the values rather than preserving the original sparse positions.

## **6. Implement array chunking using an iterative loop**

**Problem statement:** Implement fixed-size chunking using a simple `for` loop.

```javascript
function chunkIteratively(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new TypeError("size must be a positive integer");
  }

  const result = [];
  let chunk = [];

  for (let i = 0; i < arr.length; i++) {
    chunk.push(arr[i]);

    if (chunk.length === size) {
      result.push(chunk);
      chunk = [];
    }
  }

  if (chunk.length > 0) {
    result.push(chunk);
  }

  return result;
}

console.log(chunkIteratively([1, 2, 3, 4, 5, 6, 7], 3));
```

Output:

```javascript
[[1, 2, 3], [4, 5, 6], [7]];
```

**Why use an iterative loop?**

- Easy to understand and debug.
- Avoids recursion and call-stack limits.
- Works well for large arrays.
- Allows custom handling of each element.

**Complexity:** Time O(n), space O(n) for the output.

## **7. Handle sparse arrays while splitting**

**Problem statement:** Split an array while preserving empty slots (holes).

Consider:

```javascript
const arr = [10, , 30, , 50];
```

A hole is different from an element whose value is `undefined`.

```javascript
console.log(1 in arr); // false
console.log(2 in arr); // true
```

**Solution — preserve holes:**

```javascript
function splitSparseArray(arr) {
  const mid = Math.ceil(arr.length / 2);

  const first = new Array(mid);
  const second = new Array(arr.length - mid);

  for (let i = 0; i < arr.length; i++) {
    if (Object.hasOwn(arr, i)) {
      if (i < mid) {
        first[i] = arr[i];
      } else {
        second[i - mid] = arr[i];
      }
    }
  }

  return [first, second];
}

const arr = [10, , 30, , 50];

const [first, second] = splitSparseArray(arr);

console.log(first); // [10, <empty>, 30]
console.log(second); // [<empty>, 50]

console.log(1 in first); // false
console.log(0 in second); // false
```

**Explanation:**

- `new Array(length)` creates an array with empty slots.
- `Object.hasOwn(arr, i)` checks whether the original array has an own property at that index.
- Only existing elements are copied.
- The original array remains unchanged.

**Interview distinction:**

| Operation               | Behavior with holes                                           |
| ----------------------- | ------------------------------------------------------------- |
| `arr[i]`                | Reads a hole as `undefined` if no inherited property exists   |
| `i in arr`              | Checks own or inherited property                              |
| `Object.hasOwn(arr, i)` | Checks only own property                                      |
| `reduce()`              | Skips absent properties                                       |
| `slice()`               | Preserves holes, but can include inherited indexed properties |

If you want to skip holes and compact the output instead, use `if (i in arr)` before pushing each value.

## **8. Divide a large array into batches for API requests**

**Problem statement:** Process a large collection in batches of 3, avoiding launching all requests at once.

For example, suppose you have 10 user records to submit to an API.

**Solution:**

```javascript
async function processInBatches(items, batchSize, processItem) {
  if (!Number.isInteger(batchSize) || batchSize <= 0) {
    throw new TypeError("batchSize must be a positive integer");
  }

  const results = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);

    const batchResults = await Promise.all(
      batch.map((item) => processItem(item)),
    );

    results.push(...batchResults);
  }

  return results;
}
```

**Example usage:**

```javascript
const users = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
}));

async function sendUserToAPI(user) {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error(`Failed to process user ${user.id}`);
  }

  return response.json();
}

processInBatches(users, 3, sendUserToAPI)
  .then((results) => console.log(results))
  .catch((error) => console.error(error));
```

**How it works:**

**Batch execution**

**Batch 1**

3 requests

**1**

**2**

**3**

Wait for all 3 requests to finish.

**Batch 2**

3 requests

**4**

**5**

**6**

Starts after Batch 1 completes.

**Batch 3**

3 requests

**7**

**8**

**9**

Starts after Batch 2 completes.

**Batch 4**

1 request

10

**Important:** This implementation allows at most `batchSize` requests at a time. It processes batches sequentially, but requests inside each batch run concurrently.

`Promise.all()` rejects as soon as one request rejects. Other requests already started in that batch are not automatically cancelled.

For independent per-item success/failure results, use `Promise.allSettled()`:

```javascript
const batchResults = await Promise.allSettled(
  batch.map((item) => processItem(item)),
);
```

This allows the remaining results to be collected even if some requests fail.

## **9. Quick interview comparison**

| Problem                      | Recommended approach      | Time                   |
| ---------------------------- | ------------------------- | ---------------------- |
| Split into two parts         | `for` loop                | O(n)                   |
| Divide into N balanced parts | Base size + remainder     | O(n + k)               |
| Fixed-size chunks            | Increment by chunk size   | O(n)                   |
| Immutable split              | Build new arrays          | O(n)                   |
| Chunk using reduce           | `reduce()`                | O(n)                   |
| Iterative chunking           | `for` loop                | O(n)                   |
| Preserve sparse holes        | `Object.hasOwn()`         | O(n)                   |
| API batch processing         | `Promise.all()` per batch | Depends on API latency |

## **10. Senior-level interview follow-ups**

Try answering these:

1. How would you process 100,000 records with a maximum of 5 concurrent API requests?
2. How would you retry failed requests without repeating successful requests?
3. How would you cancel all pending requests using `AbortController`?
4. How would you preserve the original order when requests finish out of order?
5. How would you prevent duplicate API submissions?
6. How would you implement batch processing with a worker pool instead of sequential batches?
7. How would you handle partial failures and return both successful and failed results?
8. How would you add progress reporting to the batch processor?

**Key senior-level concept:** Chunking controls how many items are grouped together. Concurrency limiting controls how many operations execute simultaneously. They are related, but they are not the same thing.
