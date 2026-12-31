# **JavaScript Arrays – 15 Important Senior Interview Questions**

These questions cover JavaScript array fundamentals, internal behavior, memory references, mutation, iteration, and ES2023 features.

## **1. What is the difference between an array and an object?**

Both arrays and objects are reference types in JavaScript, but they serve different purposes.

**Array:** Used to store an ordered collection of elements, generally accessed using numeric indexes.

**Object:** Used to store data as key-value pairs, generally accessed using property names.

```javascript
// Array
const users = ['Alice', 'Bob', 'John'];

console.log(users[0]); // Alice

// Object
const user = {
    id: 1,
    name: 'Alice',
    age: 25
};

console.log(user.name); // Alice
```

| Feature          | Array                 | Object                       |
| ---------------- | --------------------- | ---------------------------- |
| Purpose          | Ordered collection    | Key-value data               |
| Access           | Numeric indexes       | Property keys                |
| Duplicate values | Allowed               | Allowed                      |
| Length           | Built-in `length`     | No built-in property count   |
| Iteration        | `for...of`, `forEach` | `for...in`, `Object.keys()`  |
| Built-in methods | map, filter, reduce   | Object.keys, values, entries |

**Interview takeaway:** Use arrays for collections and objects for structured records.

## **2. Why does **`typeof []`** return **`"object"`**?**

Because arrays are specialized objects in JavaScript.

```javascript
const arr = [10, 20, 30];

console.log(typeof arr);
// object
```

The `typeof` operator returns `"object"` for arrays because JavaScript does not have a separate `typeof` category for arrays.

Use `Array.isArray()` instead.

```javascript
console.log(Array.isArray([]));    // true
console.log(Array.isArray({}));    // false
console.log(Array.isArray("abc")); // false
```

**Interview question:** Why is `Array.isArray()` better than `instanceof Array`?

Because `instanceof Array` can fail across different JavaScript realms, such as arrays created inside an iframe.

```javascript
const arr = [];

console.log(arr instanceof Array); // true
console.log(Array.isArray(arr));   // true
```

`Array.isArray()` is the more reliable general-purpose check.

## **3. What is the difference between **`Array(5)`** and **`new Array(5)`**?**

Both create an array with length 5 containing empty slots.

```javascript
const a = Array(5);
const b = new Array(5);

console.log(a.length); // 5
console.log(b.length); // 5

console.log(a);
// [empty × 5]
```

However, there is an important difference when passing multiple arguments.

```javascript
console.log(Array(5));
// [empty × 5]

console.log(Array(1, 2, 3));
// [1, 2, 3]
```

`new Array()` behaves the same way:

```javascript
console.log(new Array(5));
// [empty × 5]

console.log(new Array(1, 2, 3));
// [1, 2, 3]
```

### **Important: Array.of()**

`Array.of()` always treats arguments as individual elements.

```javascript
console.log(Array.of(5));
// [5]

console.log(Array.of(1, 2, 3));
// [1, 2, 3]
```

| Expression                | Result                           |
| ------------------------- | -------------------------------- |
| `Array(5)`                | Five empty slots                 |
| `Array(1, 2)`             | `[1, 2]`                         |
| `new Array(5)`            | Five empty slots                 |
| `Array.of(5)`             | `[5]`                            |
| `Array.from({length: 5})` | Five explicit `undefined` values |

## **4. What is the difference between a packed array and a sparse array?**

A packed array has an element at every index from `0` to `length - 1`.

A sparse array contains one or more missing indexes called holes.

### **Packed array**

```javascript
const arr = [10, 20, 30];

console.log(0 in arr); // true
console.log(1 in arr); // true
console.log(2 in arr); // true
```

### **Sparse array**

```javascript
const arr = [10, , 30];

console.log(0 in arr); // true
console.log(1 in arr); // false
console.log(2 in arr); // true
```

### **Important difference**

```javascript
const sparse = [10, , 30];
const dense = [10, undefined, 30];

console.log(sparse.length); // 3
console.log(dense.length);  // 3

console.log(1 in sparse); // false
console.log(1 in dense);  // true
```

Both have the same length, but different structures.

### **Why does this matter?**

Some array methods skip holes.

```javascript
const arr = [10, , 30];

arr.forEach(value => {
    console.log(value);
});
```

Output:

```plaintext
10
30
```

The missing index is skipped.

**Senior-level point:** JavaScript engines such as V8 may optimize packed and sparse arrays differently. Packed arrays can often be processed more efficiently, but exact internal representations are engine-dependent.

