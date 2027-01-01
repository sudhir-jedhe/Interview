Your solution for **LeetCode #2722 – Join Two Arrays by ID** is logically correct for the standard problem constraints. It uses a hash map to merge objects by `id`, gives priority to `arr2`, and sorts the final result.

There are a few improvements worth understanding for senior JavaScript interviews.

## **1. Problem statement**

Given two arrays of objects, merge them based on their `id` property.

Rules:

1. Objects with the same `id` must be merged.
2. Properties from `arr2` override matching properties from `arr1`.
3. Properties that exist only in `arr1` must be preserved.
4. Objects with different IDs must remain separate.
5. Return the result sorted by `id` in ascending order.
6. Do not mutate the input arrays or their objects.

## **2. Recommended implementation using Map**

```javascript
var join = function (arr1, arr2) {
  const map = new Map();

  // Insert arr1 objects
  for (const obj of arr1) {
    map.set(obj.id, { ...obj });
  }

  // Merge arr2 objects
  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, {
      ...existing,
      ...obj,
    });
  }

  // Convert to array and sort
  return [...map.values()].sort((a, b) => a.id - b.id);
};
```

### **Why does this work?**

Consider:

```javascript
const arr1 = [
  { id: 1, x: 1, y: 3 },
  { id: 2, x: 10, y: 20 },
];

const arr2 = [
  { id: 1, x: 5 },
  { id: 3, x: 0, y: 0 },
];
```

For `id: 1`:

```javascript
{
  ...{ id: 1, x: 1, y: 3 },
  ...{ id: 1, x: 5 }
}
```

Result:

```javascript
{ id: 1, x: 5, y: 3 }
```

For `id: 3`, there is no existing object:

```javascript
{
  ...undefined,
  ...{ id: 3, x: 0, y: 0 }
}
```

In modern JavaScript, spreading `undefined` into an object is allowed and contributes no properties.

## **3. Important correction to your Object implementation**

Your original implementation uses:

```javascript
const result = {};

result[arr1[i].id] = { ...arr1[i] };
```

This works for the usual LeetCode constraints, but a plain object is not always a safe substitute for a `Map`.

Consider:

```javascript
const result = {};

result["__proto__"] = { id: "__proto__", value: 10 };
```

Special property names such as `__proto__` can behave differently from ordinary object keys.

Other differences:

| Feature              | Object                 | Map                             |
| -------------------- | ---------------------- | ------------------------------- |
| Key types            | Strings and Symbols    | Any value                       |
| Special key handling | Requires care          | No special object-property keys |
| `.has()`             | `Object.hasOwn()`      | `map.has()`                     |
| `.get()`             | Property access        | `map.get()`                     |
| Iteration            | Object enumeration     | Insertion order                 |
| Size                 | Additional calculation | `.size`                         |

For general-purpose JavaScript code, `Map` is a good choice for ID-based lookups.

## **4. Complexity analysis**

Let:

- N = `arr1.length`
- M = `arr2.length`
- K = number of unique IDs in both arrays

| Operation            | Complexity |
| -------------------- | ---------- |
| Insert `arr1`        | O(N)       |
| Merge `arr2`         | O(M)       |
| Convert Map to array | O(K)       |
| Sort results         | O(K log K) |

**Overall time complexity:**

\\[ O(N + M + K\log K) \\]

**Space complexity:**

\\[ O(K) \\]

The object copies also require space proportional to the number of properties in the merged objects.

## **5. Important interview edge cases**

### **Case 1:&#x20;**`arr2`**&#x20;overrides with falsy values**

```javascript
const arr1 = [{ id: 1, active: true, count: 10 }];

const arr2 = [{ id: 1, active: false, count: 0 }];

console.log(join(arr1, arr2));
```

Output:

```javascript
[{ id: 1, active: false, count: 0 }];
```

Falsy values must not be ignored.

### **Case 2:&#x20;**`undefined`**&#x20;overrides an existing property**

```javascript
const arr1 = [{ id: 1, name: "John" }];

const arr2 = [{ id: 1, name: undefined }];

console.log(join(arr1, arr2));
```

Output:

```javascript
[{ id: 1, name: undefined }];
```

Object spread overrides based on property presence, not value truthiness.

### **Case 3: Nested objects**

```javascript
const arr1 = [
  {
    id: 1,
    user: {
      name: "John",
      age: 25,
    },
  },
];

const arr2 = [
  {
    id: 1,
    user: {
      age: 30,
    },
  },
];

console.log(join(arr1, arr2));
```

Output:

```javascript
[
  {
    id: 1,
    user: {
      age: 30,
    },
  },
];
```

Why did `name` disappear?

Because object spread performs a **shallow merge**, not a deep merge.

The entire `user` property from `arr2` replaces the `user` property from `arr1`.

### **Case 4: Duplicate IDs inside the same input array**

```javascript
const arr1 = [
  { id: 1, a: 10 },
  { id: 1, b: 20 },
];

const arr2 = [];

console.log(join(arr1, arr2));
```

Output:

```javascript
[{ id: 1, b: 20 }];
```

The second object overwrites the first because your implementation processes entries sequentially.

This is worth clarifying if an interviewer changes the problem constraints.

## **6. Alternative approaches**

**Approach A: Using&#x20;**`reduce()`

```javascript
var join = function (arr1, arr2) {
  const merged = [...arr1, ...arr2].reduce((map, obj) => {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });

    return map;
  }, new Map());

  return [...merged.values()].sort((a, b) => a.id - b.id);
};
```

