***Array Mutation.md***

JavaScript array methods generally fall into two categories: **mutating** (methods that alter the original array in place) and **non-mutating** (methods that return a new array or value without modifying the original).

Here is the complete breakdown of standard array methods categorized by behavior.

---

### Non-Mutating Methods (Return a New Array / Copy)

These methods leave the original array untouched and return a brand-new array with the result.

| Method             | Description                                                       |
| ------------------ | ----------------------------------------------------------------- |
| **`map()`**        | Transforms elements and returns a new array of the same length.   |
| **`filter()`**     | Selects elements passing a test and returns a new filtered array. |
| **`slice()`**      | Extracts a section of an array and returns it as a new array.     |
| **`concat()`**     | Joins two or more arrays together into a new array.               |
| **`flat()`**       | Flattens nested arrays up to a specified depth into a new array.  |
| **`flatMap()`**    | Maps each element and flattens the result into a new array.       |
| **`toSorted()`**   | Non-mutating version of `sort()` (ES2023+).                       |
| **`toReversed()`** | Non-mutating version of `reverse()` (ES2023+).                    |
| **`toSpliced()`**  | Non-mutating version of `splice()` (ES2023+).                     |
| **`with()`**       | Non-mutating element replacement at an index (ES2023+).           |

> **Note on ES2023+ Copy Methods:** Modern JavaScript introduced `toSorted()`, `toReversed()`, `toSpliced()`, and `with()` specifically so developers can perform sorting, reversing, splicing, and replacing without mutating the source array.

---

### Mutating Methods (Modify the Original Array In-Place)

These methods directly change the original array in memory and typically return the modified element, deleted elements, or the new array length.

| Method             | Description                                                      | Returns                   |
| ------------------ | ---------------------------------------------------------------- | ------------------------- |
| **`push()`**       | Adds items to the end of the array.                              | New array length          |
| **`pop()`**        | Removes the last item from the array.                            | The removed element       |
| **`unshift()`**    | Adds items to the beginning of the array.                        | New array length          |
| **`shift()`**      | Removes the first item from the array.                           | The removed element       |
| **`splice()`**     | Adds, removes, or replaces elements in place.                    | Array of deleted elements |
| **`sort()`**       | Sorts elements in place.                                         | The mutated array itself  |
| **`reverse()`**    | Reverses elements in place.                                      | The mutated array itself  |
| **`fill()`**       | Fills elements with a static value.                              | The mutated array itself  |
| **`copyWithin()`** | Copies array elements to another position within the same array. | The mutated array itself  |

---

### Non-Mutating Methods (Return Non-Array Values)

These methods iterate over or inspect the array and return a single calculated value (primitive, object, or boolean) without modifying the original array:

* **Aggregators/Calculators:** `reduce()`, `reduceRight()`
* **Search / Lookups:** `find()`, `findIndex()`, `findLast()`, `findLastIndex()`, `indexOf()`, `lastIndexOf()`, `at()`
* **Boolean Checks:** `includes()`, `some()`, `every()`
* **Formatters / Iterators:** `join()`, `keys()`, `values()`, `entries()`

---

### Quick Comparison Example

```javascript
const original = [3, 1, 2];

// ❌ MUTATING: sort() changes `original` directly
original.sort(); 
console.log(original); // [1, 2, 3] (Original changed!)

const numbers = [3, 1, 2];

// ✅ NON-MUTATING: toSorted() creates a copy (ES2023)
const sorted = numbers.toSorted();
console.log(sorted);  // [1, 2, 3]
console.log(numbers); // [3, 1, 2] (Original unchanged)

```

Introduced in **ECMAScript 2023 (ES2023)**, the change-array-by-copy methods—`toSorted()`, `toReversed()`, `toSpliced()`, and `with()`—allow you to perform array operations without mutating the original array.

Instead of modifying the target array in place (like `sort()`, `reverse()`, and `splice()`), these methods return a **shallow copy** with the modifications applied.

---

## 1. `toSorted()`

`toSorted()` is the non-mutating alternative to `sort()`. It sorts the array elements and returns a new sorted array.

### Syntax

```javascript
array.toSorted(compareFn)

```

### Example

