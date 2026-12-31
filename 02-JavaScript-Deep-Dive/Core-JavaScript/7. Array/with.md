JavaScript’s `Array.prototype.with(index, value)` (introduced in ES2023) provides a clean, non-mutating way to replace a single element at a given index and return a brand-new array—eliminating the awkward `slice()` or `map()` workarounds previously required in React, Redux, and functional state updates.

### 1. Basic Syntax & Usage

`array.with(index, value)` returns a shallow copy of the array with the element at `index` replaced by `value`. The original array remains completely unchanged.

```javascript
const statuses = ['draft', 'review', 'published'];

// Replace element at index 1 immutably
const updated = statuses.with(1, 'approved');

console.log(updated);  // ['draft', 'approved', 'published']
console.log(statuses); // ['draft', 'review', 'published'] (untouched)

```

---

### 2. Negative Indexing Support

Like `Array.prototype.at()`, `with()` supports negative indices to count backward from the end of the array (`-1` is the last element):

```javascript
const steps = ['Cart', 'Shipping', 'Payment', 'Pending'];

// Update the last element without calculating steps.length - 1
const completed = steps.with(-1, 'Confirmed');

console.log(completed); // ['Cart', 'Shipping', 'Payment', 'Confirmed']

```

---

### 3. Before vs. After: Replacing Old Immutable Workarounds

Previously, updating a single item by index without mutation required verbose cloning, slicing, or mapping over every element:

```javascript
const items = ['A', 'B', 'C', 'D'];
const targetIndex = 2;
const newValue = 'X';

// ❌ Old Approach 1: Shallow copy + mutation
const copy = [...items];
copy[targetIndex] = newValue;

// ❌ Old Approach 2: Slicing and spreading
const sliced = [
  ...items.slice(0, targetIndex),
  newValue,
  ...items.slice(targetIndex + 1),
];

// ❌ Old Approach 3: Mapping (iterates over all items unnecessarily)
const mapped = items.map((item, i) => (i === targetIndex ? newValue : item));

// ✅ Modern Approach: Direct, readable, single-step
const clean = items.with(targetIndex, newValue);

```

---

### 4. Practical Pattern: Updating Objects in React / State Management

Because `with()` performs a **shallow copy**, you can combine it with object spread (`{ ... }`) to cleanly update a specific object inside a state array:

```javascript
const todos = [
  { id: 1, text: 'Write tests', done: false },
  { id: 2, text: 'Ship release', done: false },
];

function toggleTodo(list, index) {
  return list.with(index, {
    ...list[index],
    done: !list[index].done,
  });
}

const nextTodos = toggleTodo(todos, 0);
// [{ id: 1, text: 'Write tests', done: true }, { id: 2, text: 'Ship release', done: false }]

```

**Chaining with other ES2023 non-mutating methods:**
`with()` pairs seamlessly with `toSorted()`, `toReversed()`, and `toSpliced()` to build immutable transformation pipelines:

```javascript
const leaderboard = [120, 450, 310];

// Update score at index 0, then sort descending without mutating original
const updatedRankings = leaderboard
  .with(0, 500)
  .toSorted((a, b) => b - a); // [500, 450, 310]

```

---

### 5. Key Edge Cases & Rules

* **Out-of-bounds indices throw a `RangeError`:** Unlike bracket assignment (`arr[99] = 'x'`, which creates sparse arrays), `arr.with(99, 'x')` throws a `RangeError: Invalid index` if `index >= array.length` or `index < -array.length`.
* **Sparse arrays become dense:** If the source array has empty slots (`[1, , 3]`), `.with()` fills unvisited empty slots with `undefined` in the returned array (`[1, undefined, 'x']`).
* **TypeScript support:** Built into TypeScript 5.2+ when `"lib": ["ES2023"]` or `"ESNext"` is enabled in `tsconfig.json`.

# **JavaScript&#x20;**`Array.prototype.with()`**&#x20;– Senior Interview Explanation**

Your notes are correct. `Array.prototype.with()` is an ES2023 feature that provides an immutable way to replace an array element by index.

Let's cover the important implementation details, alternatives, React use cases, and senior-level interview questions.