**Approach B: Using&#x20;**`Object.groupBy()`

Not recommended here. Grouping is possible, but it adds unnecessary complexity compared with `Map`.

**Recommendation:** Use the two-pass `Map` implementation in interviews. It is straightforward, efficient, and easy to explain.

## **7. Senior JavaScript interview follow-up questions**

Try solving these progressively.

**Practice questions**

8/8 hints revealed

**1. How would you implement this without using Map or Object?**

**HINT**

Consider sorting and merging two sorted arrays. What happens if the inputs are not already sorted?

**2. How would you perform a deep merge of nested objects?**

**HINT**

Think recursively. Decide how arrays, null values, and primitive values should be handled.

**3. How would you preserve the original object references when an ID appears in only one input?**

**HINT**

Avoid cloning objects unnecessarily. Consider the immutability requirement.

**4. How would you handle duplicate IDs within arr1 and arr2?**

**HINT**

Define which occurrence wins and whether the same merge precedence applies within each array.

**5. How would you support string IDs and numeric IDs as distinct identifiers?**

**HINT**

Compare Map key equality with ordinary object property-key conversion.

**6. How would you optimize this if the output does not need to be sorted?**

**HINT**

Can you remove the final sorting step?

**7. How would you make the implementation work with 10 million records?**

**HINT**

Consider memory limits, streaming, external sorting, and whether the complete result must fit in memory.

**8. How would you write unit tests for this implementation?**

**HINT**

Cover overlapping IDs, falsy values, missing properties, duplicates, sorting, nested objects, and input immutability.

Reset hints

**Key interview takeaway:** This problem tests hash maps, shallow object merging, property precedence, immutability, sorting, and JavaScript key semantics. The two-pass `Map` solution is the strongest general-purpose approach.

# **LeetCode #2722 – Join Two Arrays by ID: 8 Senior-Level Solutions**

Let's solve all eight follow-up questions with JavaScript implementations, trade-offs, complexity analysis, and important edge cases.

We'll use this example as our starting point:

```javascript
const arr1 = [
  { id: 1, x: 1, y: 3 },
  { id: 2, x: 10, y: 20 },
];

const arr2 = [
  { id: 1, x: 5 },
  { id: 3, x: 0, y: 0 },
];
```

Expected result:

```javascript
[
  { id: 1, x: 5, y: 3 },
  { id: 2, x: 10, y: 20 },
  { id: 3, x: 0, y: 0 },
];
```

## **1. Implement without using Map or Object**

We can use **sorting + two-pointer merging**.

The idea is similar to the merge step of Merge Sort.

### **Approach**

1. Copy both input arrays.
2. Sort both arrays by `id`.
3. Use two pointers to compare IDs.
4. Merge matching IDs.
5. Append remaining elements.
6. Return the merged result.

381227439311825

Divide · 0 comparisons

The values begin in their original order.

Merge step

8 · even7 · uneven

Shuffle and restart

Give feedback

### **Implementation**

```javascript
function join(arr1, arr2) {
  const a = [...arr1].sort((x, y) => x.id - y.id);
  const b = [...arr2].sort((x, y) => x.id - y.id);

  const result = [];

  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i].id < b[j].id) {
      result.push(a[i++]);
    } else if (a[i].id > b[j].id) {
      result.push(b[j++]);
    } else {
      result.push({
        ...a[i],
        ...b[j],
      });

      i++;
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i++]);
  }

  while (j < b.length) {
    result.push(b[j++]);
  }

  return result;
}
```

**Complexity:**

- Sorting: O(N log N + M log M)
- Merging: O(N + M)
- Auxiliary space: O(N + M)

**Important limitation:** This implementation assumes unique IDs within each input array. If duplicate IDs are possible, they must be consolidated before or during merging.

### **When is this approach useful?**

- When you cannot use `Map` or plain objects.
- When the input is already sorted.
- When working with external data that is naturally sorted.

If both inputs are already sorted, the overall time complexity becomes O(N + M).

## **2. Perform a deep merge of nested objects**

Your current implementation uses object spread:

```javascript
{
  ...existing,
  ...incoming
}
```

This is a shallow merge.

For a deep merge, we need recursion.

### **Example**

```javascript
const arr1 = [
  {
    id: 1,
    user: {
      name: "John",
      age: 25,
    },
  },
];

const arr2 = [
  {
    id: 1,
    user: {
      age: 30,
      city: "Pune",
    },
  },
];
```

Expected result:

```javascript
[
  {
    id: 1,
    user: {
      name: "John",
      age: 30,
      city: "Pune",
    },
  },
];
```

### **Implementation**

First, implement a recursive deep merge helper.

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const proto = Object.getPrototypeOf(value);

  return proto === Object.prototype || proto === null;
}

function deepMerge(target, source) {
  const result = { ...target };

  for (const key of Object.keys(source)) {
    const sourceValue = source[key];
    const targetValue = result[key];

    if (isPlainObject(sourceValue) && isPlainObject(targetValue)) {
      result[key] = deepMerge(targetValue, sourceValue);
    } else {
      result[key] = sourceValue;
    }
  }

  return result;
}
```

Use it in the join implementation:

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, { ...obj });
  }

  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? deepMerge(existing, obj) : { ...obj });
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

**Important design decisions:**

| Value type               | Merge behavior                    |
| ------------------------ | --------------------------------- |
| Plain objects            | Merge recursively                 |
| Arrays                   | Replace with source array         |
| `null`                   | Replace target value              |
| Strings/numbers/booleans | Replace target value              |
| `undefined`              | Replace if source property exists |
| Dates/Maps/Sets          | Replace with source value         |

This is one reasonable deep-merge policy, not a universal definition of deep merge.

For production code, also consider circular references, getters, special objects, prototype pollution, and whether only plain JSON-like data is allowed.

## **3. Preserve original object references when IDs appear in only one input**

This question tests **structural sharing and immutability**.

Suppose:

```javascript
const arr1 = [
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
];