```javascript
const months = ['Mar', 'Jan', 'Feb', 'Dec'];

// Traditional sort() mutates original
// const mutated = months.sort(); // Modifies `months` directly!

// ES2023 toSorted() returns a new array
const sortedMonths = months.toSorted();

console.log(sortedMonths); // ['Dec', 'Feb', 'Jan', 'Mar']
console.log(months);       // ['Mar', 'Jan', 'Feb', 'Dec'] (Original is unchanged)

// Custom comparator for numbers
const scores = [40, 100, 1, 5, 25];
const ascendingScores = scores.toSorted((a, b) => a - b);

console.log(ascendingScores); // [1, 5, 25, 40, 100]
console.log(scores);          // [40, 100, 1, 5, 25]

```

---

## 2. `toReversed()`

`toReversed()` is the non-mutating alternative to `reverse()`. It reverses the order of elements and returns a new array.

### Syntax

```javascript
array.toReversed()

```

### Example

```javascript
const items = [1, 2, 3, 4, 5];

const reversedItems = items.toReversed();

console.log(reversedItems); // [5, 4, 3, 2, 1]
console.log(items);         // [1, 2, 3, 4, 5] (Original is unchanged)

```

---

## 3. `toSpliced()`

`toSpliced()` is the non-mutating alternative to `splice()`. It can remove, replace, or insert elements at a given index and returns a new array containing the result.

> **Note on return value:** While `splice()` returns an array of *deleted items*, `toSpliced()` returns the *entire new array*.

### Syntax

```javascript
array.toSpliced(start, deleteCount, item1, item2, ...)

```

### Examples

#### A. Removing elements

```javascript
const animals = ['Dog', 'Cat', 'Elephant', 'Tiger'];

// Start at index 1, delete 2 elements ('Cat', 'Elephant')
const fewerAnimals = animals.toSpliced(1, 2);

console.log(fewerAnimals); // ['Dog', 'Tiger']
console.log(animals);      // ['Dog', 'Cat', 'Elephant', 'Tiger']

```

#### B. Inserting elements without deleting

```javascript
const colors = ['Red', 'Blue'];

// Start at index 1, delete 0 elements, insert 'Green' and 'Yellow'
const updatedColors = colors.toSpliced(1, 0, 'Green', 'Yellow');

console.log(updatedColors); // ['Red', 'Green', 'Yellow', 'Blue']
console.log(colors);        // ['Red', 'Blue']

```

#### C. Replacing elements

```javascript
const numbers = [10, 20, 999, 40];

// Replace index 2 with 30
const correctedNumbers = numbers.toSpliced(2, 1, 30);

console.log(correctedNumbers); // [10, 20, 30, 40]

```

---

## 4. `with()`

`with()` is the non-mutating equivalent of using bracket notation (`arr[index] = value`) to modify a single element at a specific index. It returns a new array with the item at `index` replaced by `value`.

### Syntax

```javascript
array.with(index, value)

```

### Example

```javascript
const shoppingList = ['Milk', 'Bread', 'Eggs', 'Butter'];

// Replace index 1 ('Bread') with 'Bagels'
const updatedList = shoppingList.with(1, 'Bagels');

console.log(updatedList);   // ['Milk', 'Bagels', 'Eggs', 'Butter']
console.log(shoppingList);  // ['Milk', 'Bread', 'Eggs', 'Butter']

// Supports negative indices (counts from the end)
// Index -1 refers to the last element ('Butter')
const listWithJuice = shoppingList.with(-1, 'Juice');

console.log(listWithJuice); // ['Milk', 'Bread', 'Eggs', 'Juice']

```

---

## Summary Comparison

| Old Mutating Method                  | ES2023 Non-Mutating Alternative         | Primary Action                 |
| ------------------------------------ | --------------------------------------- | ------------------------------ |
| `arr.sort(fn)`                       | `arr.toSorted(fn)`                      | Sort elements                  |
| `arr.reverse()`                      | `arr.toReversed()`                      | Reverse array order            |
| `arr.splice(start, count, ...items)` | `arr.toSpliced(start, count, ...items)` | Add/Remove/Replace items       |
| `arr[index] = value`                 | `arr.with(index, value)`                | Replace a single item by index |

