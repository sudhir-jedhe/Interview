# Interview Q&A — Array Fundamentals

**Q: Why are `push`/`pop` fast but `shift`/`unshift` slow on JS arrays?**
JS arrays are backed by contiguous, index-addressed storage. `push`/`pop` operate at the end, so no other elements need to move — that's O(1) (amortized for push, due to occasional resizing). `shift`/`unshift` operate at the start, which requires re-indexing every other element by one position — that's O(n) regardless of where in the array you're inserting/removing, since all subsequent elements must shift.

**Q: What's the time complexity of `Array.prototype.sort()` in V8, and what's its worst case?**
O(n log n) — V8 uses TimSort (a hybrid of merge sort and insertion sort), which has a guaranteed O(n log n) worst case, unlike quicksort's O(n²) worst case. It's also worth knowing that `.sort()` mutates the array in place and returns the same reference.

**Q: Are JS arrays and typed arrays interchangeable?**
No. Regular arrays are dynamic, can hold mixed types, and support methods like `push`/`splice` that change length. Typed arrays (`Int32Array`, `Float64Array`, etc.) are fixed-length, single-numeric-type views over a raw binary buffer — they're more memory-efficient for large numeric datasets but lack length-changing methods entirely.

**Q: What's the difference between `slice` and `splice`?**
`slice(start, end)` is non-mutating and returns a new array containing a shallow copy of the specified range. `splice(start, deleteCount, ...itemsToInsert)` is mutating — it removes elements directly from the original array (and optionally inserts new ones), returning the removed elements as a new array.

**Q: Why does `[10, 1, 2].sort()` not sort numerically?**
Because `sort()` without a comparator converts elements to strings and compares them lexicographically by default, so `'10' < '2'` as strings even though `10 > 2` numerically. Always pass an explicit comparator (`(a, b) => a - b`) when sorting numbers.

# **Interview Q&A Review — JavaScript Array Fundamentals**

Your notes are generally correct and interview-ready. However, a few statements need more precise wording, especially around JavaScript engine internals and sorting.

## **1. Why are&#x20;**`push`**/**`pop`**&#x20;fast but&#x20;**`shift`**/**`unshift`**&#x20;slow?**

Mostly correct

**Your explanation:** Correct for typical array implementations.

| Method      | Operation             | Typical complexity |
| ----------- | --------------------- | ------------------ |
| `push()`    | Add at end            | O(1) amortized     |
| `pop()`     | Remove from end       | O(1)               |
| `shift()`   | Remove from beginning | O(N)               |
| `unshift()` | Add at beginning      | O(N)               |

Example:

```javascript
const arr = [10, 20, 30];

arr.push(40);
// [10, 20, 30, 40]

arr.pop();
// [10, 20, 30]

arr.shift();
// [20, 30]

arr.unshift(5);
// [5, 20, 30]
```

**Important interview correction:**

JavaScript does not require arrays to use contiguous memory internally. Engines such as V8 use different internal representations depending on array contents and usage patterns.

A safer explanation is:

> Adding or removing elements at the end usually requires minimal index movement. Adding or removing elements at the beginning generally requires updating the indices of subsequent elements, making these operations O(N) in typical implementations.

Also, `push()` is amortized O(1) because occasional capacity growth can require additional work.

## **2. What's the time complexity of&#x20;**`Array.prototype.sort()`**&#x20;in V8?**

Needs qualification

Your answer is broadly correct for modern V8, but avoid presenting the algorithm as a permanent JavaScript language guarantee.

- Modern V8 uses a stable sorting algorithm based on TimSort.
- Worst-case time complexity: O(N log N).
- Best-case performance can approach O(N) on suitably ordered data.
- Sorting is in place from the API perspective.
- `.sort()` mutates the original array.
- It returns the same array reference.

Example:

```javascript
const numbers = [5, 2, 8, 1];

const result = numbers.sort((a, b) => a - b);

console.log(numbers);
// [1, 2, 5, 8]

console.log(result === numbers);
// true
```

**Important distinction:** The ECMAScript specification requires stable sorting but does not mandate a particular sorting algorithm or complexity.

For interviews, say:

> V8 uses a stable TimSort-based implementation. Its worst-case complexity is O(N log N), although the ECMAScript specification does not mandate TimSort.

## **3. Are JS arrays and typed arrays interchangeable?**

Correct