const arr2 = [
  { id: 1, age: 25 },
  { id: 3, name: "Sam" },
];
```

Expected reference behavior:

- ID 1: new object because it needs merging.
- ID 2: reuse the original object from `arr1`.
- ID 3: reuse the original object from `arr2`.

### **Implementation**

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, obj);
  }

  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? { ...existing, ...obj } : obj);
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

### **Verify references**

```javascript
const arr1 = [
  { id: 1, name: "John" },
  { id: 2, name: "Alex" },
];

const arr2 = [
  { id: 1, age: 25 },
  { id: 3, name: "Sam" },
];

const result = join(arr1, arr2);

console.log(result[0] === arr1[0]); // false
console.log(result[1] === arr1[1]); // true
console.log(result[2] === arr2[1]); // true
```

Why?

The merged object for ID 1 is newly created. IDs 2 and 3 don't require merging, so their references can be reused.

**Important:** This preserves references but does not make the returned objects immutable. Mutating a reused object through the result will also mutate the original input object.

## **4. Handle duplicate IDs within arr1 and arr2**

First, define the expected behavior.

A reasonable policy is:

1. Later duplicate IDs in `arr1` override earlier duplicates.
2. Later duplicate IDs in `arr2` override earlier duplicates.
3. All properties from `arr1` are merged first.
4. Properties from `arr2` take precedence over `arr1`.

### **Example**

```javascript
const arr1 = [
  { id: 1, name: "John", age: 20 },
  { id: 1, age: 25 },
];

const arr2 = [
  { id: 1, city: "Pune" },
  { id: 1, city: "Mumbai" },
];
```

Expected result:

```javascript
[
  {
    id: 1,
    name: "John",
    age: 25,
    city: "Mumbai",
  },
];
```

### **Implementation**

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  for (const obj of arr2) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

This handles duplicates in both arrays using the same precedence rule.

**Complexity:**

- Time: O(N + M + K log K)
- Space: O(K), excluding object property storage.

Where K is the number of unique IDs.

**Interview follow-up:** What if the requirement says the first occurrence wins instead of the last?

Hint: Check `map.has(obj.id)` before inserting.

## **5. Support string IDs and numeric IDs as distinct identifiers**

This is an important difference between `Map` and ordinary JavaScript objects.

Consider:

```javascript
const map = new Map();

map.set(1, "Number ID");
map.set("1", "String ID");

console.log(map.size); // 2
console.log(map.get(1)); // "Number ID"
console.log(map.get("1")); // "String ID"
```

`Map` treats numeric `1` and string `"1"` as different keys.

But ordinary object keys are converted to strings:

```javascript
const obj = {};

obj[1] = "Number ID";
obj["1"] = "String ID";

console.log(obj);
// { "1": "String ID" }
```

The second assignment overwrites the first.

### **Generic ID sorting**

If numeric and string IDs are allowed, define an explicit ordering:

- Numbers before strings.
- Numbers in numeric ascending order.
- Strings in lexicographical order.

```javascript
function compareIds(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }

  if (typeof a === "string" && typeof b === "string") {
    return a < b ? -1 : a > b ? 1 : 0;
  }

  if (typeof a === "number") return -1;
  if (typeof b === "number") return 1;

  throw new TypeError("Unsupported ID type");
}
```

Usage:

```javascript
const result = [{ id: "20" }, { id: 10 }, { id: "3" }, { id: 2 }];

result.sort((a, b) => compareIds(a.id, b.id));

console.log(result);
```

Output:

```javascript
[{ id: 2 }, { id: 10 }, { id: "20" }, { id: "3" }];
```

Notice that string sorting is lexicographical, not numeric.

**Interview takeaway:** `Map` uses SameValueZero key equality. For ordinary primitive IDs, numeric `1` and string `"1"` remain distinct.

## **6. Optimize when the output does not need sorting**

If sorting is not required, remove the final `.sort()` operation.

### **Implementation**

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  for (const obj of arr2) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  return [...map.values()];
}
```

### **Complexity comparison**

| Operation        | Sorted output      | Unsorted output |
| ---------------- | ------------------ | --------------- |
| Insert and merge | O(N + M)           | O(N + M)        |
| Sorting          | O(K log K)         | Not required    |
| Overall          | O(N + M + K log K) | O(N + M)        |

Here, K is the number of unique IDs.

**Important:** `Map` preserves insertion order.

When an existing key is updated, its position does not change.

For example:

```javascript
const map = new Map();

map.set(1, "A");
map.set(2, "B");
map.set(3, "C");

map.set(1, "Updated A");

console.log([...map.values()]);
// ["Updated A", "B", "C"]
```

The updated entry remains in its original position.

## **7. Optimize for 10 million records**

This is a system-design-level question.

Imagine:

```javascript
const arr1 = []; // 5 million records
const arr2 = []; // 5 million records
```

A straightforward `Map` implementation might require substantial memory for:

- The original arrays.
- The Map entries.
- The merged objects.
- The final output array.
- Temporary objects created during spreading and sorting.

### **Approach A: Use Map and avoid unnecessary copies**

If the inputs are already in memory and the result must also be returned in memory:

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, obj);
  }

  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? { ...existing, ...obj } : obj);
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

This avoids cloning every object unnecessarily.

However, it still requires O(K) memory for the Map and output.

### **Approach B: Process records in batches**

If the input is coming from a database, don't necessarily load all records at once.

```javascript
async function processRecords(cursor, batchSize = 1000) {
  let batch;

  while ((batch = await cursor.nextBatch(batchSize)).length > 0) {
    await processBatch(batch);
  }
}
```

This is illustrative: `nextBatch()` and `processBatch()` would be implemented using your database and storage system.

Benefits:

- Limits memory usage.
- Supports backpressure.
- Allows checkpointing.
- Makes large jobs easier to resume.

**Important:** Batching alone does not solve global ID merging. Records with the same ID can appear in different batches. You need persistent keyed storage or another strategy to combine them correctly.

### **Approach C: External sorting and merge**

When memory cannot hold the complete working set:

1. Read input records in chunks.
2. Sort each chunk by ID.
3. Write sorted chunks to disk.
4. Perform a k-way merge of sorted chunks.
5. Merge records with matching IDs.
6. Write the final sorted output incrementally.

**External merge architecture**

Input records

**Chunk 1**

Sort by ID

**Chunk 2**

Sort by ID

**Chunk N**

Sort by ID

**K-way merge**

Combine matching IDs and apply precedence

**Sorted output stream**

### **Complexity comparison**

| Approach         | Time                 | Working memory                          |
| ---------------- | -------------------- | --------------------------------------- |
| Map + sort       | O(N + M + K log K)   | O(K)                                    |
| Map without sort | O(N + M)             | O(K)                                    |
| External sorting | Typically O(T log T) | Bounded by chunk size and merge buffers |

Here, T = N + M.

**Senior interview takeaway:** If the output must contain all records, you cannot eliminate the memory needed for the output itself when returning a single in-memory array. Streaming helps when the output can be written or consumed incrementally.

## **8. Write unit tests**

For a production-quality implementation, test both expected results and edge cases.

We'll use Node.js's built-in `node:test` and `node:assert/strict`.

### **Implementation under test**

```javascript
function join(arr1, arr2) {
  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  for (const obj of arr2) {
    map.set(obj.id, {
      ...map.get(obj.id),
      ...obj,
    });
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}

module.exports = { join };
```

### **Test file**

```javascript
const test = require("node:test");
const assert = require("node:assert/strict");

const { join } = require("./join");

// Test 1: Merge overlapping IDs
test("merges objects with matching IDs", () => {
  const arr1 = [{ id: 1, x: 1, y: 3 }];

  const arr2 = [{ id: 1, x: 5 }];

  assert.deepStrictEqual(join(arr1, arr2), [{ id: 1, x: 5, y: 3 }]);
});

// Test 2: Non-overlapping IDs
test("preserves non-overlapping objects", () => {
  const arr1 = [{ id: 2, b: 2 }];
  const arr2 = [{ id: 1, a: 1 }];

  assert.deepStrictEqual(join(arr1, arr2), [
    { id: 1, a: 1 },
    { id: 2, b: 2 },
  ]);
});

// Test 3: Falsy values
test("overrides properties with falsy values", () => {
  const arr1 = [{ id: 1, active: true, count: 10 }];

  const arr2 = [{ id: 1, active: false, count: 0 }];

  assert.deepStrictEqual(join(arr1, arr2), [
    { id: 1, active: false, count: 0 },
  ]);
});

// Test 4: Undefined override
test("preserves explicit undefined overrides", () => {
  const arr1 = [{ id: 1, name: "John" }];

  const arr2 = [{ id: 1, name: undefined }];

  const result = join(arr1, arr2);

  assert.equal(result[0].name, undefined);
  assert.equal(Object.hasOwn(result[0], "name"), true);
});

// Test 5: Duplicate IDs
test("last duplicate occurrence wins", () => {
  const arr1 = [
    { id: 1, name: "John" },
    { id: 1, age: 25 },
  ];

  const arr2 = [
    { id: 1, city: "Pune" },
    { id: 1, city: "Mumbai" },
  ];

  assert.deepStrictEqual(join(arr1, arr2), [
    {
      id: 1,
      name: "John",
      age: 25,
      city: "Mumbai",
    },
  ]);
});

// Test 6: Sorting
test("returns records sorted by ID", () => {
  const arr1 = [{ id: 5 }, { id: 2 }];

  const arr2 = [{ id: 4 }, { id: 1 }];

  assert.deepStrictEqual(
    join(arr1, arr2).map((x) => x.id),
    [1, 2, 4, 5],
  );
});

// Test 7: Nested objects (shallow merge)
test("replaces nested objects using shallow merge", () => {
  const arr1 = [{ id: 1, user: { name: "John", age: 25 } }];

  const arr2 = [{ id: 1, user: { age: 30 } }];

  assert.deepStrictEqual(join(arr1, arr2), [{ id: 1, user: { age: 30 } }]);
});

// Test 8: Input immutability
test("does not mutate input objects", () => {
  const arr1 = [{ id: 1, name: "John" }];

  const arr2 = [{ id: 1, age: 25 }];

  const before1 = structuredClone(arr1);
  const before2 = structuredClone(arr2);

  join(arr1, arr2);

  assert.deepStrictEqual(arr1, before1);
  assert.deepStrictEqual(arr2, before2);
});

// Test 9: String and number IDs
test("treats numeric and string IDs as distinct", () => {
  const arr1 = [
    { id: 1, value: "number" },
    { id: "1", value: "string" },
  ];

  const result = join(arr1, []);

  assert.equal(result.length, 2);
});
```