The key behavioral difference between the traditional mutating array methods (`sort`, `reverse`, `splice`) and the ES2023 copy-based methods (`toSorted`, `toReversed`, `toSpliced`, `with`) is **how they treat empty slots (sparse arrays)**.

Traditional array methods retain or propagate empty slots, maintaining the array's "sparseness." In contrast, all ES2023 non-mutating methods **dense-ify** the array—they read empty slots as `undefined` and write `undefined` into those positions in the newly created array.

---

### 1. `toSorted()` vs. `sort()`

* **`sort()` (Mutating):** Preserves empty slots and moves them all to the end of the array without passing them to the comparison function.
* **`toSorted()` (Non-Mutating):** Treats empty slots as `undefined`, sorts them to the end (since `undefined` values are sorted to the end in JavaScript), and writes actual `undefined` values into those positions in the new array.

```javascript
const sparse = [3, , 1, , 2]; // Length 5 with empty slots at index 1 and 3

// Traditional sort()
const mutatingResult = [...sparse].sort();
console.log(mutatingResult);      // [1, 2, 3, empty × 2]
console.log(1 in mutatingResult); // false (index 1 is an empty slot)

// ES2023 toSorted()
const denseResult = sparse.toSorted();
console.log(denseResult);      // [1, 2, 3, undefined, undefined]
console.log(3 in denseResult); // true (index 3 holds actual `undefined`)

```

---

### 2. `toReversed()` vs. `reverse()`

* **`reverse()` (Mutating):** Swaps indices while maintaining sparse holes. If index 0 has a value and index 4 is empty, swapping them leaves index 0 empty and index 4 with the value.
* **`toReversed()` (Non-Mutating):** Converts any empty slot into `undefined` at its reversed index position in the new array.

```javascript
const sparse = ['a', , 'c']; // Length 3, empty at index 1

// Traditional reverse()
const mutatingResult = [...sparse].reverse();
console.log(mutatingResult);      // ['c', empty, 'a']
console.log(1 in mutatingResult); // false

// ES2023 toReversed()
const denseResult = sparse.toReversed();
console.log(denseResult);      // ['c', undefined, 'a']
console.log(1 in denseResult); // true (empty slot converted to `undefined`)

```

---

### 3. `toSpliced()` vs. `splice()`

* **`splice()` (Mutating):** Retains empty slots in any unaffected regions of the original array.
* **`toSpliced()` (Non-Mutating):** Converts any untouched empty slots in the array into `undefined` in the returned copy.

```javascript
const sparse = [1, , 3, , 5];

// ES2023 toSpliced() deleting 1 item at index 0
const result = sparse.toSpliced(0, 1);

console.log(result);      // [undefined, 3, undefined, 5]
console.log(0 in result); // true (index 0 is now explicit `undefined`, not empty)

```

---

### 4. `with()` vs. Bracket Assignment (`arr[i] = val`)

* **Bracket Assignment (Mutating):** Assigning `arr[0] = 'x'` modifies index 0 without filling empty slots elsewhere in a sparse array.
* **`with()` (Non-Mutating):** Copies the entire array first, converting all empty slots to `undefined`, then assigns the new value at the specified index.

```javascript
const sparse = [, , 'c']; // Length 3, empty at indices 0 and 1

// Bracket assignment
const mutated = [...sparse];
mutated[0] = 'a';
console.log(mutated);      // ['a', empty, 'c']
console.log(1 in mutated); // false

// ES2023 with()
const dense = sparse.with(0, 'a');
console.log(dense);      // ['a', undefined, 'c']
console.log(1 in dense); // true (index 1 is now explicit `undefined`)

```

---

### Summary Table

| Method                                                   | Handles Empty Slots By:               | Resulting Array Type            |
| -------------------------------------------------------- | ------------------------------------- | ------------------------------- |
| `sort()` / `reverse()` / `splice()`                      | Preserving empty holes                | **Sparse** (holes remain holes) |
| `toSorted()` / `toReversed()` / `toSpliced()` / `with()` | Converting empty slots to `undefined` | **Dense** (no empty holes)      |

A **sparse array** in JavaScript is an array where the elements are not contiguous—meaning it has "holes" or unassigned indices where no value or property exists at all.