## **5. What happens when you assign a value beyond the array's current length?**

JavaScript automatically increases the array's `length` property.

```javascript
const arr = [10, 20, 30];

arr[5] = 60;

console.log(arr);
```

Conceptual output:

```javascript
[10, 20, 30, empty × 2, 60]
```

Check:

```javascript
console.log(arr.length); // 6

console.log(arr[3]);     // undefined
console.log(3 in arr);   // false
```

Indexes 3 and 4 become holes.

### **Important: Assigning a named property**

```javascript
const arr = [10, 20];

arr.name = 'Numbers';

console.log(arr.length); // 2
```

A named property does not increase array length.

## **6. Why does **`Array(3).fill([])`** create a problem?**

Because `fill()` uses the same object reference for every position.

```javascript
const matrix = Array(3).fill([]);

matrix[0].push(10);

console.log(matrix);
```

Output:

```javascript
[
    [10],
    [10],
    [10]
]
```

Why?

All three positions point to the same inner array.

```javascript
console.log(matrix[0] === matrix[1]);
// true
```

### **Correct approach – Array.from()**

```javascript
const matrix = Array.from(
    { length: 3 },
    () => []
);

matrix[0].push(10);

console.log(matrix);
// [[10], [], []]
```

Now every row has a different reference.

```javascript
console.log(matrix[0] === matrix[1]);
// false
```

### **Another example – Initialize a matrix**

```javascript
const rows = 3;
const cols = 3;

const matrix = Array.from(
    { length: rows },
    () => Array(cols).fill(0)
);

console.log(matrix);
```

Output:

```javascript
[
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
]
```

**Interview takeaway:** Use a factory function when creating arrays of objects, arrays, or other mutable reference values.

## **7. What is the difference between shallow copy and deep copy?**

### **Shallow copy**

A shallow copy creates a new outer array, but nested objects and arrays retain their original references.

```javascript
const original = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];

const copied = [...original];

copied[0].name = 'John';

console.log(original[0].name);
// John
```

Why? Both arrays reference the same first object.

```javascript
console.log(original === copied);
// false

console.log(original[0] === copied[0]);
// true
```

### **Deep copy**

A deep copy creates independent copies of nested data.

For supported structured-cloneable values:

```javascript
const original = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];

const copied = structuredClone(original);

copied[0].name = 'John';

console.log(original[0].name);
// Alice
```

### **Comparison**

| Feature        | Shallow copy    | Deep copy              |
| -------------- | --------------- | ---------------------- |
| Outer array    | New reference   | New reference          |
| Nested objects | Shared          | Independently copied   |
| Performance    | Usually cheaper | Usually more expensive |
| Example        | `[...arr]`      | `structuredClone(arr)` |

**Important:** `structuredClone()` supports many built-in data types and circular references, but not every JavaScript value, such as functions.

### **React example**

For React state, you usually don't need a deep copy of the entire array. Copy only the levels that change.

```javascript
setUsers(previous =>
    previous.map(user =>
        user.id === 2
            ? { ...user, name: 'John' }
            : user
    )
);
```

This is called structural sharing.

## **8. What is the difference between **`slice()`** and **`splice()`**?**

This is a very common interview question.

### **slice() – Does not mutate**

Returns a shallow copy of a selected portion of an array.

```javascript
const arr = [10, 20, 30, 40, 50];

const result = arr.slice(1, 4);

console.log(result);
// [20, 30, 40]

console.log(arr);
// [10, 20, 30, 40, 50]
```

Syntax:

```javascript
arr.slice(start, end);
```

The ending index is excluded.

### **splice() – Mutates**

Can remove, insert, or replace elements.

```javascript
const arr = [10, 20, 30, 40, 50];

const removed = arr.splice(1, 2);

console.log(removed);
// [20, 30]

console.log(arr);
// [10, 40, 50]
```

Insert:

```javascript
const arr = [10, 20, 40];

arr.splice(2, 0, 30);

console.log(arr);
// [10, 20, 30, 40]
```

Replace:

```javascript
const arr = [10, 20, 30];

arr.splice(1, 1, 99);

console.log(arr);
// [10, 99, 30]
```

### **Comparison**

| Feature          | slice()          | splice()                  |
| ---------------- | ---------------- | ------------------------- |
| Mutates original | No               | Yes                       |
| Purpose          | Extract elements | Insert/remove/replace     |
| Returns          | New array        | Removed elements          |
| Parameters       | Start, end       | Start, deleteCount, items |