Run:

```bash
node --test
```

Note that Test 9 checks key identity, not a fully defined mixed-type sort order. The implementation's numeric subtraction comparator is appropriate for the original numeric-ID problem; use the `compareIds()` helper from Question 5 when supporting mixed ID types.

# **Final revision sheet**

| Question | Main concept        | Best approach               |
| -------- | ------------------- | --------------------------- |
| 1        | Two-pointer merging | Sort + merge                |
| 2        | Recursion           | Deep merge                  |
| 3        | Immutability        | Structural sharing          |
| 4        | Duplicate handling  | Explicit precedence         |
| 5        | Key semantics       | Map                         |
| 6        | Performance         | Remove sorting              |
| 7        | Scalability         | Batching / external sorting |
| 8        | Reliability         | Unit testing                |

## **Additional senior-level questions**

These are useful extensions of the same problem:

1. How would you implement a streaming join when both inputs are sorted database cursors?
2. How would you handle conflicting updates using timestamps or version numbers?
3. How would you detect and reject duplicate IDs rather than merging them?
4. How would you implement a configurable merge strategy (`arr1Wins`, `arr2Wins`, `latestWins`)?
5. How would you handle concurrent updates to the same ID in a distributed system?
6. How would you make the merge operation idempotent so that retrying a job does not change the final result?

**Most important senior-level lesson:** The algorithm itself is relatively simple. The harder engineering decisions are defining conflict resolution, preserving references safely, handling unusual IDs, managing memory, and making the behavior deterministic.

# **Advanced JavaScript/System Design: Join Two Arrays by ID**

These six questions take LeetCode #2722 beyond a simple array problem and into database processing, conflict resolution, concurrency, and distributed systems.

We'll use a common record structure:

```javascript
{
  id: 101,
  name: "John",
  age: 25,
  version: 3,
  updatedAt: 1700000000000
}
```

The important distinction is that **merging records is not the same as resolving concurrent updates**. A production system needs explicit rules for both.

# **1. Streaming join when both inputs are sorted database cursors**

## **Problem statement**

Suppose we have two database cursors:

- Cursor A returns records sorted by `id`.
- Cursor B returns records sorted by `id`.
- Matching IDs must be merged.
- The output must also be sorted.
- We cannot load both complete datasets into memory.

Example:

```javascript
const arr1 = [
  { id: 1, name: "John" },
  { id: 3, name: "Alex" },
  { id: 5, name: "Sam" },
];

const arr2 = [
  { id: 2, city: "Pune" },
  { id: 3, city: "Mumbai" },
  { id: 6, city: "Delhi" },
];
```

Expected output:

```javascript
[
  { id: 1, name: "John" },
  { id: 2, city: "Pune" },
  { id: 3, name: "Alex", city: "Mumbai" },
  { id: 5, name: "Sam" },
  { id: 6, city: "Delhi" },
];
```

## **Approach: Two-pointer streaming merge**

We maintain only:

- Current record from cursor A.
- Current record from cursor B.

Compare IDs and emit the appropriate result.

**Streaming merge illustration**

**Cursor A**

`1 → 3 → 5`

**Cursor B**

`2 → 3 → 6`

**Compare current IDs**

Smaller ID is emitted; equal IDs are merged.

**Output stream**\
`1 → 2 → 3 → 5 → 6`

### **Implementation**

Assume each cursor implements an asynchronous `next()` method returning `{ value, done }`.

```javascript
async function* streamingJoin(cursorA, cursorB) {
  let a = await cursorA.next();
  let b = await cursorB.next();

  while (!a.done && !b.done) {
    if (a.value.id < b.value.id) {
      yield a.value;
      a = await cursorA.next();
    } else if (a.value.id > b.value.id) {
      yield b.value;
      b = await cursorB.next();
    } else {
      yield {
        ...a.value,
        ...b.value,
      };

      a = await cursorA.next();
      b = await cursorB.next();
    }
  }

  while (!a.done) {
    yield a.value;
    a = await cursorA.next();
  }

  while (!b.done) {
    yield b.value;
    b = await cursorB.next();
  }
}
```

Usage:

```javascript
for await (const record of streamingJoin(cursorA, cursorB)) {
  await saveRecord(record);
}
```

### **Complexity**

| Metric           | Complexity                     |
| ---------------- | ------------------------------ |
| Time             | O(N + M)                       |
| Auxiliary memory | O(1)                           |
| Output memory    | O(1) if consumed incrementally |

**Important production considerations:**

- Both cursors must use the same ID ordering and compatible database collation.
- Each cursor must provide a consistent snapshot if records can change during processing.
- Handle cursor errors and cancellation.
- Close both cursors in a `finally` block.
- If duplicate IDs are possible, consolidate each ID group before emitting it.
- Use backpressure so the database isn't read faster than the output can be written.

The code above assumes unique IDs within each cursor. We'll extend that in Question 3.

## **2. Handle conflicting updates using timestamps or version numbers**

## **Problem statement**

Two systems update the same record independently.