Unlike a dense array (where every index from `0` to `length - 1` holds a defined value, even if that value is `null` or `undefined`), a sparse array's `length` property is greater than the actual number of elements stored in memory.

---

### Key Difference: Empty Slots vs. `undefined`

In JavaScript, an empty slot is **not** the same as an element set to `undefined`.

```javascript
const dense = [undefined, undefined];
const sparse = [, ,];

console.log(dense.length);  // 2
console.log(sparse.length); // 2

// Checking property existence on the array object
console.log(0 in dense);  // true  (index 0 exists and contains `undefined`)
console.log(0 in sparse); // false (index 0 does NOT exist; it is a hole)

```

---

### How Sparse Arrays Are Created

Sparse arrays are usually created unintentionally through one of four common patterns:

#### 1. Array Literals with Omitted Values (Elision)

Leaving extra commas in an array literal creates empty slots:

```javascript
const arr = [1, , 3]; // Missing index 1

```

#### 2. The `Array(n)` Constructor

Calling `Array(length)` with a single numeric argument creates an array of that length filled entirely with empty holes:

```javascript
const arr = new Array(3); // Creates 3 empty slots, NOT [undefined, undefined, undefined]

```

#### 3. Writing to an Index Beyond the Current Length

Assigning a value to an index higher than `arr.length - 1` automatically expands `length` and leaves holes in the gap:

```javascript
const arr = [1, 2];
arr[5] = 6; // Automatically expands length to 6
console.log(arr); // [1, 2, <3 empty items>, 6]

```

#### 4. Using `delete` on an Array Element

Using the `delete` operator on an array deletes the key at that index rather than shortening the array, leaving a hole behind:

```javascript
const arr = ['a', 'b', 'c'];
delete arr[1]; // Deletes index 1 without re-indexing
console.log(arr); // ['a', <1 empty item>, 'c']

```

---

### Why You Should Avoid Sparse Arrays

#### 1. Inconsistent and Confusing Method Behavior

Built-in JavaScript array methods handle empty slots inconsistently:

* **Skipped entirely:** `forEach()`, `map()`, `filter()`, `reduce()`, `every()`, and `some()` skip empty slots altogether during iteration.
* **Converted to `undefined`:** `find()`, `findIndex()`, `includes()`, `Array.from()`, spread syntax (`[...arr]`), and ES2023 copy methods (`toSorted()`, `toReversed()`, `with()`) treat empty slots as `undefined`.
* **Preserved:** `reverse()`, `sort()`, and `slice()` preserve holes.

**Example of unexpected `map()` behavior:**

```javascript
const sparse = new Array(3); // [empty × 3]

// The callback NEVER runs because map() skips empty slots!
const result = sparse.map(() => "hello");

console.log(result); // [empty × 3] (Expected ['hello', 'hello', 'hello'])

```

#### 2. V8 / Engine Performance Penalties

Modern JavaScript engines like V8 optimize arrays based on continuous memory layout types (e.g., *PACKED_SMI*, *PACKED_ELEMENTS*).

When an array becomes sparse, V8 transitions the array internally to a **HOLEY** or **DICTIONARY** (hash table) mode. This degrades lookup speeds from fast, contiguous memory offsets $O(1)$ to key-value property lookups on an object. Once an array becomes sparse/holey, engines usually cannot transition it back to a fast packed layout.

#### 3. Bug-Prone Code

Sparse arrays cause subtle bugs when checking values or looping with standard `for` loops vs. higher-order methods:

```javascript
const sparse = [1, , 3];

// Method 1: Higher-order method (skips hole)
sparse.forEach(x => console.log(x)); 
// Logs: 1, 3

// Method 2: Traditional for-loop (evaluates hole as undefined)
for (let i = 0; i < sparse.length; i++) {
  console.log(sparse[i]); 
}
// Logs: 1, undefined, 3

```

---

### How to Create Dense Arrays Correctly

Instead of using `new Array(n)` or sparse assignments, use modern dense initializer patterns:

```javascript
// ✅ Use Array.fill()
const dense1 = new Array(3).fill(null); // [null, null, null]

// ✅ Use Array.from()
const dense2 = Array.from({ length: 3 }, (_, i) => i + 1); // [1, 2, 3]

// ✅ Use Spread syntax on a sparse array to flatten holes to `undefined`
const dense3 = [...new Array(3)]; // [undefined, undefined, undefined]

```

# **JavaScript Array Mutation – Complete Interview Guide**

Your notes cover an important senior JavaScript interview topic: **mutating vs non-mutating array methods**, ES2023 immutable array methods, and sparse arrays.

The concepts are correct overall, but there are a few important technical details to refine. Let's organize them into interview-ready explanations, practical examples, alternative approaches, and edge cases.

## **1. Mutating vs non-mutating array methods**

The most important distinction is whether a method changes the original array.

### **Mutating methods**

These methods modify the existing array.

| Method         | Purpose                    | Return value     |
| -------------- | -------------------------- | ---------------- |
| `push()`       | Add to end                 | New length       |
| `pop()`        | Remove from end            | Removed element  |
| `unshift()`    | Add to beginning           | New length       |
| `shift()`      | Remove from beginning      | Removed element  |
| `splice()`     | Insert/remove/replace      | Deleted elements |
| `sort()`       | Sort elements              | Same array       |
| `reverse()`    | Reverse elements           | Same array       |
| `fill()`       | Fill with a value          | Same array       |
| `copyWithin()` | Copy elements within array | Same array       |

Example:

```javascript
const numbers = [3, 1, 2];

const result = numbers.sort((a, b) => a - b);

console.log(numbers); // [1, 2, 3]
console.log(result);  // [1, 2, 3]

console.log(numbers === result); // true
```

Notice that `sort()` returns the same array reference.

### **Non-mutating methods**

| Method         | Purpose                             | Return value |
| -------------- | ----------------------------------- | ------------ |
| `map()`        | Transform                           | New array    |
| `filter()`     | Select elements                     | New array    |
| `slice()`      | Extract elements                    | New array    |
| `concat()`     | Combine arrays                      | New array    |
| `flat()`       | Flatten nested arrays               | New array    |
| `flatMap()`    | Map and flatten one level           | New array    |
| `toSorted()`   | Sort without mutation               | New array    |
| `toReversed()` | Reverse without mutation            | New array    |
| `toSpliced()`  | Insert/remove without mutation      | New array    |
| `with()`       | Replace an element without mutation | New array    |

Example:

```javascript
const numbers = [3, 1, 2];

const result = numbers.toSorted((a, b) => a - b);

console.log(numbers); // [3, 1, 2]
console.log(result);  // [1, 2, 3]

console.log(numbers === result); // false
```

**Important:** Non-mutating methods generally make shallow copies. They do not deep-clone nested objects.

## **2. ES2023 immutable array methods**

These four methods are particularly important for modern JavaScript and React interviews.

## **Mutating vs immutable alternatives**

**Sort elements**

sort()

Mutates

toSorted()

New array

**Reverse elements**

reverse()

Mutates

toReversed()

New array

**Insert, remove, replace**

splice()

Mutates

toSpliced()

New array

**Replace one element**

arr[index] = value

Mutates

with(index, value)

New array

### **A.&#x20;**`toSorted()`

```javascript
const numbers = [40, 10, 30, 20];

const sorted = numbers.toSorted((a, b) => a - b);

console.log(sorted);  // [10, 20, 30, 40]
console.log(numbers); // [40, 10, 30, 20]
```

Alternative for older JavaScript environments:

```javascript
const sorted = [...numbers].sort((a, b) => a - b);
```

### **B.&#x20;**`toReversed()`

```javascript
const numbers = [1, 2, 3, 4];

const reversed = numbers.toReversed();

console.log(reversed); // [4, 3, 2, 1]
console.log(numbers);  // [1, 2, 3, 4]
```

Alternative:

```javascript
const reversed = [...numbers].reverse();
```

### **C.&#x20;**`toSpliced()`

```javascript
const numbers = [10, 20, 30, 40];

const updated = numbers.toSpliced(1, 2, 99);

console.log(updated); // [10, 99, 40]
console.log(numbers); // [10, 20, 30, 40]
```

Alternative:

```javascript
const updated = [...numbers];

updated.splice(1, 2, 99);
```