| Feature            | Regular Array      | Typed Array                             |
| ------------------ | ------------------ | --------------------------------------- |
| Data types         | Mixed types        | Specific numeric/binary type            |
| Length             | Dynamic            | Fixed                                   |
| `push()`           | Yes                | No                                      |
| `pop()`            | Yes                | No                                      |
| `splice()`         | Yes                | No                                      |
| Memory             | General-purpose    | Compact binary representation           |
| Underlying storage | Engine-dependent   | ArrayBuffer or SharedArrayBuffer-backed |
| Numeric operations | General JavaScript | Specialized numeric storage             |

Example:

```javascript
// Regular array
const arr = [10, "hello", true];

arr.push(20);

// Typed array
const typed = new Int32Array([10, 20, 30]);

console.log(typed.length); // 3

console.log(typed[0]); // 10

// Not supported:
typed.push(40);
```

Typed array methods:

```javascript
const numbers = new Int32Array([10, 20, 30, 40]);

console.log(numbers.slice(1, 3));
// Int32Array [20, 30]

console.log(numbers.subarray(1, 3));
// View over the same underlying buffer
```

**Important interview distinction:**

- `slice()` creates a new typed array.
- `subarray()` creates another view over the same underlying buffer.

Typed arrays also have numeric sorting by default:

```javascript
const values = new Int32Array([10, 1, 2]);

console.log(values.sort());
// Int32Array [1, 2, 10]
```

## **4. What's the difference between&#x20;**`slice()`**&#x20;and&#x20;**`splice()`**?**

Correct

| Feature          | `slice()`          | `splice()`       |
| ---------------- | ------------------ | ---------------- |
| Mutates original | No                 | Yes              |
| Returns          | Extracted elements | Removed elements |
| Insert elements  | No                 | Yes              |
| Delete elements  | No                 | Yes              |
| Typical use      | Copy/extract       | Modify           |

### `slice()`

```javascript
const arr = [10, 20, 30, 40];

const result = arr.slice(1, 3);

console.log(result);
// [20, 30]

console.log(arr);
// [10, 20, 30, 40]
```

The end index is exclusive.

### `splice()`

```javascript
const arr = [10, 20, 30, 40];

const removed = arr.splice(1, 2, 99, 100);

console.log(removed);
// [20, 30]

console.log(arr);
// [10, 99, 100, 40]
```

Here:

- Start at index `1`.
- Remove `2` elements.
- Insert `99` and `100`.

**Senior interview follow-up:**

What is the difference between shallow copy and deep copy?

```javascript
const original = [{ id: 1 }, { id: 2 }];

const copied = original.slice();

copied[0].id = 100;

console.log(original[0].id);
// 100
```

The outer array is copied, but the nested objects are shared.

## **5. Why does&#x20;**`[10, 1, 2].sort()`**&#x20;not sort numerically?**

Correct

By default, regular `Array.prototype.sort()` converts elements to strings and compares them lexicographically.

```javascript
const arr = [10, 1, 2];

console.log(arr.sort());

// [1, 10, 2]
```

Because string ordering gives:

```plaintext
"1" < "10" < "2"
```

### **Correct numeric sorting**

Ascending:

```javascript
const arr = [10, 1, 2];

arr.sort((a, b) => a - b);

console.log(arr);
// [1, 2, 10]
```

Descending:

```javascript
arr.sort((a, b) => b - a);

console.log(arr);
// [10, 2, 1]
```

### **How does the comparator work?**

```javascript
(a, b) => a - b;
```

| Result   | Meaning              |
| -------- | -------------------- |
| Negative | `a` comes before `b` |
| Positive | `b` comes before `a` |
| Zero     | Equal ordering       |

**Senior interview follow-up:**

How do you sort objects by multiple fields?

```javascript
const users = [
  { name: "John", age: 30 },
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
];

users.sort((a, b) => {
  return a.age - b.age || a.name.localeCompare(b.name);
});
```

This sorts by age first, then name.

## **Additional senior-level interview questions**

These are useful extensions of your five questions.

**Q6. Does&#x20;**`const arr = [1, 2, 3]`**&#x20;make the array immutable?**

No. `const` prevents reassignment of the variable, not modification of the array.

```javascript
const arr = [1, 2];

arr.push(3); // Allowed

// arr = [4, 5]; // TypeError
```

**Q7. What's the difference between&#x20;**`Array.from()`**&#x20;and&#x20;**`Array.of()`**?**

```javascript
Array.from("123");
// ["1", "2", "3"]

Array.of(3);
// [3]

Array(3);
// Creates an array with 3 empty slots
```