```javascript
const recordA = {
  id: 101,
  name: "John",
  age: 25,
  version: 3,
  updatedAt: 1700000000000,
};

const recordB = {
  id: 101,
  name: "Jonathan",
  city: "Pune",
  version: 4,
  updatedAt: 1700000005000,
};
```

Which record should win?

We need a conflict-resolution policy.

### **Approach A: Version-based resolution**

A higher version wins.

```javascript
function resolveByVersion(a, b) {
  if (a.version > b.version) return a;
  if (b.version > a.version) return b;

  return b; // deterministic tie policy
}
```

Example:

```javascript
console.log(resolveByVersion(recordA, recordB));
// recordB
```

Advantages:

- Easy to compare.
- Works well when a single authoritative system increments versions.
- Avoids relying on synchronized clocks.

Limitation: Version numbers must belong to the same version sequence. Version `5` from one independent system is not necessarily newer than version `4` from another.

### **Approach B: Timestamp-based resolution**

```javascript
function resolveByTimestamp(a, b) {
  if (a.updatedAt > b.updatedAt) return a;
  if (b.updatedAt > a.updatedAt) return b;

  return b;
}
```

This is often called _last-write-wins_.

However, timestamps can be unreliable when machines have clock skew, timestamps have low precision, or updates arrive out of order.

### **Approach C: Preserve non-conflicting fields**

Instead of selecting one entire record, merge both records and use the newer record for conflicting properties.

```javascript
function mergeByTimestamp(a, b) {
  const winner = a.updatedAt > b.updatedAt ? a : b;

  const loser = winner === a ? b : a;

  return {
    ...loser,
    ...winner,
  };
}
```

Example:

```javascript
const result = mergeByTimestamp(recordA, recordB);

console.log(result);
```

Output:

```javascript
{
  id: 101,
  name: "Jonathan",
  age: 25,
  city: "Pune",
  version: 4,
  updatedAt: 1700000005000
}
```

The newer record wins for `name`, while the older record's non-conflicting `age` is retained.

**Important:** This is a record-level timestamp policy. It does not prove that every individual field was updated at that timestamp. For independent field updates, store field-level version or timestamp metadata.

### **Which approach should you choose?**

| Situation                                    | Recommended approach                              |
| -------------------------------------------- | ------------------------------------------------- |
| Single authoritative writer                  | Monotonically increasing version                  |
| Independent systems with synchronized clocks | Timestamp with deterministic tie-break            |
| Independent updates to different fields      | Per-field versions or timestamps                  |
| Financial or inventory records               | Transactional updates and explicit conflict rules |

For important business data, don't rely on timestamps alone to prevent lost updates.

## **3. Detect and reject duplicate IDs rather than merging them**

Sometimes duplicate IDs indicate invalid input.

For example, if the business requirement says each cursor must contain exactly one record per ID, duplicates should cause an error.

### **Approach A: Detect duplicates using Set**

```javascript
function validateUniqueIds(records, sourceName) {
  const seen = new Set();

  for (const record of records) {
    if (seen.has(record.id)) {
      throw new Error(`Duplicate ID ${record.id} in ${sourceName}`);
    }

    seen.add(record.id);
  }
}
```

Usage:

```javascript
function join(arr1, arr2) {
  validateUniqueIds(arr1, "arr1");
  validateUniqueIds(arr2, "arr2");

  const map = new Map();

  for (const obj of arr1) {
    map.set(obj.id, obj);
  }

  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? { ...existing, ...obj } : obj);
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

This rejects duplicates within either input but still allows an ID to appear once in each array.

### **Approach B: Detect duplicates in sorted streams**

Because the cursors are sorted, we don't need a Set.

A duplicate must appear adjacent to its previous occurrence.

```javascript
async function nextUnique(cursor, state, sourceName) {
  const item = await cursor.next();

  if (item.done) return item;

  const id = item.value.id;

  if (state.hasPrevious && id === state.previousId) {
    throw new Error(`Duplicate ID ${id} in ${sourceName}`);
  }

  state.previousId = id;
  state.hasPrevious = true;

  return item;
}
```

Integrate it into the streaming merge:

```javascript
async function* streamingJoinUnique(cursorA, cursorB) {
  const stateA = {};
  const stateB = {};

  const nextA = () => nextUnique(cursorA, stateA, "cursorA");

  const nextB = () => nextUnique(cursorB, stateB, "cursorB");

  let a = await nextA();
  let b = await nextB();

  while (!a.done && !b.done) {
    if (a.value.id < b.value.id) {
      yield a.value;
      a = await nextA();
    } else if (a.value.id > b.value.id) {
      yield b.value;
      b = await nextB();
    } else {
      yield { ...a.value, ...b.value };

      a = await nextA();
      b = await nextB();
    }
  }

  while (!a.done) {
    yield a.value;
    a = await nextA();
  }

  while (!b.done) {
    yield b.value;
    b = await nextB();
  }
}
```

**Complexity:**

- Time: O(N + M).
- Auxiliary memory: O(1).
- Duplicate detection: O(1) per record.

This implementation assumes each cursor is sorted and that its IDs have a consistent comparison operation.

**Senior interview point:** If IDs are not sorted, duplicate detection generally requires remembering previously seen IDs, which takes O(K) memory, or using an external database constraint.

## **4. Implement configurable merge strategies**

We want to support:

- `arr1Wins`: properties from `arr1` take priority.
- `arr2Wins`: properties from `arr2` take priority.
- `latestWins`: properties from the record with the newer timestamp take priority.

### **Implementation**

```javascript
function mergeRecords(a, b, strategy = "arr2Wins") {
  switch (strategy) {
    case "arr1Wins":
      return { ...b, ...a };

    case "arr2Wins":
      return { ...a, ...b };

    case "latestWins": {
      if (a.updatedAt == null || b.updatedAt == null) {
        throw new Error("Both timestamps are required");
      }

      // On equal timestamps, b wins.
      const winner = a.updatedAt > b.updatedAt ? a : b;

      const loser = winner === a ? b : a;

      return { ...loser, ...winner };
    }

    default:
      throw new Error(`Unknown strategy: ${strategy}`);
  }
}
```

### **Reusable join function**

```javascript
function join(arr1, arr2, strategy = "arr2Wins") {
  const map = new Map();

  for (const obj of arr1) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? mergeRecords(existing, obj, strategy) : obj);
  }

  for (const obj of arr2) {
    const existing = map.get(obj.id);

    map.set(obj.id, existing ? mergeRecords(existing, obj, strategy) : obj);
  }

  return [...map.values()].sort((a, b) => a.id - b.id);
}
```

### **Example**

```javascript
const arr1 = [
  {
    id: 1,
    name: "John",
    city: "Pune",
    updatedAt: 100,
  },
];