## **1. Basic syntax**

```javascript
const numbers = [10, 20, 30, 40];

const updated = numbers.with(2, 99);

console.log(updated);
// [10, 20, 99, 40]

console.log(numbers);
// [10, 20, 30, 40]
```

**Key points:**

* Returns a new array.
* Does not modify the original array.
* Replaces exactly one element.
* Performs a shallow copy.
* Supports negative indexing.

## **2. How does negative indexing work?**

Negative indices count backward from the end.

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.with(-1, 100));
// [10, 20, 30, 100]

console.log(arr.with(-2, 100));
// [10, 20, 100, 40]

console.log(arr.with(-4, 100));
// [100, 20, 30, 40]
```

Equivalent index calculation:

```javascript
const actualIndex = index < 0
    ? arr.length + index
    : index;
```

## **3. Alternative approaches before&#x20;**`with()`

There are several ways to replace an element immutably.

### **Approach A – Using spread and mutation on the copy**

```javascript
function updateArray(arr, index, value) {
    const result = [...arr];

    result[index] = value;

    return result;
}
```

### **Approach B – Using slice()**

```javascript
function updateArray(arr, index, value) {
    return [
        ...arr.slice(0, index),
        value,
        ...arr.slice(index + 1)
    ];
}
```

### **Approach C – Using map()**

```javascript
function updateArray(arr, index, value) {
    return arr.map((item, i) =>
        i === index ? value : item
    );
}
```

### **Approach D – Using with()**

```javascript
function updateArray(arr, index, value) {
    return arr.with(index, value);
}
```

| Approach            | Mutates original? | Creates new array? |
| ------------------- | ----------------- | ------------------ |
| Spread + assignment | No                | Yes                |
| Slice + spread      | No                | Yes                |
| Map                 | No                | Yes                |
| with()              | No                | Yes                |

All these approaches have O(n) time complexity and O(n) output space.

## **4. Practical React example – Updating an item**

Suppose we have a list of tasks:

```javascript
const todos = [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Learn JavaScript', completed: false },
    { id: 3, text: 'Practice interviews', completed: false }
];
```

We want to update the second task.

```javascript
function updateTodo(todos, index) {
    return todos.with(index, {
        ...todos[index],
        completed: true
    });
}
```

React implementation:

```javascript
import { useState } from 'react';

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React', completed: false },
        { id: 2, text: 'Learn JavaScript', completed: false },
        { id: 3, text: 'Practice interviews', completed: false }
    ]);

    const toggleTodo = (index) => {
        setTodos(previous =>
            previous.with(index, {
                ...previous[index],
                completed: !previous[index].completed
            })
        );
    };

    return (
        <div>
            {todos.map((todo, index) => (
                <div key={todo.id}>
                    <span>
                        {todo.text} - {todo.completed ? 'Done' : 'Pending'}
                    </span>

                    <button onClick={() => toggleTodo(index)}>
                        Toggle
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TodoList;
```

**Senior-level point:** Use the functional state updater (`previous => ...`) so that the update is based on the latest state rather than a potentially stale value.

## **5. Important edge cases**

### **A. Out-of-range index**

```javascript
const arr = [10, 20, 30];

arr.with(5, 100);
```

Throws:

```plaintext
RangeError: Invalid index
```

Unlike direct assignment:

```javascript
const result = [...arr];

result[5] = 100;

console.log(result);
// [10, 20, 30, empty × 2, 100]
```

### **B. Sparse arrays**

```javascript
const arr = [10, , 30];

const result = arr.with(2, 100);

console.log(result);
// [10, undefined, 100]
```

The returned array is dense: existing holes become explicit `undefined` values.

### **C. Shallow copying**

```javascript
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];

const updated = users.with(0, {
    ...users[0],
    name: 'John'
});

console.log(users[0].name);
// Alice

console.log(updated[0].name);
// John

console.log(updated[1] === users[1]);
// true
```

The unchanged object at index 1 is still shared by reference.

### **D. Empty array**

```javascript
[].with(0, 10);
```

Throws a `RangeError`, because index 0 does not exist.

## **6. Difference between ES2023 immutable array methods**

JavaScript introduced four useful non-mutating array methods.

| Method         | Purpose                                  | Mutating alternative |
| -------------- | ---------------------------------------- | -------------------- |
| `toSorted()`   | Returns sorted copy                      | `sort()`             |
| `toReversed()` | Returns reversed copy                    | `reverse()`          |
| `toSpliced()`  | Returns copy with elements added/removed | `splice()`           |
| `with()`       | Returns copy with one element replaced   | Indexed assignment   |

Example:

```javascript
const numbers = [30, 10, 20];

const sorted = numbers.toSorted();
const reversed = numbers.toReversed();
const replaced = numbers.with(0, 100);
const removed = numbers.toSpliced(1, 1);

console.log(sorted);   // [10, 20, 30]
console.log(reversed); // [20, 10, 30]
console.log(replaced); // [100, 10, 20]
console.log(removed);  // [30, 20]

console.log(numbers);  // [30, 10, 20]
```

## **7. Implement your own&#x20;**`with()`**&#x20;method**

A useful interview exercise is implementing the same behavior without using the native method.

```javascript
function customWith(arr, index, value) {
    const length = arr.length;

    let actualIndex = Number(index);

    if (Number.isNaN(actualIndex)) {
        actualIndex = 0;
    } else {
        actualIndex = Math.trunc(actualIndex);
    }

    if (actualIndex < 0) {
        actualIndex += length;
    }

    if (actualIndex < 0 || actualIndex >= length) {
        throw new RangeError('Invalid index');
    }

    const result = Array.from(arr);

    result[actualIndex] = value;

    return result;
}
```

Example:

```javascript
console.log(customWith([10, 20, 30], -1, 99));
// [10, 20, 99]
```

This reproduces the common array behavior, but it is not a complete specification-level polyfill: native `with()` also has detailed rules for index conversion, array-like receivers, and property access.

## **8. Advanced interview questions**

**Q1. Does&#x20;**`with()`**&#x20;perform a deep copy?**

No. It creates a shallow copy. Nested objects remain shared unless explicitly copied.

**Q2. Does&#x20;**`with()`**&#x20;mutate the original array?**

No. It returns a new array.

**Q3. What is the time complexity?**

O(n) time and O(n) additional space because a new array is created.

**Q4. What happens if the index is negative?**

It counts backward from the end. For example, `-1` represents the last element.

**Q5. What happens if the index is outside the array bounds?**

A `RangeError` is thrown.

**Q6. What happens when the array contains objects?**

The array is copied, but unchanged objects retain their original references.

**Q7. Can&#x20;**`with()`**&#x20;replace multiple elements at once?**

No. It replaces one element. For multiple replacements, chain calls or create a new array using `map()`.

```javascript
const result = [10, 20, 30, 40]
    .with(0, 100)
    .with(2, 300);

console.log(result);
// [100, 20, 300, 40]
```

**Q8. Is&#x20;**`with()`**&#x20;supported in older browsers?**

It depends on the JavaScript runtime. Check compatibility or provide a polyfill for older environments.

**Q9. What is the difference between&#x20;**`with()`**&#x20;and&#x20;**`map()`**?**

`with()` replaces one position directly. `map()` iterates over the array and can transform every element.

**Q10. Can&#x20;**`with()`**&#x20;be used directly with React state?**

Yes, provided the runtime supports it. Use a functional updater when the next state depends on the previous state.

## **9. Quick interview practice**

**Test your understanding**

0/4 answered

**1. What does [1, 2, 3].with(-1, 9) return?**

[9, 2, 3]

[1, 2, 9]

[1, 9, 3]

**2. Does with() perform a deep copy?**

Yes

No, it performs a shallow copy

It mutates nested objects

**3. What happens with [1, 2].with(5, 9)?**

Adds an element

Returns undefined

Throws RangeError

**4. What is the time complexity of with()?**

O(1)

O(log n)

O(n)

**Final interview takeaway:** `with()` is particularly useful in React and Redux because it makes single-index immutable updates more readable. However, understand its O(n) copying cost, shallow-copy behavior, negative indexing, and out-of-bounds errors.