**Q8. What's the difference between a sparse array and an array containing&#x20;**`undefined`**?**

```javascript
const a = new Array(3);

const b = [undefined, undefined, undefined];

console.log(0 in a); // false
console.log(0 in b); // true
```

**Q9. What's the difference between&#x20;**`forEach()`**&#x20;and&#x20;**`map()`**?**

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((x) => x * 2);
// [2, 4, 6]

numbers.forEach((x) => console.log(x));
// Returns undefined
```

**Q10. What's the difference between&#x20;**`find()`**&#x20;and&#x20;**`filter()`**?**

```javascript
const numbers = [1, 2, 3, 4];

numbers.find((x) => x > 2);
// 3

numbers.filter((x) => x > 2);
// [3, 4]
```

## **Quick revision table**

| Concept             | Key interview point                          |
| ------------------- | -------------------------------------------- |
| `push` / `pop`      | End operations, typically O(1)               |
| `shift` / `unshift` | Typically O(N)                               |
| `sort`              | Stable in modern ECMAScript; V8 uses TimSort |
| TypedArray          | Fixed-length numeric/binary storage          |
| `slice`             | Non-mutating shallow copy                    |
| `splice`            | Mutates original array                       |
| Default `sort`      | String-based comparison                      |
| Numeric sort        | `(a, b) => a - b`                            |
| `const` array       | Reference cannot be reassigned               |
| Sparse array        | Missing indices differ from `undefined`      |

## **Visualize sorting complexity**

O(1)

O(log n)

O(n)

O(n log n)

O(n²)

O(2ⁿ)

10203040506050100150200Input size nGrowth

\\(O(1):\\;\text{1},\quad O(\log_2 n):\\;\text{4}\\)

\\(O(n):\\;\text{16},\quad O(n\log_2 n):\\;\text{64}\\)

\\(O(n^2):\\;\text{256},\quad O(2^n):\\;\text{65,536}\\)

View

\\(\text{All curves}\\)\\(O(1)\\)\\(O(\log_2 n)\\)\\(O(n)\\)\\(O(n\log_2 n)\\)\\(O(n^2)\\)\\(O(2^n)\\)

\\(n\\)

48163264

Give feedback

**My recommendation:** For senior React/JavaScript interviews, focus particularly on mutation vs immutability, sparse arrays, comparator behavior, typed-array buffer sharing, and sorting stability. These are common sources of subtle bugs in real applications.

Next, I can review your **Array Methods — map, filter, reduce, find, some, every, flat, and flatMap** interview Q&A in the same format.

Let's continue with **Array Methods** in the same interview-review format.

# **JavaScript Array Methods — Interview Q&A**

## **1. What is the difference between&#x20;**`map()`**&#x20;and&#x20;**`forEach()`**?**

**Answer:**

- `map()` transforms each element and returns a **new array**.
- `forEach()` executes a callback for each element and returns `undefined`.

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((num) => num * 2);
console.log(doubled); // [2, 4, 6]

const result = numbers.forEach((num) => num * 2);
console.log(result); // undefined
```

**Interview points:**

- Use `map()` when you need transformed data.
- Use `forEach()` for side effects.
- Neither method automatically deep-clones objects.
- Both skip empty slots in sparse arrays.

**Complexity:** O(N) time. `map()` also allocates an output array.

## **2. What is the difference between&#x20;**`filter()`**&#x20;and&#x20;**`find()`**?**

**Answer:**

- `filter()` returns an array containing **all matching elements**.
- `find()` returns the **first matching element**, or `undefined`.

```javascript
const users = [
  { id: 1, active: false },
  { id: 2, active: true },
  { id: 3, active: true },
];

const filtered = users.filter((user) => user.active);
const found = users.find((user) => user.active);

console.log(filtered);
// [{ id: 2, active: true }, { id: 3, active: true }]

console.log(found);
// { id: 2, active: true }
```

**Interview points:**

- `find()` can stop at the first match.
- `filter()` examines all present elements.
- `find()` returns an element, not an array.
- `filter()` creates a shallow result array.

## **3. What is the difference between&#x20;**`some()`**&#x20;and&#x20;**`every()`**?**

**Answer:**

- `some()` checks whether **at least one** element satisfies a condition.
- `every()` checks whether **all** elements satisfy a condition.

```javascript
const numbers = [2, 4, 6, 7];

console.log(numbers.some((n) => n % 2 !== 0));
// true

console.log(numbers.every((n) => n % 2 === 0));
// false
```

**Important edge case:**