**Interview shortcut:** `slice()` copies; `splice()` changes.

## **9. Which array methods mutate the original array?**

### **Mutating methods**

| Method         | Purpose                               |
| -------------- | ------------------------------------- |
| `push()`       | Adds elements at the end              |
| `pop()`        | Removes last element                  |
| `unshift()`    | Adds elements at the beginning        |
| `shift()`      | Removes first element                 |
| `splice()`     | Inserts/removes/replaces              |
| `sort()`       | Sorts original array                  |
| `reverse()`    | Reverses original array               |
| `fill()`       | Fills elements with a value           |
| `copyWithin()` | Copies elements within the same array |

Example:

```javascript
const arr = [3, 1, 2];

arr.sort();

console.log(arr);
// [1, 2, 3]
```

### **Non-mutating methods**

| Method         | Purpose                        |
| -------------- | ------------------------------ |
| `map()`        | Transforms elements            |
| `filter()`     | Selects elements               |
| `reduce()`     | Accumulates values             |
| `slice()`      | Extracts elements              |
| `concat()`     | Combines arrays                |
| `flat()`       | Flattens arrays                |
| `flatMap()`    | Maps and flattens              |
| `toSorted()`   | Returns sorted copy            |
| `toReversed()` | Returns reversed copy          |
| `toSpliced()`  | Returns modified copy          |
| `with()`       | Replaces one element in a copy |

Remember: non-mutating does not necessarily mean deep copying. For example, `map()` may return a new array containing the same object references.

## **10. Why does JavaScript compare arrays by reference?**

Arrays are objects. When we compare two arrays using `===`, JavaScript checks whether both variables point to the same object.

```javascript
const a = [10, 20];
const b = [10, 20];

console.log(a === b);
// false
```

Even though their values are identical, they are two different array objects.

But:

```javascript
const a = [10, 20];
const b = a;

console.log(a === b);
// true
```

Both variables reference the same array.

### **How to compare array values?**

For primitive arrays:

```javascript
function areEqual(a, b) {
    return a.length === b.length &&
        a.every((value, index) =>
            Object.is(value, b[index])
        );
}
```

Example:

```javascript
console.log(
    areEqual([10, 20], [10, 20])
);
// true
```

This simple function assumes dense arrays and compares elements shallowly. Deep equality requires additional handling for nested objects, sparse arrays, and special types.

## **11. What is the difference between **`Array.from()`** and **`Array.of()`**?**

Both create arrays, but their inputs are handled differently.

### **Array.from()**

Creates an array from an iterable or array-like object.

```javascript
console.log(Array.from('HELLO'));
// ['H', 'E', 'L', 'L', 'O']
```

From an array-like object:

```javascript
console.log(
    Array.from({ length: 3 })
);
// [undefined, undefined, undefined]
```

With a mapping function:

```javascript
const result = Array.from(
    { length: 5 },
    (_, index) => index + 1
);

console.log(result);
// [1, 2, 3, 4, 5]
```

### **Array.of()**

Creates an array from the supplied arguments.

```javascript
console.log(Array.of(5));
// [5]

console.log(Array.of(1, 2, 3));
// [1, 2, 3]
```

### **Comparison**

| Feature          | Array.from()           | Array.of()           |
| ---------------- | ---------------------- | -------------------- |
| Input            | Iterable or array-like | Individual arguments |
| String input     | Converts to characters | Stores whole string  |
| Mapping callback | Supported              | Not supported        |
| Main use         | Convert/create         | Create from values   |

Example:

```javascript
console.log(Array.from('ABC'));
// ['A', 'B', 'C']

console.log(Array.of('ABC'));
// ['ABC']
```

## **12. What is the difference between **`for...in`** and **`for...of`**?**

### **for...in**

Iterates over enumerable property keys.

```javascript
const arr = ['A', 'B', 'C'];

for (const key in arr) {
    console.log(key);
}
```

Output:

```plaintext
0
1
2
```

### **for...of**

Iterates over values from the array's iterator.

```javascript
const arr = ['A', 'B', 'C'];

for (const value of arr) {
    console.log(value);
}
```

Output:

```plaintext
A
B
C
```

### **Comparison**

| Feature                         | for...in          | for...of             |
| ------------------------------- | ----------------- | -------------------- |
| Iterates                        | Enumerable keys   | Iterable values      |
| Array output                    | Indexes           | Values               |
| Best use                        | Object properties | Arrays and iterables |
| Inherited enumerable properties | Can include them  | No, uses iterator    |