const arr2 = [
  {
    id: 1,
    name: "Alex",
    age: 30,
    updatedAt: 200,
  },
];

console.log(join(arr1, arr2, "arr1Wins"));
console.log(join(arr1, arr2, "arr2Wins"));
console.log(join(arr1, arr2, "latestWins"));
```

Results:

| Strategy     | Name | City | Age |
| ------------ | ---- | ---- | --- |
| `arr1Wins`   | John | Pune | 30  |
| `arr2Wins`   | Alex | Pune | 30  |
| `latestWins` | Alex | Pune | 30  |

Notice that `latestWins` uses `updatedAt` to choose the winner of conflicting fields, while preserving non-conflicting fields.

**Important:** If you have multiple records for the same ID, repeated merges under `latestWins` may not be equivalent to a proper per-field conflict-resolution system. For that, each field needs its own version or timestamp.

## **5. Handle concurrent updates to the same ID in a distributed system**

This is one of the most important senior backend interview questions.

### **Problem statement**

Imagine two users update the same customer record simultaneously.

**Concurrent update scenario**

**User A**

Reads version 3

Updates age to 26

**User B**

Reads version 3

Updates city to Mumbai

**Both attempt to update the database**

Potential lost update if both overwrite the complete record.

Update A

Could succeed first

Update B

Must detect stale version

### **Problem: Lost update**

Suppose the original database record is:

```javascript
{
  id: 1,
  age: 25,
  city: "Pune",
  version: 3
}
```

User A reads it and changes the age.

User B also reads version 3 and changes the city.

If both users write their complete copies, the later write might overwrite the earlier change.

### **Solution A: Optimistic concurrency control**

Use a version field.

An update succeeds only if the database still has the version the client originally read.

SQL example:

```sql
UPDATE users
SET
  age = 26,
  version = version + 1
WHERE id = 1
  AND version = 3;
```

Then inspect the affected row count.

- One affected row: update succeeded.
- Zero affected rows: another update happened first, so this request is stale.

JavaScript service example:

```javascript
async function updateUser(db, id, expectedVersion, changes) {
  const result = await db.query(
    `UPDATE users
     SET age = $1,
         version = version + 1
     WHERE id = $2
       AND version = $3
     RETURNING *`,
    [changes.age, id, expectedVersion],
  );

  if (result.rowCount === 0) {
    throw new Error("Version conflict: retry required");
  }

  return result.rows[0];
}
```

This is illustrative; a real update should construct or parameterize the permitted changed columns safely.

### **Solution B: Pessimistic locking**

Lock the row while updating it.

```sql
BEGIN;

SELECT *
FROM users
WHERE id = 1
FOR UPDATE;

UPDATE users
SET age = 26
WHERE id = 1;

COMMIT;
```

The database serializes competing updates to that row.

### **Solution C: Distributed systems**

For multiple application servers, don't depend on in-memory locks:

```javascript
const locks = new Map();
```

That only coordinates code inside one process.

Instead, use:

- Database transactions and row-level locks.
- Optimistic version checks.
- Unique constraints.
- Atomic conditional writes.
- Distributed coordination when genuinely necessary.

For systems with independent concurrent writers, you may also consider a CRDT or an event-sourced design, depending on the data model.

### **Comparison**

| Technique                 | Best use case                             |
| ------------------------- | ----------------------------------------- |
| Optimistic locking        | Conflicts are relatively rare             |
| Pessimistic locking       | High contention on the same record        |
| Atomic conditional update | Simple state transitions                  |
| CRDT                      | Distributed updates requiring convergence |
| Event sourcing            | Auditable history and reconstruction      |

**Senior interview takeaway:** A JavaScript `Map` solves an in-memory lookup problem. It does not solve concurrency across application servers.

## **6. Make the merge operation idempotent**

## **Problem statement**

Imagine a background job processes 100,000 records.

It successfully processes 60,000 records, but the server crashes.

When the job restarts, some records might be processed again.

We want repeated execution to produce the same final state.

This property is called **idempotency**.

Mathematically:

\\[ f(f(x)) = f(x) \\]

For our merge operation, applying the same update more than once should not change the final result after its first successful application.

### **Approach A: Deterministic merge**

For simple replacement-based merging:

```javascript
function mergeRecords(existing, incoming) {
  return {
    ...existing,
    ...incoming,
  };
}
```

Applying the same incoming record twice gives the same result:

```javascript
const existing = {
  id: 1,
  name: "John",
};