```javascript
console.log([].some((n) => n > 0)); // false
console.log([].every((n) => n > 0)); // true
```

Why is `every()` true for an empty array? Because there is no element that violates the condition. This is called _vacuous truth_.

**Interview points:**

- Both methods short-circuit.
- `some()` stops when it finds a truthy result.
- `every()` stops when it finds a falsy result.

## **4. Explain how&#x20;**`reduce()`**&#x20;works.**

**Answer:**

`reduce()` processes array elements and accumulates them into a single result.

Syntax:

```javascript
array.reduce((accumulator, currentValue) => {
  return updatedAccumulator;
}, initialValue);
```

**Example: Calculate sum**

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, current) => {
  return sum + current;
}, 0);

console.log(total); // 60
```

**Example: Convert array into an object**

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
];

const userMap = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(userMap);
```

**Important interview points:**

1. Always consider providing an initial value.
2. Without an initial value, the first present element becomes the accumulator.
3. Calling `reduce()` on an empty array without an initial value throws a `TypeError`.
4. Returning the accumulator is essential.
5. Avoid mutating shared state unexpectedly inside the reducer.

## **5. What is the difference between&#x20;**`slice()`**&#x20;and&#x20;**`splice()`**?**

| Feature          | `slice()`        | `splice()`                  |
| ---------------- | ---------------- | --------------------------- |
| Mutates original | No               | Yes                         |
| Purpose          | Extract elements | Add/remove/replace elements |
| Return value     | New array        | Removed elements            |
| End position     | Exclusive        | Uses delete count           |

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.slice(1, 3));
// [20, 30]

console.log(numbers);
// [10, 20, 30, 40]
```

```javascript
const numbers = [10, 20, 30, 40];

const removed = numbers.splice(1, 2);

console.log(removed); // [20, 30]
console.log(numbers); // [10, 40]
```

## **6. Explain&#x20;**`flat()`**&#x20;and&#x20;**`flatMap()`**.**

`flat()`

Flattens nested arrays up to a specified depth.

```javascript
const numbers = [1, [2, [3, [4]]]];

console.log(numbers.flat());
// [1, 2, [3, [4]]]

console.log(numbers.flat(2));
// [1, 2, 3, [4]]

console.log(numbers.flat(Infinity));
// [1, 2, 3, 4]
```

`flatMap()`

Performs a mapping operation followed by flattening one level.

```javascript
const numbers = [1, 2, 3];

const result = numbers.flatMap((num) => [num, num * 2]);

console.log(result);
// [1, 2, 2, 4, 3, 6]
```

Equivalent operation:

```javascript
const result = numbers.map((num) => [num, num * 2]).flat();
```

**Interview point:** `flatMap()` flattens exactly one level, not arbitrary nested levels.

## **7. What happens when you modify an object inside&#x20;**`map()`**?**

```javascript
const users = [
  { id: 1, active: false },
  { id: 2, active: false },
];

const updated = users.map((user) => {
  user.active = true;
  return user;
});
```

This modifies the original objects because `map()` creates a new array but does not deep-clone its elements.

**Immutable alternative:**

```javascript
const updated = users.map((user) => ({
  ...user,
  active: true,
}));
```

This is particularly important in React state updates.

## **8. What happens when you call&#x20;**`reduce()`**&#x20;without an initial value?**

```javascript
console.log([1, 2, 3].reduce((a, b) => a + b));
// 6

console.log([].reduce((a, b) => a + b));
// TypeError
```

For sparse arrays, the first present element is used as the initial accumulator.

**Recommendation:** Provide an initial value unless you have a specific reason not to.

## **9. Do array iteration methods visit sparse-array holes?**

This is a subtle JavaScript interview question.

```javascript
const values = [1, , 3];

console.log(values.map((x) => x * 2));
// [2, empty, 6]

console.log(values.filter((x) => true));
// [1, 3]

console;
```

Let's continue with **Array Methods** in the same interview-review format.

# **JavaScript Array Methods — Interview Q&A**

## **1. What is the difference between&#x20;**`map()`**&#x20;and&#x20;**`forEach()`**?**

**Answer:**

- `map()` transforms each element and returns a **new array**.
- `forEach()` executes a callback for each element and returns `undefined`.

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((num) => num * 2);
console.log(doubled); // [2, 4, 6]

const result = numbers.forEach((num) => num * 2);
console.log(result); // undefined
```

**Interview points:**

- Use `map()` when you need transformed data.
- Use `forEach()` for side effects.
- Neither method automatically deep-clones objects.
- Both skip empty slots in sparse arrays.