### **Important interview trap**

```javascript
const arr = [10, 20, 30];

arr.name = 'Numbers';

for (const key in arr) {
    console.log(key);
}
```

Output may include:

```plaintext
0
1
2
name
```

Therefore, `for...in` is generally not recommended for iterating array elements.

## **13. How does the **`length`** property behave when deleting array elements?**

Deleting an array element does not decrease its length.

```javascript
const arr = [10, 20, 30];

delete arr[1];

console.log(arr);
// [10, empty, 30]

console.log(arr.length);
// 3
```

Why?

Because `delete` removes the property at that index but does not change the array's length.

### **What happens when we manually reduce length?**

```javascript
const arr = [10, 20, 30, 40, 50];

arr.length = 3;

console.log(arr);
// [10, 20, 30]
```

Elements at indexes 3 and 4 are removed.

### **What happens when we increase length?**

```javascript
const arr = [10, 20];

arr.length = 5;

console.log(arr);
// [10, 20, empty × 3]
```

The additional positions are holes.

**Interview takeaway:** Array `length` is not simply a count of existing elements. It represents the highest array index plus one, or zero for an empty array.

## **14. What is the difference between **`delete arr[1]`** and **`arr.splice(1, 1)`**?**

Both remove an element, but their behavior is different.

### **Using delete**

```javascript
const arr = [10, 20, 30];

delete arr[1];

console.log(arr);
// [10, empty, 30]

console.log(arr.length);
// 3
```

- Removes the indexed property.
- Creates a hole.
- Does not shift other elements.
- Does not change length.

### **Using splice()**

```javascript
const arr = [10, 20, 30];

arr.splice(1, 1);

console.log(arr);
// [10, 30]

console.log(arr.length);
// 2
```

- Removes the element.
- Shifts subsequent elements left.
- Changes length.
- Returns the removed elements.

### **Comparison**

| Feature         | delete  | splice           |
| --------------- | ------- | ---------------- |
| Removes element | Yes     | Yes              |
| Creates hole    | Yes     | No               |
| Shifts elements | No      | Yes              |
| Changes length  | No      | Yes              |
| Returns         | Boolean | Removed elements |

**Best practice:** Use `splice()` when you want to remove an array element. Avoid `delete` for normal array-element removal.

## **15. What are the new ES2023 non-mutating array methods?**

ES2023 introduced four important methods that return modified copies rather than mutating the original array.

### **A. toSorted()**

Returns a sorted copy.

```javascript
const numbers = [30, 10, 20];

const result = numbers.toSorted((a, b) => a - b);

console.log(result);
// [10, 20, 30]

console.log(numbers);
// [30, 10, 20]
```

### **B. toReversed()**

Returns a reversed copy.

```javascript
const numbers = [10, 20, 30];

const result = numbers.toReversed();

console.log(result);
// [30, 20, 10]

console.log(numbers);
// [10, 20, 30]
```

### **C. toSpliced()**

Returns a copy with elements inserted or removed.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.toSpliced(1, 2, 99);

console.log(result);
// [10, 99, 40]

console.log(numbers);
// [10, 20, 30, 40]
```

### **D. with()**

Returns a copy with one element replaced.

```javascript
const numbers = [10, 20, 30];

const result = numbers.with(1, 99);

console.log(result);
// [10, 99, 30]

console.log(numbers);
// [10, 20, 30]
```

### **Complete comparison**

| New method     | Mutating alternative | Purpose              |
| -------------- | -------------------- | -------------------- |
| `toSorted()`   | `sort()`             | Sorting              |
| `toReversed()` | `reverse()`          | Reversing            |
| `toSpliced()`  | `splice()`           | Insertion/removal    |
| `with()`       | Indexed assignment   | Replacing an element |

### **React example**

```javascript
import { useState } from 'react';

function ProductList() {
    const [products, setProducts] = useState([
        'Laptop',
        'Mobile',
        'Tablet'
    ]);

    const updateProduct = () => {
        setProducts(previous =>
            previous.with(1, 'Smartphone')
        );
    };

    const sortProducts = () => {
        setProducts(previous =>
            previous.toSorted()
        );
    };

    return (
        <div>
            {products.map(product => (
                <p key={product}>{product}</p>
            ))}

            <button onClick={updateProduct}>
                Update
            </button>

            <button onClick={sortProducts}>
                Sort
            </button>
        </div>
    );
}
```

These methods are useful for immutable state updates, but check runtime support when working with older browsers or JavaScript environments.