const incoming = {
  id: 1,
  age: 25,
};

const first = mergeRecords(existing, incoming);
const second = mergeRecords(first, incoming);

console.log(first);
// { id: 1, name: "John", age: 25 }

console.log(second);
// { id: 1, name: "John", age: 25 }

console.log(JSON.stringify(first) === JSON.stringify(second));
// true
```

This assumes the merge is a deterministic shallow replacement operation and no side effects occur.

### **Approach B: Use event IDs to prevent duplicate processing**

Each update has a unique event ID.

```javascript
const event = {
  eventId: "evt-1001",
  id: 1,
  age: 26,
  version: 4,
};
```

Before applying the update, check whether the event has already been processed.

A database table could enforce uniqueness:

```sql
CREATE TABLE processed_events (
  event_id VARCHAR(100) PRIMARY KEY,
  processed_at TIMESTAMP NOT NULL
);
```

A transactional processing pattern:

```sql
BEGIN;

INSERT INTO processed_events (event_id, processed_at)
VALUES ('evt-1001', CURRENT_TIMESTAMP)
ON CONFLICT (event_id) DO NOTHING;
```

The application checks whether the insert actually inserted a row.

- If it did not, the event was already processed.
- If it did, apply the corresponding record update in the same transaction.

```sql
UPDATE users
SET age = 26,
    version = 4
WHERE id = 1
  AND version = 3;

COMMIT;
```

In production, check the affected row count and define how version conflicts are handled before committing.

**Critical point:** The event-deduplication insert and business update must be in the same transaction. Otherwise, a crash between the two operations can leave an event marked as processed without its update being applied.

### **Approach C: Version-based idempotency**

Reject stale or repeated versions.

```javascript
function applyUpdate(existing, incoming) {
  if (incoming.version <= existing.version) {
    return existing;
  }

  return {
    ...existing,
    ...incoming,
  };
}
```

Example:

```javascript
const existing = {
  id: 1,
  name: "John",
  version: 4,
};

const incoming = {
  id: 1,
  name: "Alex",
  version: 5,
};

const first = applyUpdate(existing, incoming);
const second = applyUpdate(first, incoming);

console.log(first);
// { id: 1, name: "Alex", version: 5 }

console.log(second);
// Same state, version 5
```

This makes repeated application of the same version harmless.

However, it assumes versions are generated by a single authoritative sequence for that record.

### **Approach D: Checkpoint-based processing**

For a large streaming job:

```javascript
async function processJob(cursor, checkpointStore) {
  let checkpoint = await checkpointStore.get();

  while (true) {
    const record = await cursor.next();

    if (record.done) break;

    if (record.value.id <= checkpoint.lastProcessedId) {
      continue;
    }

    await saveRecordIdempotently(record.value);

    await checkpointStore.save({
      lastProcessedId: record.value.id,
    });

    checkpoint.lastProcessedId = record.value.id;
  }
}
```

This is a simplified illustration. A real implementation must ensure that record persistence and checkpoint advancement are atomic, or that replaying records is safe. It also assumes records arrive in a stable, unique-ID order.

### **Idempotency techniques compared**

| Technique                  | Purpose                            |
| -------------------------- | ---------------------------------- |
| Deterministic merge        | Same input produces same output    |
| Idempotency key            | Detect repeated requests or events |
| Unique database constraint | Prevent duplicate event records    |
| Version checking           | Reject stale updates               |
| Transaction                | Keep related writes atomic         |
| Checkpointing              | Resume large processing jobs       |

**Important distinction:** Idempotency does not automatically guarantee that two different concurrent updates are correctly ordered. You still need a conflict-resolution policy.

# **Final senior interview revision**

| Question               | Core concept                    | Recommended solution              |
| ---------------------- | ------------------------------- | --------------------------------- |
| 1. Streaming join      | Algorithms and database cursors | Async generators + two pointers   |
| 2. Conflicting updates | Data consistency                | Versions / timestamps             |
| 3. Duplicate IDs       | Data validation                 | Set or adjacent comparison        |
| 4. Configurable merge  | Strategy pattern                | Merge policy function             |
| 5. Concurrent updates  | Distributed consistency         | Optimistic locking / transactions |
| 6. Idempotency         | Reliable processing             | Event IDs + atomic transactions   |

## **How these concepts connect in a real application**

Consider a financial dashboard processing customer account updates.

## **Reliable data processing architecture**

**Two data sources**

Database cursor A + Database cursor B

**Streaming join**

Sorted IDs, duplicate detection

**Conflict resolution**

Version checks, deterministic merge strategy

**Transactional persistence**

Atomic updates, unique event IDs

**Checkpoint + recovery**

Retry safely without duplicate effects

## **Five particularly challenging follow-up questions**

1. What happens if a worker crashes after writing the database record but before saving its checkpoint?
2. How would you handle two updates with the same version but different data?
3. How would you implement per-field conflict resolution?
4. How would you guarantee ordering when events arrive out of order from Kafka?
5. How would you design exactly-once business effects when the message broker and database cannot participate in one transaction?

These questions connect JavaScript problem-solving to real-world backend architecture, database transactions, and distributed systems.