**Complexity:** O(N) time. `map()` also allocates an output array.

## **2. What is the difference between&#x20;**`filter()`**&#x20;and&#x20;**`find()`**?**

**Answer:**

- `filter()` returns an array containing **all matching elements**.
- `find()` returns the **first matching element**, or `undefined`.

```javascript
const users = [
  { id: 1, active: false },
  { id: 2, active: true },
  { id: 3, active: true },
];

const filtered = users.filter((user) => user.active);
const found = users.find((user) => user.active);

console.log(filtered);
// [{ id: 2, active: true }, { id: 3, active: true }]

console.log(found);
// { id: 2, active: true }
```

**Interview points:**

- `find()` can stop at the first match.
- `filter()` examines all present elements.
- `find()` returns an element, not an array.
- `filter()` creates a shallow result array.

## **3. What is the difference between&#x20;**`some()`**&#x20;and&#x20;**`every()`**?**

**Answer:**

- `some()` checks whether **at least one** element satisfies a condition.
- `every()` checks whether **all** elements satisfy a condition.

```javascript
const numbers = [2, 4, 6, 7];

console.log(numbers.some((n) => n % 2 !== 0));
// true

console.log(numbers.every((n) => n % 2 === 0));
// false
```

**Important edge case:**

```javascript
console.log([].some((n) => n > 0)); // false
console.log([].every((n) => n > 0)); // true
```

Why is `every()` true for an empty array? Because there is no element that violates the condition. This is called _vacuous truth_.

**Interview points:**

- Both methods short-circuit.
- `some()` stops when it finds a truthy result.
- `every()` stops when it finds a falsy result.

## **4. Explain how&#x20;**`reduce()`**&#x20;works.**

**Answer:**

`reduce()` processes array elements and accumulates them into a single result.

Syntax:

```javascript
array.reduce((accumulator, currentValue) => {
  return updatedAccumulator;
}, initialValue);
```

**Example: Calculate sum**

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, current) => {
  return sum + current;
}, 0);

console.log(total); // 60
```

**Example: Convert array into an object**

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
];

const userMap = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(userMap);
```

**Important interview points:**

1. Always consider providing an initial value.
2. Without an initial value, the first present element becomes the accumulator.
3. Calling `reduce()` on an empty array without an initial value throws a `TypeError`.
4. Returning the accumulator is essential.
5. Avoid mutating shared state unexpectedly inside the reducer.

## **5. What is the difference between&#x20;**`slice()`**&#x20;and&#x20;**`splice()`**?**

| Feature          | `slice()`        | `splice()`                  |
| ---------------- | ---------------- | --------------------------- |
| Mutates original | No               | Yes                         |
| Purpose          | Extract elements | Add/remove/replace elements |
| Return value     | New array        | Removed elements            |
| End position     | Exclusive        | Uses delete count           |

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.slice(1, 3));
// [20, 30]

console.log(numbers);
// [10, 20, 30, 40]
```

```javascript
const numbers = [10, 20, 30, 40];

const removed = numbers.splice(1, 2);

console.log(removed); // [20, 30]
console.log(numbers); // [10, 40]
```

## **6. Explain&#x20;**`flat()`**&#x20;and&#x20;**`flatMap()`**.**

`flat()`

Flattens nested arrays up to a specified depth.

```javascript
const numbers = [1, [2, [3, [4]]]];

console.log(numbers.flat());
// [1, 2, [3, [4]]]

console.log(numbers.flat(2));
// [1, 2, 3, [4]]

console.log(numbers.flat(Infinity));
// [1, 2, 3, 4]
```

`flatMap()`

Performs a mapping operation followed by flattening one level.

```javascript
const numbers = [1, 2, 3];

const result = numbers.flatMap((num) => [num, num * 2]);

console.log(result);
// [1, 2, 2, 4, 3, 6]
```

Equivalent operation:

```javascript
const result = numbers.map((num) => [num, num * 2]).flat();
```

**Interview point:** `flatMap()` flattens exactly one level, not arbitrary nested levels.

## **7. What happens when you modify an object inside&#x20;**`map()`**?**

```javascript
const users = [
  { id: 1, active: false },
  { id: 2, active: false },
];