### **D.&#x20;**`with()`

```javascript
const numbers = [10, 20, 30];

const updated = numbers.with(1, 99);

console.log(updated); // [10, 99, 30]
console.log(numbers); // [10, 20, 30]
```

Alternative:

```javascript
const updated = numbers.map((value, index) =>
    index === 1 ? 99 : value
);
```

**Interview tip:** `with()` supports negative indexes, such as `numbers.with(-1, 99)`, but throws a `RangeError` when the normalized index is outside the array bounds.

## **3. Important correction: Sparse arrays and ES2023 methods**

This is a common interview trap. There is an error in the examples in your notes: using spread syntax before `sort()` or `reverse()` already converts holes into explicit `undefined` values.

For example:

```javascript
const sparse = [3, , 1];

const copy = [...sparse];

console.log(1 in copy); // true
```

Therefore, this does not demonstrate how `sort()` preserves holes:

```javascript
[...sparse].sort();
```

Use `slice()` to make a shallow copy while preserving holes.

### **A.&#x20;**`sort()`**&#x20;vs&#x20;**`toSorted()`

```javascript
const sparse = [3, , 1];

// Mutating sort on a hole-preserving copy
const sorted1 = sparse.slice().sort((a, b) => a - b);

// Non-mutating ES2023 method
const sorted2 = sparse.toSorted((a, b) => a - b);

console.log(sorted1); // [1, 3, empty]
console.log(sorted2); // [1, 3, undefined]

console.log(2 in sorted1); // false
console.log(2 in sorted2); // true
```

### **B.&#x20;**`reverse()`**&#x20;vs&#x20;**`toReversed()`

```javascript
const sparse = ["a", , "c"];

const reversed1 = sparse.slice().reverse();
const reversed2 = sparse.toReversed();

console.log(reversed1); // ["c", empty, "a"]
console.log(reversed2); // ["c", undefined, "a"]

console.log(1 in reversed1); // false
console.log(1 in reversed2); // true
```

### **C.&#x20;**`splice()`**&#x20;vs&#x20;**`toSpliced()`

```javascript
const sparse = [1, , 3, , 5];

const result1 = sparse.slice();
result1.splice(0, 1);

const result2 = sparse.toSpliced(0, 1);

console.log(result1); // [empty, 3, empty, 5]
console.log(result2); // [undefined, 3, undefined, 5]

console.log(0 in result1); // false
console.log(0 in result2); // true
```

### **D. Bracket assignment vs&#x20;**`with()`

```javascript
const sparse = [, , "c"];

const mutated = sparse.slice();
mutated[0] = "a";

const copied = sparse.with(0, "a");

console.log(mutated); // ["a", empty, "c"]
console.log(copied);  // ["a", undefined, "c"]

console.log(1 in mutated); // false
console.log(1 in copied);  // true
```

### **Sparse-array behavior comparison**

| Method                   | How it handles holes                              |
| ------------------------ | ------------------------------------------------- |
| `map()`                  | Skips holes and preserves them in result          |
| `filter()`               | Skips holes; output is compact                    |
| `reduce()`               | Skips holes                                       |
| `forEach()`              | Skips holes                                       |
| `some()` / `every()`     | Skip holes                                        |
| `find()` / `findIndex()` | Visit holes as `undefined`                        |
| `includes()`             | Treats holes as `undefined`                       |
| `indexOf()`              | Skips holes                                       |
| `slice()`                | Preserves holes                                   |
| `concat()`               | Preserves holes                                   |
| `sort()`                 | Moves holes to the end                            |
| `reverse()`              | Preserves holes                                   |
| `flat()`                 | Removes holes at flattened levels                 |
| `toSorted()`             | Converts holes to `undefined`                     |
| `toReversed()`           | Converts holes to `undefined`                     |
| `toSpliced()`            | Converts holes in copied positions to `undefined` |
| `with()`                 | Converts holes to `undefined`                     |
| Spread syntax            | Converts holes to `undefined`                     |
| `Array.from()`           | Converts holes to `undefined`                     |

**Important distinction:** An empty slot and an explicitly stored `undefined` are different.