const updated = users.map((user) => {
  user.active = true;
  return user;
});
```

This modifies the original objects because `map()` creates a new array but does not deep-clone its elements.

**Immutable alternative:**

```javascript
const updated = users.map((user) => ({
  ...user,
  active: true,
}));
```

This is particularly important in React state updates.

## **8. What happens when you call&#x20;**`reduce()`**&#x20;without an initial value?**

```javascript
console.log([1, 2, 3].reduce((a, b) => a + b));
// 6

console.log([].reduce((a, b) => a + b));
// TypeError
```

For sparse arrays, the first present element is used as the initial accumulator.

**Recommendation:** Provide an initial value unless you have a specific reason not to.

## **9. Do array iteration methods visit sparse-array holes?**

This is a subtle JavaScript interview question.

```javascript
const values = [1, , 3];

console.log(values.map((x) => x * 2));
// [2, empty, 6]

console.log(values.filter((x) => true));
// [1, 3]

console;
```

# **JavaScript Array Methods — 10 Senior Interview Questions**

These questions test JavaScript execution semantics, callback behavior, immutability, sparse arrays, and performance.

## **1. What is the difference between&#x20;**`reduce()`**&#x20;and&#x20;**`reduceRight()`**?**

Both methods reduce an array to a single accumulated result.

- `reduce()` processes elements from left to right.
- `reduceRight()` processes elements from right to left.

**Example:**

```javascript
const numbers = ["A", "B", "C"];

const left = numbers.reduce((acc, value) => {
  return acc + value;
}, "");

const right = numbers.reduceRight((acc, value) => {
  return acc + value;
}, "");

console.log(left); // ABC
console.log(right); // CBA
```

**Practical use case:** Building nested expressions, processing right-associative operations, or evaluating structures from the end.

**Complexity:** Both are O(N) time and O(1) auxiliary space if the accumulator itself does not grow.

## **2. Why does&#x20;**`map(parseInt)`**&#x20;produce unexpected results?**

Because `map()` passes three arguments to its callback:

```javascript
callback(element, index, array);
```

But `parseInt()` accepts:

```javascript
parseInt(string, radix);
```

Therefore, the array index becomes the radix.

```javascript
const values = ["10", "10", "10"];

console.log(values.map(parseInt));
// [10, NaN, 2]
```

Explanation:

| Call                | Result |
| ------------------- | ------ |
| `parseInt("10", 0)` | 10     |
| `parseInt("10", 1)` | NaN    |
| `parseInt("10", 2)` | 2      |

**Correct approaches:**

```javascript
const result1 = values.map((value) => parseInt(value, 10));

const result2 = values.map(Number);

console.log(result1); // [10, 10, 10]
console.log(result2); // [10, 10, 10]
```

**Interview takeaway:** Be careful when passing functions directly as callbacks. Their parameter signatures may not match the arguments supplied by array methods.

## **3. What happens when an array is modified during&#x20;**`forEach()`**?**

`forEach()` captures the array's length before iteration begins.

It then checks each index in that original range. It does not dynamically extend the iteration range when elements are appended.

**Example: Adding elements**

```javascript
const numbers = [1, 2, 3];

numbers.forEach((value) => {
  if (value === 2) {
    numbers.push(4);
  }

  console.log(value);
});

// 1
// 2
// 3

console.log(numbers);
// [1, 2, 3, 4]
```

**Example: Removing elements**

```javascript
const numbers = [1, 2, 3, 4];

numbers.forEach((value, index) => {
  if (value === 2) {
    numbers.splice(index, 1);
  }

  console.log(value);
});

// 1
// 2
// 4

console.log(numbers);
// [1, 3, 4]
```

Why was `3` skipped?

- The element `2` is removed.
- The element `3` shifts into index `1`.
- The next iteration checks index `2`, which contains `4`.

**Senior interview takeaway:**

Avoid structural mutation during iteration. Prefer creating a new array:

```javascript
const result = numbers.filter((value) => value !== 2);
```

Or use a carefully controlled reverse loop when in-place removal is required.

## **4. How do&#x20;**`flat()`**&#x20;and&#x20;**`flatMap()`**&#x20;handle sparse arrays?**

Both methods remove empty slots (holes) at the levels they process.

**Example:&#x20;**`flat()`

```javascript
const values = [1, , 3, [4, , 6]];

console.log(values.flat());
// [1, 3, 4, 6]
```

`flat()` removes holes in the top-level array and in nested arrays that are flattened.

**Example:&#x20;**`flatMap()`

```javascript
const values = [1, , 3];

const result = values.flatMap((value) => [value, value * 2]);

console.log(result);
// [1, 2, 3, 6]
```

The callback is not invoked for the hole at index `1`.

**Important distinction:**

```javascript
const values = [1, [2, , 3]];