```javascript
const a = [,];
const b = [undefined];

console.log(a.length === b.length); // true

console.log(0 in a); // false
console.log(0 in b); // true

console.log(a.includes(undefined)); // true
console.log(a.indexOf(undefined));  // -1
```

## **4. What exactly is a sparse array?**

A sparse array is an array with missing indexed properties.

### **Four ways to create sparse arrays**

**1. Array literal**

```javascript
const arr = [10, , 30];

console.log(arr.length); // 3
```

**2. Array constructor**

```javascript
const arr = new Array(3);

console.log(arr.length); // 3
console.log(0 in arr);   // false
```

**3. Assigning a value beyond the current length**

```javascript
const arr = [10, 20];

arr[5] = 60;

console.log(arr);
// [10, 20, empty × 3, 60]
```

**4. Using delete**

```javascript
const arr = ["A", "B", "C"];

delete arr[1];

console.log(arr);
// ["A", empty, "C"]

console.log(arr.length); // 3
```

`delete` removes the property but does not reduce the array length or shift subsequent elements.

If you want to remove an element and shift the remaining elements, use `splice()`:

```javascript
const arr = ["A", "B", "C"];

arr.splice(1, 1);

console.log(arr); // ["A", "C"]
```

## **5. Why should you avoid unnecessary sparse arrays?**

### **Reason 1: Inconsistent method behavior**

Consider:

```javascript
const arr = [1, , 3];

arr.forEach(value => console.log(value));
```

Output:

```plaintext
1
3
```

But with an indexed loop:

```javascript
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```

Output:

```plaintext
1
undefined
3
```

This difference can introduce unexpected bugs.

### **Reason 2: Performance considerations**

JavaScript engines such as V8 optimize arrays using internal element representations.

Packed arrays and holey arrays can have different optimization characteristics. Very sparse arrays may also use dictionary-like representations.

However, avoid claiming that every sparse array automatically changes to a hash table or that its lookups necessarily change from O(1) to O(n). Those are not universal guarantees.

**Interview takeaway:** Prefer dense arrays when practical, but don't assume sparse arrays always cause a measurable performance problem. Benchmark actual application workloads.

### **Reason 3: React state updates**

Consider:

```javascript
const [users, setUsers] = useState([
    "John",
    "David",
    "Alex"
]);

// Bad: mutates existing state
users.splice(1, 1);

setUsers(users);
```

This reuses the original array reference. React may skip rendering because the state value is `Object.is`-equal to the previous value.

Better:

```javascript
setUsers(previous =>
    previous.toSpliced(1, 1)
);
```

Alternative for environments without ES2023 support:

```javascript
setUsers(previous =>
    previous.filter((_, index) => index !== 1)
);
```

Both create a new array and preserve the original state.

## **6. Real-world React examples: Choosing the right array method**

These are common situations in senior React interviews.

### **Scenario 1: Update one employee**

Use `with()` when updating a primitive value at a known index.

```javascript
const employees = ["John", "David", "Alex"];

const updated = employees.with(1, "Michael");

console.log(updated);
// ["John", "Michael", "Alex"]
```

Alternative:

```javascript
const updated = employees.map((employee, index) =>
    index === 1 ? "Michael" : employee
);
```

### **Scenario 2: Remove an employee**

```javascript
const employees = ["John", "David", "Alex"];

const updated = employees.toSpliced(1, 1);

console.log(updated);
// ["John", "Alex"]
```

Alternative:

```javascript
const updated = employees.filter(
    (_, index) => index !== 1
);
```

### **Scenario 3: Sort API data by salary**

```javascript
const employees = [
    { name: "John", salary: 50000 },
    { name: "David", salary: 30000 },
    { name: "Alex", salary: 70000 }
];

const sorted = employees.toSorted(
    (a, b) => a.salary - b.salary
);
```

Alternative for older browsers:

```javascript
const sorted = [...employees].sort(
    (a, b) => a.salary - b.salary
);
```

### **Scenario 4: Add a new employee**

```javascript
const employees = ["John", "David"];

const updated = [...employees, "Alex"];
```

Alternative:

```javascript
const updated = employees.concat("Alex");
```

### **Scenario 5: Reverse transaction history**

```javascript
const transactions = [100, 200, 300];

const latestFirst = transactions.toReversed();
```

Alternative:

```javascript
const latestFirst = [...transactions].reverse();
```

### **Scenario 6: Update a nested object**

Remember that `with()` only replaces the array element. It does not update an object's properties.

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
];

const updated = users.with(
    1,
    { ...users[1], name: "Michael" }
);
```

The original array and its original objects remain unchanged.

## **7. Array mutation methods – Interview questions**

Here are 15 practical questions to test your understanding.

**Array mutation quiz**

15 questions

15/15

**1. Which method modifies the original array?**

map()

filter()

splice()

slice()

**Answer: splice()**

splice() modifies the original array.

**2. What does sort() return?**

A new array

The same mutated array

A boolean

An iterator

**Correct**

sort() returns the same array reference after sorting.

**3. Which method is the immutable alternative to reverse()?**

toSorted()

toReversed()

toSpliced()

with()

**Correct**

toReversed() returns a reversed copy.

**4. What is the difference between slice() and splice()?**

Both mutate

slice extracts without mutation; splice modifies

splice returns a new array

No difference

**Correct**

slice() returns a shallow copy of a section; splice() changes the original array.

**5. What does arr.with(-1, 99) do?**

Replaces first item

Replaces last item

Removes last item

Throws an error

**Answer: Replaces last item**

A negative index counts from the end.

**6. Does map() deep-clone nested objects?**

Yes

No

Only in React

Only for primitive values

**Answer: No**

map() creates a new outer array, not deep copies of its objects.

**7. What happens to holes in toReversed()?**

They stay holes

They become undefined

They are removed

An error is thrown

**Answer: They become undefined**

toReversed() reads each position and creates a dense result.

**8. Which method skips holes during callback iteration?**

find()

includes()

reduce()

Array.from()

**Answer: reduce()**

reduce() skips absent indexes.

**9. What does delete arr[1] do?**

Shortens array length

Shifts elements

Removes property but keeps length

Replaces it with null

**Answer: Removes property but keeps length**

delete leaves a hole without changing length.

**10. Which method removes holes at flattened levels?**

slice()

flat()

reverse()

concat()

**Answer: flat()**

flat() skips empty slots at the levels it flattens.

**11. Which is a non-mutating sort for modern JavaScript?**

sort()

toSorted()

reverse()

fill()

**Correct**

toSorted() returns a sorted copy.

**12. What does push() return?**

Inserted element

New array length

New array

Boolean

**Correct**

push() returns the resulting length.

**13. Which method can replace an element without mutating the original?**

fill()

with()

splice()

copyWithin()

**Answer: with()**

with(index, value) returns a new array.

**14. What does [...sparseArray] do to holes?**

Preserves holes

Converts holes to undefined

Deletes holes

Throws

**Correct**

Array iteration through spread produces undefined values for holes.

**15. Which update is preferable for React state?**

state.splice(1,1); setState(state)

state.sort(); setState(state)

setState(prev => prev.toSpliced(1,1))

delete state[1]

**Answer: setState(prev => prev.toSpliced(1,1))**

Returning a new array reference supports predictable immutable state updates.

# **6 / 15**

Retry quiz

## **8. Final interview cheat sheet**

| Requirement                     | Recommended method          |
| ------------------------------- | --------------------------- |
| Transform elements              | `map()`                     |
| Filter elements                 | `filter()`                  |
| Find one matching value         | `find()`                    |
| Find matching index             | `findIndex()`               |
| Calculate total                 | `reduce()`                  |
| Extract a section               | `slice()`                   |
| Add elements immutably          | Spread or `concat()`        |
| Remove elements immutably       | `filter()` or `toSpliced()` |
| Replace one element immutably   | `with()`                    |
| Sort immutably                  | `toSorted()`                |
| Reverse immutably               | `toReversed()`              |
| Flatten nested arrays           | `flat()`                    |
| Transform and flatten one level | `flatMap()`                 |

**My recommendation:** For senior React interviews, focus particularly on three concepts:

1. Reference equality and immutable state updates.
2. Shallow copies versus deep copies.
3. Sparse arrays and the differences between native array methods.

These concepts help explain not just which method to use, but why a particular implementation is safe and predictable.