console.log(values.flatMap((value) => value));
// [1, 2, 3]
```

`flatMap()` flattens only one level, so holes at that flattened level are removed. Deeper nested arrays are not recursively flattened.

**Interview takeaway:** `flatMap()` behaves like `map()` followed by `flat(1)`.

## **5. How would you implement&#x20;**`map()`**&#x20;using&#x20;**`reduce()`**?**

**Implementation:**

```javascript
function customMap(array, callback, thisArg) {
  const result = new Array(array.length);

  array.reduce((_, value, index, originalArray) => {
    result[index] = callback.call(thisArg, value, index, originalArray);

    return undefined;
  }, undefined);

  return result;
}

const numbers = [1, 2, 3];

console.log(customMap(numbers, (num) => num * 2));
// [2, 4, 6]
```

**Sparse array test:**

```javascript
const values = [1, , 3];

const result = customMap(values, (value) => value * 2);

console.log(result);
// [2, empty, 6]

console.log(1 in result);
// false
```

Why does this preserve holes?

- `reduce()` skips empty slots.
- We allocate an output array with the original length.
- We assign only the indexes visited by `reduce()`.

This implementation assumes a normal array and an array-like callback use case. A fully specification-compatible `Array.prototype.map` polyfill needs additional handling for `null`, array-like objects, callback validation, property access, and inherited indexed properties.

## **6. How would you implement&#x20;**`filter()`**&#x20;without using built-in methods?**

**Implementation:**

```javascript
function customFilter(array, callback, thisArg) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (!(i in array)) {
      continue;
    }

    if (callback.call(thisArg, array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}

const numbers = [1, 2, 3, 4, 5, 6];

const result = customFilter(numbers, (number) => number % 2 === 0);

console.log(result);
// [2, 4, 6]
```

**Why use&#x20;**`i in array`**?**

It skips empty slots while still allowing inherited indexed properties, matching the general property-presence behavior of native array iteration methods.

**Complexity:**

- Time: O(N)
- Auxiliary space: O(K), where K is the number of matching elements.

**Interview follow-up:** How would you implement `filter()` for an iterable that does not have a `length` property? Use `for...of` instead of indexed iteration.

## **7. How can you group an array of objects by a property?**

Suppose we have employees and want to group them by department.

**Input:**

```javascript
const employees = [
  { name: "A", department: "IT" },
  { name: "B", department: "HR" },
  { name: "C", department: "IT" },
  { name: "D", department: "Finance" },
  { name: "E", department: "HR" },
];
```

**Approach 1: Using&#x20;**`reduce()`

```javascript
function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];

    if (!result[group]) {
      result[group] = [];
    }

    result[group].push(item);

    return result;
  }, Object.create(null));
}

const result = groupBy(employees, "department");

console.log(result);
```

Expected structure:

```javascript
{
    IT: [
        { name: "A", department: "IT" },
        { name: "C", department: "IT" }
    ],
    HR: [
        { name: "B", department: "HR" },
        { name: "E", department: "HR" }
    ],
    Finance: [
        { name: "D", department: "Finance" }
    ]
}
```

**Approach 2: Using&#x20;**`Map`

```javascript
function groupByMap(array, key) {
  const result = new Map();

  for (const item of array) {
    const group = item[key];

    if (!result.has(group)) {
      result.set(group, []);
    }

    result.get(group).push(item);
  }

  return result;
}
```

**When should you use&#x20;**`Map`**?**

- Keys can be any value, including objects.
- Avoids special object-property key behavior.
- Useful when group keys are not necessarily strings.

**Complexity:** O(N) expected time and O(N) space for the groups.

JavaScript also provides `Object.groupBy()` in modern runtimes, and `Map.groupBy()` when arbitrary key types are needed.

## **8. How would you remove duplicate objects based on&#x20;**`id`**?**

**Input:**

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "C" },
  { id: 3, name: "D" },
  { id: 2, name: "E" },
];
```

**Approach 1: Using&#x20;**`Set`

```javascript
function uniqueById(array) {
  const seen = new Set();

  return array.filter((user) => {
    if (seen.has(user.id)) {
      return false;
    }

    seen.add(user.id);
    return true;
  });
}

console.log(uniqueById(users));
```

Result:

```javascript
[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "D" },
];
```

This keeps the first occurrence of each ID.

**Approach 2: Using&#x20;**`Map`

```javascript
function uniqueById(array) {
  const unique = new Map();

  for (const user of array) {
    if (!unique.has(user.id)) {
      unique.set(user.id, user);
    }
  }

  return [...unique.values()];
}
```

**Important variation: Keep the last occurrence**

```javascript
function uniqueByIdKeepLast(array) {
  const unique = new Map();

  for (const user of array) {
    unique.set(user.id, user);
  }

  return [...unique.values()];
}
```

**Senior interview consideration:**

Clarify the requirement before implementing:

- Keep first or last occurrence?
- Should missing IDs be treated as duplicates?
- Are IDs strings, numbers, or mixed types?
- Should the original array be modified?

`Set` and `Map` use SameValueZero equality for keys.

## **9. Why can repeated object spreading inside&#x20;**`reduce()`**&#x20;be inefficient?**

Consider this implementation:

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "C" },
];

const result = users.reduce((acc, user) => {
  return {
    ...acc,
    [user.id]: user,
  };
}, {});
```

**Problem:**

Every iteration creates a new object and copies all existing properties.

For N elements:

- First iteration copies 0 existing properties.
- Second iteration copies 1.
- Third iteration copies 2.
- The process continues.

Total copying is approximately:

\\[ 0+1+2+\cdots +(N-1)=\frac{N(N-1)}{2} \\]

Therefore:

- Time complexity: O(N²) for this accumulation pattern.
- Space: O(N) for the final result, plus temporary allocations.

**Better implementation:**

```javascript
const result = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});
```

This mutates the local accumulator rather than creating a new object on every iteration.

- Expected time: O(N).
- Space: O(N).

**Important React distinction:**

Mutating a local accumulator is generally fine. Mutating an existing React state object is not.

```javascript
// Avoid: mutates existing state
state.users.push(newUser);

// Prefer: create a new state value
setUsers((previous) => [...previous, newUser]);
```

The key is whether the object is a locally owned accumulator or shared application state.

## **10. When would you prefer a&#x20;**`for...of`**&#x20;loop over array methods?**

Use `for...of` when you need more control over iteration.

### **Case 1: Need&#x20;**`break`**&#x20;or&#x20;**`continue`

Array callbacks such as `forEach()` cannot be stopped using `break`.

```javascript
const numbers = [1, 2, 3, 4, 5];

for (const number of numbers) {
  if (number === 3) {
    break;
  }

  console.log(number);
}

// 1
// 2
```

### **Case 2: Need&#x20;**`async/await`**&#x20;sequential execution**

```javascript
const users = [1, 2, 3];

async function processUsers() {
  for (const userId of users) {
    await fetchUser(userId);
  }
}
```

Each request completes before the next begins.

By comparison:

```javascript
users.forEach(async (userId) => {
  await fetchUser(userId);
});
```

`forEach()` does not wait for the asynchronous callbacks to finish.

For parallel execution, consider:

```javascript
await Promise.all(users.map(fetchUser));
```

### **Case 3: Working with general iterables**

`for...of` supports more than arrays:

```javascript
const set = new Set([10, 20, 30]);

for (const value of set) {
  console.log(value);
}
```

It also works with strings, Maps, generators, and other synchronous iterables.

### **Case 4: Need fine-grained control**

```javascript
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < 0) continue;

  // Custom processing
}
```

This is useful when you need indexes, reverse iteration, or custom iteration behavior.

### **Comparison**

| Requirement                 | Recommended approach |
| --------------------------- | -------------------- |
| Transform elements          | `map()`              |
| Select matching elements    | `filter()`           |
| Find first match            | `find()`             |
| Check conditions            | `some()` / `every()` |
| Accumulate a result         | `reduce()`           |
| Sequential async operations | `for...of`           |
| Early termination           | `for...of`           |
| Parallel async operations   | `Promise.all()`      |
| General iterable processing | `for...of`           |

## **Senior interview revision checklist**

**Your revision progress**

# **0/10**

reduce vs reduceRight

map(parseInt) callback arguments

Mutation during forEach

Sparse arrays and flattening

Implement map using reduce

Implement filter manually

Group objects by property

Remove duplicate objects by ID

Object spread performance in reduce

for...of vs array methods

Reset progress

**My recommendation:** Pay particular attention to callback argument signatures, sparse-array semantics, asynchronous iteration, and accumulator mutation. These are excellent topics for distinguishing a senior-level JavaScript understanding from memorizing array method syntax.

Next, we can move to **JavaScript Objects, Map, Set, WeakMap, and WeakSet — scenario-based interview questions**.
