# **What is an Array in JavaScript?**

An **Array** is a special JavaScript object used to store multiple values in an ordered collection. Arrays are zero-indexed, dynamically resizable, and can contain values of different data types.

Your notes are mostly correct. Let's refine them into a senior JavaScript interview answer.

## **1. Important characteristics of JavaScript Arrays**

### **1. Ordered collection**

Arrays maintain the order in which elements are inserted.

```javascript
const fruits = ['Apple', 'Banana', 'Orange'];

console.log(fruits);
// ['Apple', 'Banana', 'Orange']
```

### **2. Dynamically resizable**

JavaScript arrays can grow or shrink without declaring their size in advance.

```javascript
const numbers = [10, 20, 30];

numbers.push(40);
console.log(numbers);
// [10, 20, 30, 40]

numbers.pop();
console.log(numbers);
// [10, 20, 30]
```

### **3. Can contain different data types**

Unlike some statically typed languages, JavaScript arrays can contain mixed data types.

```javascript
const data = [
    100,
    'Hello',
    true,
    null,
    undefined,
    { name: 'John' },
    [10, 20]
];
```

### **4. Arrays are not associative arrays**

JavaScript arrays use numeric indexes for their indexed elements.

```javascript
const fruits = ['Apple', 'Banana'];

console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
```

You can technically add named properties, but they are not array elements and do not affect `length`.

```javascript
const arr = [10, 20, 30];

arr.name = 'Numbers';

console.log(arr.name);   // Numbers
console.log(arr.length); // 3
```

For arbitrary string keys, use an object or `Map`.

### **5. Zero-indexed**

The first element starts at index `0`.

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers[0]); // 10
console.log(numbers[1]); // 20
console.log(numbers[3]); // 40
```

Important distinction:

- `numbers[-1]` does not access the last element.
- `numbers.at(-1)` accesses the last element.

```javascript
console.log(numbers.at(-1)); // 40
```

### **6. Arrays are objects in JavaScript**

```javascript
const arr = [10, 20, 30];

console.log(typeof arr);
// object

console.log(Array.isArray(arr));
// true
```

`typeof` returns `"object"` because arrays are specialized objects.

Use `Array.isArray()` to identify arrays reliably.

### **7. Arrays are reference types**

When you assign an array to another variable, both variables refer to the same array.

```javascript
const a = [10, 20, 30];

const b = a;

b.push(40);

console.log(a);
// [10, 20, 30, 40]
```

To create a shallow copy:

```javascript
const a = [10, 20, 30];

const b = [...a];

b.push(40);

console.log(a); // [10, 20, 30]
console.log(b); // [10, 20, 30, 40]
```

### **8. Arrays can contain duplicate values**

```javascript
const numbers = [10, 20, 10, 30, 20];

console.log(numbers);
// [10, 20, 10, 30, 20]
```

Unlike `Set`, arrays do not automatically remove duplicates.

### **9. Arrays can contain empty slots (sparse arrays)**

```javascript
const arr = [10, , 30];

console.log(arr.length); // 3
console.log(arr[1]);     // undefined
console.log(1 in arr);   // false
```

An empty slot is different from an explicitly stored `undefined`.

```javascript
const a = [,];
const b = [undefined];

console.log(0 in a); // false
console.log(0 in b); // true
```

### **10. Arrays are iterable**

You can iterate over arrays using several methods.

```javascript
const numbers = [10, 20, 30];

// for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// for...of
for (const num of numbers) {
    console.log(num);
}

// forEach
numbers.forEach(num => console.log(num));
```

## **2. Array vs Object vs Set vs Map**

| Feature          | Array         | Object                  | Set                    | Map                   |
| ---------------- | ------------- | ----------------------- | ---------------------- | --------------------- |
| Ordered          | Yes           | Property ordering rules | Yes                    | Yes                   |
| Duplicate values | Allowed       | Keys unique             | Values unique          | Keys unique           |
| Access           | Numeric index | Property key            | Iteration / membership | Key                   |
| Dynamic size     | Yes           | Yes                     | Yes                    | Yes                   |
| Mixed data types | Yes           | Yes                     | Yes                    | Yes                   |
| Best use         | Ordered lists | Structured records      | Unique values          | Key-value collections |

## **3. How JavaScript arrays work internally**

JavaScript arrays are objects with special behavior for integer-indexed properties and the `length` property.

For example:

```javascript
const arr = [10, 20, 30];

console.log(arr[0]);   // 10
console.log(arr.length); // 3
```

Conceptually, the indexed properties are associated with:

```javascript
{
    0: 10,
    1: 20,
    2: 30,
    length: 3
}
```

This is only a conceptual representation, not the exact internal implementation.

JavaScript engines such as V8 optimize arrays using different internal element representations. Packed arrays and sparse arrays may have different performance characteristics.

## **4. Important array interview questions**

Here are additional questions worth preparing:

1. What is the difference between an array and an object?
2. Why does `typeof []` return `"object"`?
3. What is the difference between `Array(5)` and `new Array(5)`?
4. What is the difference between a packed array and a sparse array?
5. What happens when you assign a value beyond the array's current length?
6. Why does `Array(3).fill([])` create a problem?
7. What is the difference between shallow copy and deep copy?
8. What is the difference between `slice()` and `splice()`?
9. Which array methods mutate the original array?
10. Why does JavaScript compare arrays by reference?
11. What is the difference between `Array.from()` and `Array.of()`?
12. What is the difference between `for...in` and `for...of`?
13. How does the `length` property behave when deleting array elements?
14. What is the difference between `delete arr[1]` and `arr.splice(1, 1)`?
15. What are the new ES2023 non-mutating array methods?

## **5. Quick interview-ready answer**

If an interviewer asks **"What is an Array in JavaScript?"**, you can answer:

> A JavaScript array is a special type of object used to store an ordered collection of elements. It is zero-indexed, dynamically resizable, and can contain multiple data types, including primitive values, objects, and other arrays. Arrays allow duplicate values and support various built-in methods such as map, filter, reduce, push, pop, slice, and splice. They are reference types, and their elements can be accessed using numeric indexes.

**Senior-level point:** JavaScript arrays are not guaranteed to be contiguous memory blocks like arrays in some lower-level languages. Their internal representation and optimizations are engine-dependent.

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

## **2. Why does&#x20;**`typeof []`**&#x20;return&#x20;**`"object"`**?**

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

## **3. What is the difference between&#x20;**`Array(5)`**&#x20;and&#x20;**`new Array(5)`**?**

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

## **6. Why does&#x20;**`Array(3).fill([])`**&#x20;create a problem?**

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

## **8. What is the difference between&#x20;**`slice()`**&#x20;and&#x20;**`splice()`**?**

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

## **11. What is the difference between&#x20;**`Array.from()`**&#x20;and&#x20;**`Array.of()`**?**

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

## **12. What is the difference between&#x20;**`for...in`**&#x20;and&#x20;**`for...of`**?**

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

## **13. How does the&#x20;**`length`**&#x20;property behave when deleting array elements?**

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

## **14. What is the difference between&#x20;**`delete arr[1]`**&#x20;and&#x20;**`arr.splice(1, 1)`**?**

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

# **Final revision – Quick interview cheat sheet**

| No. | Question                 | Key answer                                                         |
| --- | ------------------------ | ------------------------------------------------------------------ |
| 1   | Array vs Object          | Ordered collection vs key-value structure                          |
| 2   | typeof []                | Arrays are specialized objects                                     |
| 3   | Array(5) vs new Array(5) | Both create five holes                                             |
| 4   | Packed vs sparse         | Filled indexes vs missing indexes                                  |
| 5   | Assign beyond length     | Length increases; gaps become holes                                |
| 6   | fill([]) problem         | Shared object reference                                            |
| 7   | Shallow vs deep copy     | Shared nested references vs independent copies                     |
| 8   | slice vs splice          | Non-mutating extraction vs mutation                                |
| 9   | Mutating methods         | push, pop, shift, unshift, splice, sort, reverse, fill, copyWithin |
| 10  | Array comparison         | Reference equality                                                 |
| 11  | Array.from vs Array.of   | Convert vs construct from arguments                                |
| 12  | for...in vs for...of     | Keys vs values                                                     |
| 13  | Delete and length        | Delete does not reduce length                                      |
| 14  | delete vs splice         | Hole vs actual removal                                             |
| 15  | ES2023 methods           | toSorted, toReversed, toSpliced, with                              |

## **5 additional senior-level questions to practise**

1. Why does `map()` skip empty slots but `find()` can visit them as `undefined`?
2. What is the difference between `arr.length = 0` and `arr = []`?
3. How would you implement a custom `Array.prototype.map()` while preserving sparse-array behavior?
4. Why is `sort(() => Math.random() - 0.5)` not a reliable shuffle algorithm?
5. How would you efficiently update one item in a React array containing 100,000 objects?

These are good follow-ups because they test practical JavaScript behavior rather than just memorization.

# **JavaScript Arrays – 5 Advanced Senior Interview Questions**

These questions test sparse arrays, memory references, custom array methods, sorting algorithms, and React performance.

## **1. Why does&#x20;**`map()`**&#x20;skip empty slots but&#x20;**`find()`**&#x20;can visit them as&#x20;**`undefined`**?**

This is because different array methods use different internal algorithms when accessing array indexes.

### **Example using map()**

```javascript
const arr = [10, , 30];

const result = arr.map((value, index) => {
    console.log(index, value);
    return value * 2;
});

console.log(result);
```

Output:

```plaintext
0 10
2 30

[20, empty, 60]
```

`map()` skips holes because it checks whether the property exists at each index before invoking the callback.

### **Example using find()**

```javascript
const arr = [10, , 30];

const result = arr.find((value, index) => {
    console.log(index, value);
    return value === undefined;
});

console.log(result);
```

Output:

```plaintext
0 10
1 undefined

undefined
```

`find()` visits every index within the array's length, including holes. A hole is read as `undefined`.

### **More method comparisons**

```javascript
const arr = [10, , 30];

console.log(arr.map(x => x * 2));
// [20, empty, 60]

console.log(arr.filter(x => true));
// [10, 30]

console.log(arr.find(x => x === undefined));
// undefined

console.log(arr.includes(undefined));
// true

console.log(arr.indexOf(undefined));
// -1
```

| Method        | Visits holes? | Explanation                        |
| ------------- | ------------- | ---------------------------------- |
| `map()`       | No            | Skips missing properties           |
| `filter()`    | No            | Skips missing properties           |
| `forEach()`   | No            | Skips missing properties           |
| `reduce()`    | No            | Skips missing properties           |
| `find()`      | Yes           | Reads missing indexes as undefined |
| `findIndex()` | Yes           | Reads missing indexes as undefined |
| `includes()`  | Yes           | Treats holes as undefined          |
| `indexOf()`   | No            | Skips missing properties           |

**Senior interview takeaway:** Do not assume every array method handles sparse arrays in the same way. The distinction between a missing property and an explicit `undefined` value matters.

## **2. What is the difference between&#x20;**`arr.length = 0`**&#x20;and&#x20;**`arr = []`**?**

Both can make an array variable appear empty, but their reference behavior is different.

### **Approach 1:&#x20;**`arr.length = 0`

This modifies the existing array object.

```javascript
let arr = [10, 20, 30];

const reference = arr;

arr.length = 0;

console.log(arr);
// []

console.log(reference);
// []
```

Both variables reference the same array, so both observe the modification.

### **Approach 2:&#x20;**`arr = []`

This assigns a new array object to the variable.

```javascript
let arr = [10, 20, 30];

const reference = arr;

arr = [];

console.log(arr);
// []

console.log(reference);
// [10, 20, 30]
```

The original array still exists because `reference` points to it.

### **Comparison**

| Feature                             | `arr.length = 0` | `arr = []` |
| ----------------------------------- | ---------------- | ---------- |
| Modifies existing array             | Yes              | No         |
| Creates a new array                 | No               | Yes        |
| Existing references see empty array | Yes              | No         |
| Original array retained elsewhere   | Empty            | Unchanged  |

### **Real-world scenario**

Suppose multiple components or objects hold a reference to the same array.

```javascript
const users = ['Alice', 'Bob'];

const cache = {
    users
};

users.length = 0;

console.log(cache.users);
// []
```

If instead you reassign the variable:

```javascript
let users = ['Alice', 'Bob'];

const cache = {
    users
};

users = [];

console.log(cache.users);
// ['Alice', 'Bob']
```

**Interview takeaway:** Use `length = 0` when you intentionally want to clear the existing array object. Use reassignment when you want a new array without modifying the old reference.

In React, prefer state updates such as `setUsers([])` rather than mutating the existing state array.

## **3. How would you implement a custom&#x20;**`Array.prototype.map()`**&#x20;while preserving sparse-array behavior?**

First understand the native behavior.

```javascript
const arr = [10, , 30];

const result = arr.map(value => value * 2);

console.log(result);
// [20, empty, 60]
```

A custom implementation should:

1. Validate that the receiver is an array.
2. Validate that the callback is a function.
3. Create a result array with the same length.
4. Check whether each index exists using `in`.
5. Execute the callback only for existing indexes.
6. Preserve holes in the result.

### **Custom implementation**

```javascript
function customMap(callback, thisArg) {
    if (this == null) {
        throw new TypeError('Array is null or undefined');
    }

    if (typeof callback !== 'function') {
        throw new TypeError('Callback must be a function');
    }

    const source = Object(this);
    const length = source.length >>> 0;

    const result = new Array(length);

    for (let index = 0; index < length; index++) {
        if (index in source) {
            result[index] = callback.call(
                thisArg,
                source[index],
                index,
                source
            );
        }
    }

    return result;
}
```

### **Testing**

```javascript
const arr = [10, , 30];

const result = customMap.call(
    arr,
    value => value * 2
);

console.log(result);
// [20, empty, 60]

console.log(1 in result);
// false
```

### **Understanding&#x20;**`index in source`

This is the most important line:

```javascript
if (index in source)
```

It checks whether an indexed property exists, including inherited properties.

Compare:

```javascript
const arr = [10, , 30];

console.log(1 in arr);
// false

console.log(arr[1]);
// undefined
```

The value is `undefined`, but the property does not exist.

### **What if we don't check for holes?**

Incorrect implementation:

```javascript
function incorrectMap(arr, callback) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        result[i] = callback(arr[i], i, arr);
    }

    return result;
}
```

For:

```javascript
const arr = [10, , 30];

console.log(incorrectMap(arr, x => x * 2));
```

Output:

```javascript
[20, NaN, 60]
```

The missing slot is converted into an explicit `undefined` callback argument, producing `NaN`.

Interview point

This implementation demonstrates the important sparse-array behavior, but it is not a complete specification-level polyfill. Native `map()` also handles array-like objects, property descriptors, proxy behavior, and array species construction.

## **4. Why is&#x20;**`sort(() => Math.random() - 0.5)`**&#x20;not a reliable shuffle algorithm?**

A common way to shuffle an array is:

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.sort(() => Math.random() - 0.5);
```

It looks simple, but it does not produce a uniformly random permutation.

### **Problem 1: Random comparator**

A sorting algorithm expects a comparator that consistently defines an ordering.

For example:

```javascript
(a, b) => a - b
```

This gives a consistent comparison.

But:

```javascript
(a, b) => Math.random() - 0.5
```

Can return positive or negative values randomly, even for the same pair.

Therefore, the comparison is inconsistent.

### **Problem 2: Sorting algorithm behavior**

Different JavaScript engines may use different sorting implementations.

Because the comparator is inconsistent, the distribution of resulting permutations depends on the sorting algorithm and input.

Some permutations can become more likely than others.

### **Correct approach: Fisher-Yates shuffle**

Fisher-Yates is a well-known algorithm that produces a uniformly random permutation when each random index is selected uniformly.

```javascript
function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}
```

### **Dry run**

Input:

```javascript
[10, 20, 30, 40]
```

Suppose the random indexes selected are:

| Iteration | i   | j   | Array after swap   |
| --------- | --- | --- | ------------------ |
| 1         | 3   | 1   | `[10, 40, 30, 20]` |
| 2         | 2   | 0   | `[30, 40, 10, 20]` |
| 3         | 1   | 0   | `[40, 30, 10, 20]` |

Final result:

```javascript
[40, 30, 10, 20]
```

### **Complexity**

| Approach                       | Time                             | Extra space       |
| ------------------------------ | -------------------------------- | ----------------- |
| Random comparator sort         | Typically O(n log n) comparisons | Depends on engine |
| Fisher-Yates with copied array | O(n)                             | O(n)              |
| Fisher-Yates in place          | O(n)                             | O(1) auxiliary    |

**Important:** `Math.random()` is suitable for ordinary randomization, not security-sensitive randomness. Security-sensitive applications should use a cryptographically secure random source.

## **5. How would you efficiently update one item in a React array containing 100,000 objects?**

Imagine a React application displaying 100,000 customer records.

Each object looks like this:

```javascript
const users = [
    { id: 1, name: 'Alice', active: true },
    { id: 2, name: 'Bob', active: false },
    { id: 3, name: 'John', active: true }
];
```

Requirement: Update only the customer whose ID is `50000`.

### **Approach 1: Using map()**

```javascript
setUsers(previous =>
    previous.map(user =>
        user.id === 50000
            ? { ...user, active: true }
            : user
    )
);
```

**Advantages:**

- Simple and readable.
- Immutable.
- Easy to maintain.

**Disadvantage:**

- Iterates over all 100,000 objects.
- Creates a new array.
- Only the matching object is copied.

Complexity: O(n) time and O(n) new array storage.

This is often perfectly acceptable, especially if updates are not frequent.

### **Approach 2: Using findIndex() and slice()**

```javascript
setUsers(previous => {
    const index = previous.findIndex(
        user => user.id === 50000
    );

    if (index === -1) {
        return previous;
    }

    return [
        ...previous.slice(0, index),
        { ...previous[index], active: true },
        ...previous.slice(index + 1)
    ];
});
```

This also takes O(n) time and creates a new array.

It avoids creating a new object for every item, but `map()` already preserves references for unchanged objects, so this is not necessarily faster.

### **Approach 3: Maintain a lookup Map**

If the application frequently updates records by ID, maintain a lookup structure.

```javascript
const userMap = new Map(
    users.map(user => [user.id, user])
);
```

Find a user:

```javascript
const user = userMap.get(50000);
```

Lookup complexity is O(1) on average.

However, React state still needs an immutable update to the displayed array:

```javascript
setUsers(previous => {
    const index = indexById.get(50000);

    if (index === undefined) {
        return previous;
    }

    return previous.with(index, {
        ...previous[index],
        active: true
    });
});
```

Here, `indexById` must be maintained consistently when records are inserted, removed, or reordered.

**Important:** A Map makes finding the item faster, but creating the updated array still requires copying its elements. It does not make the complete immutable array update O(1).

### **Approach 4: Normalize state**

For applications with frequent record updates, store records by ID and maintain a separate ordered list of IDs.

```javascript
const initialState = {
    ids: [1, 2, 3],
    entities: {
        1: { id: 1, name: 'Alice', active: true },
        2: { id: 2, name: 'Bob', active: false },
        3: { id: 3, name: 'John', active: true }
    }
};
```

Update one record:

```javascript
setState(previous => ({
    ...previous,
    entities: {
        ...previous.entities,
        50000: {
            ...previous.entities[50000],
            active: true
        }
    }
}));
```

This avoids copying the entire array of records, although the plain object holding all entities is still shallow-copied.

For very large collections, a normalized state structure can make updates and lookups easier to manage.

### **Approach 5: Virtualization**

If the application displays 100,000 rows, don't render all 100,000 DOM elements simultaneously.

Use list virtualization with libraries such as:

- TanStack Virtual
- react-window

[How to Render 5,000 Items in React Without Crashing the Browser - DEV Community](https://images.openai.com/static-rsc-4/aMdpWJCUMHmUB8fjo_kmYgHFZJPVz6NE6wS-vpiCwDvS7lFytya0W2ve0nEccOvIm3q8buP2TUhrEbQ6MuDSkdDoVAKusOCSMbLTPZ7-v2dgCn_Vd1OCLpfvXzgyunUgR3diuNkYq3KwBzxiRa7WC_vq4eGOP5xgxCShV08vIK0?purpose=inline)

[Scaler Topics - Technopedia for Your Mastermind](https://images.openai.com/static-rsc-4/DpXzmmb9R8iSXBW4K01116cmJ-zIDmJeGs-y_XywZWK0iS-oZye_MmooZ3zoMzpq2r8IPFajNmR1wfkibsgmTfhWixlXsqpzLXUtFeKO8br5mEyDezB49QyG8U42ktq6yLDyiy4Fsikb7KJVzsXAQDsgL7MqEwVocGCETLgDMZM?purpose=inline)

[Virtualization Improves Performance with Large Data Sets | Rakesh Tiwari posted on the topic | LinkedIn](https://images.openai.com/static-rsc-4/o30QubIDM9aVTv56AL2CIFBVTXGkrFM7GzpHBgLx-Q7j_grBSnM_5PnakjvOnnjrTawxkdihdUK-T1uHRRIFvpvlpWlVk_majAxgRsoJERYrHbqlaZdewoVSryvntRVeCsopRQS6kFv3mgO42xj6ZpKOQAtCxy42V-wxd9LgKbo?purpose=inline)

9

Virtualization renders only the visible rows and a small buffer around them.

This improves rendering and scrolling performance, but it does not reduce the cost of updating the underlying array.

### **Senior-level comparison**

| Approach                | Lookup                | Immutable update        | Best use                |
| ----------------------- | --------------------- | ----------------------- | ----------------------- |
| `map()`                 | O(n)                  | O(n)                    | Simple updates          |
| `findIndex()` + copy    | O(n)                  | O(n)                    | Updating one known item |
| Map lookup + array copy | O(1) average lookup   | O(n)                    | Frequent ID lookups     |
| Normalized state        | O(1) average lookup   | Copies entity container | Complex applications    |
| Virtualization          | Not a lookup strategy | Not an update strategy  | Large UI rendering      |

### **My recommended architecture for a large React application**

For a large customer-management dashboard:

1. Normalize data using IDs and entities.
2. Maintain an efficient ID lookup.
3. Use immutable state updates.
4. Use `React.memo` where component boundaries and props make it beneficial.
5. Use virtualization for large tables.
6. Use server-side pagination or filtering when the full dataset does not need to be loaded.
7. Profile with React DevTools before optimizing.

**Important interview distinction:** Updating one record, finding one record, and rendering one record are three separate performance problems. Optimize each independently.

# **Final interview revision**

| Question             | Most important concept                              |
| -------------------- | --------------------------------------------------- |
| 1. map vs find       | Sparse-array behavior                               |
| 2. length = 0 vs []  | Reference identity                                  |
| 3. Custom map        | `index in source`                                   |
| 4. Random sort       | Inconsistent comparator; Fisher-Yates               |
| 5. Large React array | Immutable updates, normalized state, virtualization |

## **Additional coding challenges**

Try these without looking at the solutions:

1. Implement custom `filter()` while preserving sparse-array behavior.
2. Implement custom `reduce()` with correct handling of an omitted initial value.
3. Write a function to remove holes from a sparse array without removing explicit `undefined` values.
4. Implement Fisher-Yates shuffle using an injectable random-number function for testing.
5. Build a React table with 100,000 records, ID-based updates, search, and virtualization.

# **5 Advanced JavaScript & React Coding Challenges – Solutions**

These are senior-level interview exercises. For each problem, we'll cover the implementation, dry run, edge cases, and time/space complexity.

## **1. Implement custom&#x20;**`filter()`**&#x20;while preserving sparse-array behavior**

### **Problem**

Implement your own `filter()` method that:

- Accepts a callback and optional `thisArg`.
- Skips empty slots.
- Preserves the order of matching elements.
- Returns a new array.
- Does not modify the original array.

### **Solution**

```javascript
function customFilter(callback, thisArg) {
    if (this == null) {
        throw new TypeError('Array is null or undefined');
    }

    if (typeof callback !== 'function') {
        throw new TypeError('Callback must be a function');
    }

    const source = Object(this);
    const length = source.length >>> 0;

    const result = [];

    for (let index = 0; index < length; index++) {
        // Skip holes
        if (index in source) {
            const value = source[index];

            if (
                callback.call(
                    thisArg,
                    value,
                    index,
                    source
                )
            ) {
                result.push(value);
            }
        }
    }

    return result;
}
```

### **Example 1: Normal array**

```javascript
const numbers = [10, 15, 20, 25, 30];

const result = customFilter.call(
    numbers,
    value => value > 20
);

console.log(result);
// [25, 30]
```

### **Example 2: Sparse array**

```javascript
const numbers = [10, , 20, , 30];

const result = customFilter.call(
    numbers,
    value => value >= 20
);

console.log(result);
// [20, 30]
```

### **Example 3: Explicit undefined versus hole**

```javascript
const arr = [10, undefined, , 30];

const result = customFilter.call(
    arr,
    value => value === undefined
);

console.log(result);
// [undefined]

console.log(result.length);
// 1
```

Notice that:

- The explicit `undefined` is visited.
- The hole is skipped.

### **Why use&#x20;**`index in source`**?**

```javascript
const arr = [10, , 30];

console.log(1 in arr); // false
console.log(arr[1]);   // undefined
```

Checking `index in source` distinguishes a missing property from a property whose value is `undefined`.

### **Complexity**

- Time: O(n)
- Auxiliary space: O(k), where k is the number of matching elements.

**Interview follow-up:** What if the array has inherited indexed properties?

The `in` operator includes inherited properties, which is consistent with native `filter()` behavior. Using `Object.hasOwn()` instead would produce different behavior.

## **2. Implement custom&#x20;**`reduce()`**&#x20;with correct handling of an omitted initial value**

### **Problem**

Implement `reduce()` with these requirements:

1. Accept a callback.
2. Accept an optional initial value.
3. If the initial value is omitted, use the first existing array element as the accumulator.
4. Skip sparse-array holes.
5. Throw an error for an empty array without an initial value.

### **Solution**

```javascript
function customReduce(callback, initialValue) {
    if (this == null) {
        throw new TypeError('Array is null or undefined');
    }

    if (typeof callback !== 'function') {
        throw new TypeError('Callback must be a function');
    }

    const source = Object(this);
    const length = source.length >>> 0;

    let accumulator;
    let index = 0;

    // Check whether initialValue was supplied
    if (arguments.length >= 2) {
        accumulator = initialValue;
    } else {
        // Find the first existing index
        let found = false;

        while (index < length) {
            if (index in source) {
                accumulator = source[index];
                index++;
                found = true;
                break;
            }

            index++;
        }

        if (!found) {
            throw new TypeError(
                'Reduce of empty array with no initial value'
            );
        }
    }

    for (; index < length; index++) {
        if (index in source) {
            accumulator = callback(
                accumulator,
                source[index],
                index,
                source
            );
        }
    }

    return accumulator;
}
```

### **Example 1: With initial value**

```javascript
const numbers = [10, 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value,
    100
);

console.log(result);
// 160
```

Dry run:

| Iteration | Accumulator | Current value | Result |
| --------- | ----------- | ------------- | ------ |
| Initial   | 100         | -             | 100    |
| 1         | 100         | 10            | 110    |
| 2         | 110         | 20            | 130    |
| 3         | 130         | 30            | 160    |

### **Example 2: Without initial value**

```javascript
const numbers = [10, 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value
);

console.log(result);
// 60
```

Here, `10` becomes the initial accumulator. The callback starts from index 1.

### **Example 3: Sparse array**

```javascript
const numbers = [, , 10, , 20, 30];

const result = customReduce.call(
    numbers,
    (acc, value) => acc + value
);

console.log(result);
// 60
```

The first existing value, `10`, becomes the accumulator.

### **Example 4: Empty array**

```javascript
customReduce.call(
    [],
    (acc, value) => acc + value
);
```

Throws:

```plaintext
TypeError: Reduce of empty array with no initial value
```

But:

```javascript
const result = customReduce.call(
    [],
    (acc, value) => acc + value,
    0
);

console.log(result);
// 0
```

### **Important interview trap**

Never check whether the initial value is truthy.

Incorrect:

```javascript
if (initialValue) {
    accumulator = initialValue;
}
```

This fails for valid initial values such as:

```javascript
0
false
''
null
undefined
```

Instead, use:

```javascript
arguments.length >= 2
```

This distinguishes an omitted argument from an explicitly supplied `undefined`.

### **Complexity**

- Time: O(n)
- Auxiliary space: O(1)

**Senior-level note:** This implementation covers the important array-like and sparse-array behavior, but a fully specification-compliant polyfill must also account for details such as `ToLength`, proxies, and property access semantics.

## **3. Write a function to remove holes from a sparse array without removing explicit&#x20;**`undefined`**&#x20;values**

### **Problem**

Given:

```javascript
const arr = [10, , undefined, 20, , 30];
```

Return:

```javascript
[10, undefined, 20, 30]
```

Requirements:

- Remove only empty slots.
- Preserve explicit `undefined`.
- Preserve element order.
- Do not modify the original array.

### **Solution 1: Using a for loop**

```javascript
function removeHoles(array) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (Object.hasOwn(array, i)) {
            result.push(array[i]);
        }
    }

    return result;
}
```

### **Testing**

```javascript
const arr = [10, , undefined, 20, , 30];

const result = removeHoles(arr);

console.log(result);
// [10, undefined, 20, 30]

console.log(arr.length);
// 6

console.log(result.length);
// 4
```

### **Dry run**

| Index | Value     | Own property exists? | Action |
| ----- | --------- | -------------------- | ------ |
| 0     | 10        | Yes                  | Keep   |
| 1     | Hole      | No                   | Skip   |
| 2     | undefined | Yes                  | Keep   |
| 3     | 20        | Yes                  | Keep   |
| 4     | Hole      | No                   | Skip   |
| 5     | 30        | Yes                  | Keep   |

### **Solution 2: Using&#x20;**`filter()`

```javascript
function removeHoles(array) {
    return array.filter((_, index) =>
        Object.hasOwn(array, index)
    );
}
```

Why does this work?

`filter()` already skips holes. The callback is called for explicit `undefined` values, so those values remain in the result.

### **Solution 3: Using&#x20;**`reduce()`

```javascript
function removeHoles(array) {
    return array.reduce((result, value) => {
        result.push(value);
        return result;
    }, []);
}
```

`reduce()` skips holes but visits explicit `undefined` values.

### **Comparison**

| Approach | Time | Extra space | Readability |
| -------- | ---- | ----------- | ----------- |
| for loop | O(n) | O(n)        | Very good   |
| filter   | O(n) | O(n)        | Very good   |
| reduce   | O(n) | O(n)        | Good        |

**Senior interview point:** `Object.hasOwn(array, index)` specifically checks for an own indexed property. This avoids accidentally treating an inherited indexed property as an actual array element.

## **4. Implement Fisher-Yates shuffle using an injectable random-number function for testing**

### **Problem**

Implement a shuffle function that:

- Returns a shuffled copy.
- Does not modify the original array.
- Uses the Fisher-Yates algorithm.
- Accepts an injectable random-number generator.
- Can produce predictable results in unit tests.

### **Solution**

```javascript
function shuffle(array, random = Math.random) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const randomValue = random();

        if (
            typeof randomValue !== 'number' ||
            randomValue < 0 ||
            randomValue >= 1 ||
            !Number.isFinite(randomValue)
        ) {
            throw new RangeError(
                'Random function must return a number in [0, 1)'
            );
        }

        const j = Math.floor(randomValue * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}
```

### **Example 1: Normal shuffle**

```javascript
const numbers = [10, 20, 30, 40, 50];

const result = shuffle(numbers);

console.log(result);
// One possible shuffled result: [30, 50, 10, 40, 20]

console.log(numbers);
// [10, 20, 30, 40, 50]
```

The result varies because `Math.random()` produces different values.

### **Example 2: Predictable unit testing**

Inject a deterministic random function:

```javascript
const values = [0, 0, 0];

let index = 0;

const predictableRandom = () => values[index++];

const result = shuffle(
    [10, 20, 30, 40],
    predictableRandom
);

console.log(result);
// [20, 30, 40, 10]
```

### **Dry run**

Input:

```javascript
[10, 20, 30, 40]
```

Injected random values:

```javascript
[0, 0, 0]
```

| Iteration | i   | Random value | j   | Result             |
| --------- | --- | ------------ | --- | ------------------ |
| 1         | 3   | 0            | 0   | `[40, 20, 30, 10]` |
| 2         | 2   | 0            | 0   | `[30, 20, 40, 10]` |
| 3         | 1   | 0            | 0   | `[20, 30, 40, 10]` |

### **Why does Fisher-Yates work?**

At each iteration:

```javascript
const j = Math.floor(random() * (i + 1));
```

We select one uniformly random index between `0` and `i`, then swap the selected element with the element at position `i`.

After each iteration, the element at position `i` is finalized.

Every permutation has probability:

\\[ P = \frac{1}{n!} \\]

provided the random-number generator selects each index uniformly.

### **Complexity**

- Time: O(n)
- Extra space: O(n) because we copy the input.
- In-place version: O(1) auxiliary space.

### **Alternative: In-place shuffle**

```javascript
function shuffleInPlace(array, random = Math.random) {
    for (let i = array.length - 1; i > 0; i--) {
        const value = random();

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value >= 1
        ) {
            throw new RangeError('Invalid random value');
        }

        const j = Math.floor(value * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}
```

This version modifies the original array.

**Interview takeaway:** Dependency injection makes random behavior testable. You can supply a deterministic random generator instead of relying on unpredictable `Math.random()` results.

## **5. Build a React table with 100,000 records, ID-based updates, search, and virtualization**

### **Real-world scenario**

Imagine building a customer-management dashboard with 100,000 customer records.

Requirements:

1. Display 100,000 records.
2. Search by customer name or ID.
3. Update a customer's active status using their ID.
4. Avoid rendering all 100,000 DOM rows.
5. Keep React state immutable.
6. Maintain good scrolling performance.

### **Recommended architecture**

**100,000 customer records**

React state

**Search and filtering**

useDeferredValue + useMemo

**Virtualized list**

Only visible rows are rendered

**ID-based immutable update**

Update only the matching customer object

We'll use `react-window` version 1.x and its `FixedSizeList` API.

### **Step 1: Install the virtualization library**

```bash
npm install react-window@1
```

### **Step 2: Generate 100,000 records**

```javascript
function createUsers(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        name: `Customer ${index + 1}`,
        email: `customer${index + 1}@example.com`,
        active: index % 2 === 0
    }));
}
```

### **Step 3: Create a memoized virtual row component**

```javascript
import React, { memo } from 'react';

const UserRow = memo(function UserRow({
    index,
    style,
    data
}) {
    const user = data.users[index];

    return (
        <div
            style={{
                ...style,
                display: 'grid',
                gridTemplateColumns: '100px 1fr 2fr 120px',
                alignItems: 'center',
                borderBottom: '1px solid #ddd',
                padding: '0 12px',
                boxSizing: 'border-box'
            }}
        >
            <span>{user.id}</span>

            <span>{user.name}</span>

            <span>{user.email}</span>

            <button
                onClick={() => data.onToggle(user.id)}
            >
                {user.active ? 'Active' : 'Inactive'}
            </button>
        </div>
    );
});

export default UserRow;
```

`React.memo` can prevent unnecessary row renders when the row's props remain unchanged.

### **Step 4: Build the main component**

```javascript
import React, {
    useState,
    useMemo,
    useCallback,
    useDeferredValue
} from 'react';

import { FixedSizeList } from 'react-window';
import UserRow from './UserRow';

function CustomerTable() {
    const [users, setUsers] = useState(
        () => createUsers(100_000)
    );

    const [search, setSearch] = useState('');

    // Keep typing responsive while filtering is deprioritized.
    const deferredSearch = useDeferredValue(search);

    // Filter only when the data or search value changes.
    const filteredUsers = useMemo(() => {
        const query = deferredSearch.trim().toLowerCase();

        if (!query) {
            return users;
        }

        return users.filter(user =>
            user.name.toLowerCase().includes(query) ||
            String(user.id).includes(query)
        );
    }, [users, deferredSearch]);

    // Update a customer by ID.
    const toggleUser = useCallback((id) => {
        setUsers(previous =>
            previous.map(user =>
                user.id === id
                    ? {
                        ...user,
                        active: !user.active
                    }
                    : user
            )
        );
    }, []);

    // Stable data object for the virtualized list.
    const itemData = useMemo(() => ({
        users: filteredUsers,
        onToggle: toggleUser
    }), [filteredUsers, toggleUser]);

    return (
        <div>
            <h2>Customer Management</h2>

            <input
                type="text"
                value={search}
                placeholder="Search by customer name or ID"
                onChange={event =>
                    setSearch(event.target.value)
                }
            />

            <p>
                Showing {filteredUsers.length} customers
            </p>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr 2fr 120px',
                    padding: '12px',
                    fontWeight: 'bold'
                }}
            >
                <span>ID</span>
                <span>Name</span>
                <span>Email</span>
                <span>Status</span>
            </div>

            <FixedSizeList
                height={500}
                width="100%"
                itemCount={filteredUsers.length}
                itemSize={50}
                itemData={itemData}
                itemKey={(index, data) =>
                    data.users[index].id
                }
            >
                {UserRow}
            </FixedSizeList>
        </div>
    );
}

export default CustomerTable;
```

### **How does virtualization help?**

Without virtualization:

```plaintext
100,000 records
       |
       v
100,000 DOM rows
```

With virtualization:

```plaintext
100,000 records
       |
       v
Virtualized scrolling
       |
       v
Only visible rows + overscan rows
```

For a 500px viewport with 50px rows, approximately 10 rows are visible, plus any overscan rows configured by the library.

### **Step 5: Understand the performance characteristics**

| Operation             | Complexity   | Explanation                       |
| --------------------- | ------------ | --------------------------------- |
| Generate records      | O(n)         | Creates 100,000 objects           |
| Search                | O(n)         | Checks each customer              |
| Update using map      | O(n)         | Creates a new array               |
| Virtualized rendering | O(v)         | Renders visible rows and overscan |
| Lookup using Map      | O(1) average | Finds a record by ID              |

Here, `n` is the number of records and `v` is the number of visible rows plus overscan.

### **Step 6: How would you optimize this further?**

**A. Optimize search**

`useDeferredValue()` keeps typing responsive by allowing React to prioritize urgent updates. It does not eliminate the filtering work.

For more expensive searches:

- Use a Web Worker.
- Debounce search requests when appropriate.
- Use server-side search.
- Maintain search indexes for suitable data structures.

**B. Optimize record updates**

The `map()` implementation copies the array on every update. It is simple and correct, but costs O(n).

For more frequent updates, consider normalized state, an external store with record-level subscriptions, or a persistent data structure.

**C. Optimize data loading**

Do not necessarily load 100,000 records into the browser.

For large enterprise dashboards, consider:

- Server-side pagination.
- Server-side sorting.
- Server-side filtering.
- Fetching only the records required by the current view.

**D. Optimize rendering**

- Use virtualization.
- Use stable keys.
- Use memoized row components where beneficial.
- Avoid unnecessary object and callback recreation.
- Profile before introducing more complex optimizations.

### **Important senior-level interview distinction**

There are three different performance problems:

| Problem                     | Possible solution                     |
| --------------------------- | ------------------------------------- |
| Finding a customer          | Map/index lookup                      |
| Updating customer state     | Immutable updates or normalized state |
| Rendering 100,000 customers | Virtualization                        |

Solving one does not automatically solve the others.

# **Final complexity and concept revision**

| Challenge         | Core concept                       | Time complexity                 |
| ----------------- | ---------------------------------- | ------------------------------- |
| Custom filter     | Sparse-array handling              | O(n)                            |
| Custom reduce     | Optional initial value             | O(n)                            |
| Remove holes      | `Object.hasOwn()`                  | O(n)                            |
| Fisher-Yates      | Uniform random permutation         | O(n)                            |
| React large table | Virtualization and immutable state | O(n) update, O(v) rendered rows |

## **5 follow-up questions for senior interviews**

1. How would you implement a custom `flat()` method that supports arbitrary nesting depth?
2. How would you update a deeply nested object without using `structuredClone()`?
3. How would you implement an LRU cache using `Map`?
4. How would you prevent unnecessary React row re-renders when one customer changes?
5. How would you handle real-time updates to 100,000 records using WebSockets without repeatedly rebuilding the entire dataset?

These are natural next steps for testing advanced JavaScript and React performance knowledge.

# **5 Advanced JavaScript & React Interview Challenges**

These questions cover recursion, immutable updates, data structures, React rendering optimization, and real-time application architecture.

## **1. How would you implement a custom&#x20;**`flat()`**&#x20;method that supports arbitrary nesting depth?**

### **Problem**

Implement a custom `flat()` method that:

- Flattens nested arrays.
- Supports arbitrary nesting depth.
- Supports a specified depth.
- Does not modify the original array.
- Preserves the order of elements.
- Skips empty slots, like native `flat()`.

### **Solution 1: Recursive approach**

```javascript
function customFlat(array, depth = 1) {
    const result = [];

    function flatten(items, currentDepth) {
        for (let i = 0; i < items.length; i++) {
            // Skip sparse-array holes
            if (!(i in items)) continue;

            const value = items[i];

            if (
                Array.isArray(value) &&
                currentDepth > 0
            ) {
                flatten(value, currentDepth - 1);
            } else {
                result.push(value);
            }
        }
    }

    flatten(array, depth);

    return result;
}
```

### **Example 1: Default depth**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr));
// [1, 2, [3, [4]]]
```

### **Example 2: Depth 2**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr, 2));
// [1, 2, 3, [4]]
```

### **Example 3: Infinite depth**

```javascript
const arr = [1, [2, [3, [4, [5]]]]];

console.log(customFlat(arr, Infinity));
// [1, 2, 3, 4, 5]
```

### **Example 4: Sparse array**

```javascript
const arr = [1, , [2, , 3]];

console.log(customFlat(arr, Infinity));
// [1, 2, 3]
```

### **Dry run**

Input:

```javascript
[1, [2, [3, 4]]]
```

Depth = 2.

| Value       | Current depth | Action  |
| ----------- | ------------- | ------- |
| 1           | 2             | Push 1  |
| [2, [3, 4]] | 2             | Flatten |
| 2           | 1             | Push 2  |
| [3, 4]      | 1             | Flatten |
| 3           | 0             | Push 3  |
| 4           | 0             | Push 4  |

Result:

```javascript
[1, 2, 3, 4]
```

### **Solution 2: Iterative approach**

Recursion can cause a stack overflow for extremely deeply nested arrays. An iterative approach avoids recursive function calls.

```javascript
function customFlatIterative(array, depth = 1) {
    const result = [];
    const stack = [];

    for (let i = array.length - 1; i >= 0; i--) {
        if (i in array) {
            stack.push({
                value: array[i],
                depth
            });
        }
    }

    while (stack.length > 0) {
        const { value, depth } = stack.pop();

        if (Array.isArray(value) && depth > 0) {
            for (let i = value.length - 1; i >= 0; i--) {
                if (i in value) {
                    stack.push({
                        value: value[i],
                        depth: depth - 1
                    });
                }
            }
        } else {
            result.push(value);
        }
    }

    return result;
}
```

### **Comparison**

| Approach  | Time | Auxiliary space                       |
| --------- | ---- | ------------------------------------- |
| Recursive | O(n) | O(d) call stack, excluding output     |
| Iterative | O(n) | O(n) explicit stack, excluding output |

Here, `n` is the total number of visited elements and `d` is maximum nesting depth.

**Senior-level edge case:** Native `flat()` also handles array-like objects and uses array species construction. These implementations focus on ordinary arrays and do not reproduce every specification detail.

## **2. How would you update a deeply nested object without using&#x20;**`structuredClone()`**?**

### **Problem**

Suppose we have this object:

```javascript
const state = {
    user: {
        profile: {
            name: 'Alice',
            address: {
                city: 'Pune',
                country: 'India'
            }
        }
    }
};
```

Requirement: Update only the city without modifying the original object.

Expected result:

```javascript
{
    user: {
        profile: {
            name: 'Alice',
            address: {
                city: 'Mumbai',
                country: 'India'
            }
        }
    }
}
```

### **Solution 1: Manual spread operator**

```javascript
const updatedState = {
    ...state,
    user: {
        ...state.user,
        profile: {
            ...state.user.profile,
            address: {
                ...state.user.profile.address,
                city: 'Mumbai'
            }
        }
    }
};
```

### **Verify references**

```javascript
console.log(state.user.profile.address.city);
// Pune

console.log(updatedState.user.profile.address.city);
// Mumbai

console.log(state === updatedState);
// false

console.log(state.user === updatedState.user);
// false

console.log(
    state.user.profile.address ===
    updatedState.user.profile.address
);
// false
```

Unchanged branches can retain their references:

```javascript
console.log(
    state.user.profile.address.country ===
    updatedState.user.profile.address.country
);
// true
```

### **Solution 2: Generic immutable update using a path**

Instead of manually writing spread operators for every nested property, create a reusable function.

```javascript
function updateNestedObject(object, path, value) {
    if (path.length === 0) {
        return value;
    }

    const [key, ...remainingPath] = path;

    if (
        object === null ||
        typeof object !== 'object'
    ) {
        throw new TypeError('Invalid object path');
    }

    return {
        ...object,
        [key]: updateNestedObject(
            object[key],
            remainingPath,
            value
        )
    };
}
```

Usage:

```javascript
const updatedState = updateNestedObject(
    state,
    ['user', 'profile', 'address', 'city'],
    'Mumbai'
);

console.log(updatedState.user.profile.address.city);
// Mumbai

console.log(state.user.profile.address.city);
// Pune
```

This simple version handles ordinary objects. It does not preserve special object types, descriptors, or array-specific behavior.

### **Solution 3: Updating a nested array**

Original:

```javascript
const state = {
    users: [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ]
};
```

Update Bob:

```javascript
const updatedState = {
    ...state,
    users: state.users.map(user =>
        user.id === 2
            ? { ...user, name: 'Robert' }
            : user
    )
};
```

### **React example**

```javascript
const [state, setState] = useState(initialState);

function updateCity() {
    setState(previous =>
        updateNestedObject(
            previous,
            ['user', 'profile', 'address', 'city'],
            'Mumbai'
        )
    );
}
```

### **Important concept: Structural sharing**

**Original object**

user → profile → address → Pune

**Updated object**

New user → New profile → New address → Mumbai

Only the changed path is copied. Unchanged branches can be shared.

**Interview takeaway:** Deep cloning everything is often unnecessary. Copy only the objects along the path being changed.

## **3. How would you implement an LRU cache using&#x20;**`Map`**?**

### **Problem**

An LRU (Least Recently Used) cache stores a limited number of items.

When the cache reaches its capacity:

- Accessing an item makes it recently used.
- Updating an item makes it recently used.
- Adding a new item beyond capacity removes the least recently used item.

### **Example**

Cache capacity = 3.

| Operation  | Cache order (oldest → newest) |
| ---------- | ----------------------------- |
| set(A, 10) | A                             |
| set(B, 20) | A, B                          |
| set(C, 30) | A, B, C                       |
| get(A)     | B, C, A                       |
| set(D, 40) | C, A, D                       |

When D is inserted, B is removed because it is the least recently used.

### **Solution using Map**

JavaScript `Map` preserves insertion order, which makes it suitable for this implementation.

```javascript
class LRUCache {
    constructor(capacity) {
        if (!Number.isInteger(capacity) || capacity <= 0) {
            throw new RangeError(
                'Capacity must be a positive integer'
            );
        }

        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        const value = this.cache.get(key);

        // Move recently accessed key to the end.
        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {
        // Remove existing key before reinserting.
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        // Remove least recently used key.
        if (this.cache.size > this.capacity) {
            const oldestKey = this.cache.keys().next().value;

            this.cache.delete(oldestKey);
        }
    }

    display() {
        return [...this.cache.entries()];
    }
}
```

### **Testing**

```javascript
const cache = new LRUCache(3);

cache.put('A', 10);
cache.put('B', 20);
cache.put('C', 30);

console.log(cache.display());
// [['A', 10], ['B', 20], ['C', 30]]

console.log(cache.get('A'));
// 10

console.log(cache.display());
// [['B', 20], ['C', 30], ['A', 10]]

cache.put('D', 40);

console.log(cache.display());
// [['C', 30], ['A', 10], ['D', 40]]

console.log(cache.get('B'));
// -1
```

### **How does it work?**

The important operation is:

```javascript
this.cache.delete(key);
this.cache.set(key, value);
```

Deleting and reinserting an existing key moves it to the newest position in the Map's insertion order.

For eviction:

```javascript
const oldestKey = this.cache.keys().next().value;
```

The first key is the least recently used one.

### **Complexity**

| Operation | Average time complexity |
| --------- | ----------------------- |
| get       | O(1)                    |
| put       | O(1)                    |
| Eviction  | O(1)                    |
| Display   | O(n)                    |

JavaScript `Map` provides average sublinear access; O(1) is the usual interview assumption.

### **Alternative: Doubly linked list + Hash Map**

For a lower-level implementation or an interview requiring explicit data structures:

- Hash Map stores key → node.
- Doubly linked list maintains usage order.
- Head represents least recently used.
- Tail represents most recently used.

[When Memory is Limited: The Story of LRU vs LFU Cache | by Patilpriti | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/OMwdiWozCz1O48I2FPYvfJLid_dmXChAEVrWf7sUyvOKkethBC5U2qcNUCRnxGujam-754pvIUuUjUBfbpvD07QCtPCd8_GpRlYpJZoJoO4IBWpBevoGqXJsEuS17EdHSoQxXYAhp8INC1G0INJnFDZbPIvvgYK5q5wl5El3D4o?purpose=inline)

[medium.com](https://medium.com/%40patilpriti1930/when-memory-is-limited-the-story-of-lru-vs-lfu-cache-a9a526cc4f7d?utm_source=chatgpt.com)

This approach gives O(1) average lookup, insertion, deletion, and eviction.

**Senior interview takeaway:** `Map` provides a concise LRU implementation. A hash map plus doubly linked list demonstrates how LRU works internally.

## **4. How would you prevent unnecessary React row re-renders when one customer changes?**

### **Problem**

Suppose a React table displays 10,000 customers.

When customer ID 500 changes, ideally:

- Customer 500's row should update.
- Other customer rows should not re-render unnecessarily.
- The list should maintain stable keys.
- State updates should remain predictable.

### **Approach 1: React.memo and useCallback**

A basic implementation:

```javascript
import React, { memo, useCallback, useState } from 'react';

const UserRow = memo(function UserRow({ user, onToggle }) {
    console.log('Rendering:', user.id);

    return (
        <div>
            <span>{user.name}</span>

            <button onClick={() => onToggle(user.id)}>
                {user.active ? 'Active' : 'Inactive'}
            </button>
        </div>
    );
});

function UserList({ initialUsers }) {
    const [users, setUsers] = useState(initialUsers);

    const toggleUser = useCallback((id) => {
        setUsers(previous =>
            previous.map(user =>
                user.id === id
                    ? { ...user, active: !user.active }
                    : user
            )
        );
    }, []);

    return (
        <div>
            {users.map(user => (
                <UserRow
                    key={user.id}
                    user={user}
                    onToggle={toggleUser}
                />
            ))}
        </div>
    );
}
```

### **Why does this work?**

When the state changes:

```javascript
setUsers(previous =>
    previous.map(user =>
        user.id === id
            ? { ...user, active: !user.active }
            : user
    )
);
```

Only the matching object gets a new reference.

For unchanged users:

```javascript
previousUser === updatedUser
// true
```

For the changed user:

```javascript
previousUser === updatedUser
// false
```

`React.memo` compares props shallowly. Since the unchanged rows receive the same `user` reference and the same `onToggle` reference, they can skip rendering.

Important

`React.memo` is effective here because unchanged objects retain their references.

### **Approach 2: Virtualization**

For large tables, combine memoization with virtualization.

```javascript
import { FixedSizeList } from 'react-window';

const Row = memo(({ index, style, data }) => {
    const user = data[index];

    return (
        <div style={style}>
            {user.name}
        </div>
    );
});
```

This reduces the number of mounted rows to approximately the visible rows plus overscan.

### **Approach 3: Per-record subscriptions**

For high-frequency updates, a more advanced approach is to avoid passing one changing array or `itemData` object to every row.

Use a normalized external store where each row subscribes to its own customer record.

```javascript
function createUserStore(initialUsers) {
    const users = new Map(
        initialUsers.map(user => [user.id, user])
    );

    const listeners = new Map();

    return {
        getUser(id) {
            return users.get(id);
        },

        subscribe(id, listener) {
            if (!listeners.has(id)) {
                listeners.set(id, new Set());
            }

            const subscribers = listeners.get(id);
            subscribers.add(listener);

            return () => {
                subscribers.delete(listener);

                if (subscribers.size === 0) {
                    listeners.delete(id);
                }
            };
        },

        updateUser(id, update) {
            const previous = users.get(id);

            if (!previous) return;

            const next = {
                ...previous,
                ...update
            };

            users.set(id, next);

            listeners.get(id)?.forEach(listener => listener());
        }
    };
}
```

A row subscribes only to its own ID:

```javascript
import React, {
    memo,
    useCallback,
    useSyncExternalStore
} from 'react';

const UserRow = memo(function UserRow({ id, store }) {
    const subscribe = useCallback(
        listener => store.subscribe(id, listener),
        [id, store]
    );

    const getSnapshot = useCallback(
        () => store.getUser(id),
        [id, store]
    );

    const user = useSyncExternalStore(
        subscribe,
        getSnapshot
    );

    if (!user) return null;

    return (
        <div>
            {user.name}
            <span>{user.active ? 'Active' : 'Inactive'}</span>
        </div>
    );
});
```

Now updating customer 500 notifies only the subscribers of customer 500.

**Important:** Keep the store instance stable, such as creating it outside the component or initializing it with `useState`. Do not create a new store on every render.

### **Comparison**

| Approach                 | Best use                                  |
| ------------------------ | ----------------------------------------- |
| React.memo               | Avoid rendering rows with unchanged props |
| useCallback              | Maintain stable callback references       |
| useMemo                  | Cache expensive calculations              |
| Virtualization           | Reduce mounted DOM elements               |
| Per-record subscriptions | High-frequency individual record updates  |

**Senior interview takeaway:** For ordinary dashboards, `React.memo` plus immutable updates is often enough. For high-frequency data, consider normalized state and record-level subscriptions.

## **5. How would you handle real-time updates to 100,000 records using WebSockets without repeatedly rebuilding the entire dataset?**

### **Real-world scenario**

Imagine a financial dashboard displaying 100,000 customer accounts.

A WebSocket continuously sends updates:

```javascript
{
    id: 500,
    balance: 25000,
    status: 'ACTIVE'
}
```

Another update arrives:

```javascript
{
    id: 800,
    balance: 45000,
    status: 'INACTIVE'
}
```

Requirements:

1. Handle thousands of incoming updates.
2. Update only the affected customer records.
3. Avoid rebuilding the complete array for every message.
4. Avoid unnecessary React re-renders.
5. Keep the UI responsive.

### **Recommended architecture**

**WebSocket server**

Incoming customer updates

**Batching layer**

Collect updates using requestAnimationFrame

**Normalized data store**

Map: customer ID → customer object

**Record-level subscriptions**

Notify only affected customer rows

**Virtualized React table**

Render visible rows only

### **Step 1: Store data using Map**

Instead of storing all customers in a single React array, use a normalized store.

```javascript
function createCustomerStore(initialCustomers) {
    const customers = new Map(
        initialCustomers.map(customer => [
            customer.id,
            customer
        ])
    );

    const listeners = new Map();

    const ids = [...customers.keys()];
    const idsListeners = new Set();

    return {
        getIds() {
            return ids;
        },

        getCustomer(id) {
            return customers.get(id);
        },

        subscribeIds(listener) {
            idsListeners.add(listener);

            return () => idsListeners.delete(listener);
        },

        subscribeCustomer(id, listener) {
            if (!listeners.has(id)) {
                listeners.set(id, new Set());
            }

            const subscribers = listeners.get(id);
            subscribers.add(listener);

            return () => {
                subscribers.delete(listener);

                if (subscribers.size === 0) {
                    listeners.delete(id);
                }
            };
        },

        updateBatch(updates) {
            const changedIds = new Set();

            for (const update of updates) {
                const previous = customers.get(update.id);

                if (!previous) continue;

                const next = {
                    ...previous,
                    ...update
                };

                customers.set(update.id, next);
                changedIds.add(update.id);
            }

            // Notify only subscribers of changed records.
            for (const id of changedIds) {
                listeners.get(id)?.forEach(listener => {
                    listener();
                });
            }
        }
    };
}
```

### **Why use Map?**

Instead of:

```javascript
users.map(user =>
    user.id === id
        ? { ...user, ...update }
        : user
);
```

We can update a particular customer directly:

```javascript
customers.set(id, updatedCustomer);
```

Map lookup and replacement are O(1) on average.

More importantly, we avoid copying an entire 100,000-element array for each update.

### **Step 2: Batch incoming WebSocket messages**

Updating React state for every incoming message can create unnecessary work.

Instead, collect incoming messages and process them together.

```javascript
function createUpdateBatcher(store) {
    let pendingUpdates = new Map();
    let frameScheduled = false;

    function flush() {
        frameScheduled = false;

        const updates = [...pendingUpdates.values()];

        pendingUpdates.clear();

        if (updates.length > 0) {
            store.updateBatch(updates);
        }
    }

    function enqueue(update) {
        // Keep the latest update for each customer.
        pendingUpdates.set(update.id, {
            ...pendingUpdates.get(update.id),
            ...update
        });

        if (!frameScheduled) {
            frameScheduled = true;

            requestAnimationFrame(flush);
        }
    }

    return { enqueue, flush };
}
```

Example:

```javascript
batcher.enqueue({
    id: 500,
    balance: 25000
});

batcher.enqueue({
    id: 500,
    status: 'ACTIVE'
});

batcher.enqueue({
    id: 800,
    balance: 45000
});
```

The batch contains only two customer updates:

```javascript
[
    {
        id: 500,
        balance: 25000,
        status: 'ACTIVE'
    },
    {
        id: 800,
        balance: 45000
    }
]
```

This reduces repeated processing of the same record.

**Important:** Merging updates like this is safe for independent field patches. If the server sends complete snapshots, deletes, or order-dependent operations, handle those semantics explicitly rather than blindly merging.

### **Step 3: Create a React hook for individual customers**

Use React's `useSyncExternalStore` to subscribe to individual records.

```javascript
import {
    useCallback,
    useSyncExternalStore
} from 'react';

function useCustomer(store, id) {
    const subscribe = useCallback(
        listener => store.subscribeCustomer(id, listener),
        [store, id]
    );

    const getSnapshot = useCallback(
        () => store.getCustomer(id),
        [store, id]
    );

    return useSyncExternalStore(
        subscribe,
        getSnapshot
    );
}
```

Why use `useSyncExternalStore()`?

It is designed to connect React components to external stores and provides consistent subscription behavior with React concurrent rendering.

Also, `getSnapshot()` must return a cached/stable value when the record has not changed. Our store does that by retaining the existing object reference.

### **Step 4: Create a customer row**

```javascript
import React, { memo } from 'react';

const CustomerRow = memo(function CustomerRow({
    id,
    store
}) {
    const customer = useCustomer(store, id);

    if (!customer) return null;

    return (
        <div className="customer-row">
            <span>{customer.id}</span>

            <span>{customer.name}</span>

            <span>{customer.balance}</span>

            <span>{customer.status}</span>
        </div>
    );
});
```

When customer 500 changes:

- Customer 500's subscriber gets notified.
- Other customer subscribers are not notified.
- Unchanged rows retain their previous customer references.

### **Step 5: Connect the WebSocket**

```javascript
import React, {
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore
} from 'react';

import { FixedSizeList } from 'react-window';

function CustomerDashboard({ initialCustomers }) {
    const [store] = useState(
        () => createCustomerStore(initialCustomers)
    );

    const [search, setSearch] = useState('');

    const subscribeIds = useMemo(
        () => listener => store.subscribeIds(listener),
        [store]
    );

    const getIds = useMemo(
        () => () => store.getIds(),
        [store]
    );

    const ids = useSyncExternalStore(
        subscribeIds,
        getIds
    );

    const batcher = useMemo(
        () => createUpdateBatcher(store),
        [store]
    );

    useEffect(() => {
        const socket = new WebSocket(
            'wss://example.com/customers'
        );

        socket.onmessage = event => {
            const update = JSON.parse(event.data);

            batcher.enqueue(update);
        };

        return () => {
            socket.close();

            // Process any updates still waiting.
            batcher.flush();
        };
    }, [batcher]);

    const filteredIds = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return ids;

        return ids.filter(id => {
            const customer = store.getCustomer(id);

            return (
                String(id).includes(query) ||
                customer?.name.toLowerCase().includes(query)
            );
        });
    }, [ids, search, store]);

    const Row = ({ index, style }) => (
        <div style={style}>
            <CustomerRow
                id={filteredIds[index]}
                store={store}
            />
        </div>
    );

    return (
        <div>
            <h2>Live Customer Dashboard</h2>

            <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search customers"
            />

            <p>
                Customers: {filteredIds.length}
            </p>

            <FixedSizeList
                height={500}
                width="100%"
                itemCount={filteredIds.length}
                itemSize={50}
                itemKey={(index) => filteredIds[index]}
            >
                {Row}
            </FixedSizeList>
        </div>
    );
}
```

This is a simplified architectural example. A production implementation should also handle connection errors, reconnection, message validation, ordering, deletion, and search-index maintenance.

### **Step 6: Important production optimizations**

| Problem                        | Recommended solution               |
| ------------------------------ | ---------------------------------- |
| Too many WebSocket messages    | Batch updates                      |
| Same record updated repeatedly | Coalesce by ID                     |
| Unnecessary row renders        | Per-record subscriptions           |
| Too many DOM elements          | Virtualization                     |
| Expensive search               | Search index or server-side search |
| Lost connection                | Reconnection and resynchronization |
| Out-of-order messages          | Sequence numbers or versions       |
| Excessive incoming traffic     | Backpressure and bounded queues    |

### **Important: Handling out-of-order updates**

Suppose the server sends:

```javascript
{
    id: 500,
    version: 12,
    balance: 30000
}
```

Then an older update arrives:

```javascript
{
    id: 500,
    version: 11,
    balance: 25000
}
```

Without version checking, the old update could overwrite the newer balance.

One solution:

```javascript
function applyVersionedUpdate(previous, update) {
    if (update.version <= previous.version) {
        return previous;
    }

    return {
        ...previous,
        ...update
    };
}
```

In a production store, perform this check before replacing the record.

### **Complexity comparison**

| Strategy                         | Update cost                       |
| -------------------------------- | --------------------------------- |
| Array `.map()` for every message | O(n) per message                  |
| Map lookup and replacement       | O(1) average per record           |
| Batch of k Map updates           | O(k) average                      |
| Per-record notification          | O(subscribers of changed records) |
| Virtualized rendering            | O(visible rows + overscan)        |

The Map approach avoids rebuilding the entire dataset. It does not eliminate the cost of rendering affected components or maintaining search indexes.

# **Final senior interview summary**

| Question               | Main concept                  | What the interviewer evaluates |
| ---------------------- | ----------------------------- | ------------------------------ |
| 1. Custom flat         | Recursion and iteration       | Algorithm design               |
| 2. Deep object update  | Structural sharing            | Immutability                   |
| 3. LRU cache           | Map and linked list           | Data structures                |
| 4. React row rendering | Memoization and subscriptions | React performance              |
| 5. WebSocket updates   | Batching and normalized store | Application architecture       |

## **Five additional questions to take your preparation further**

1. How would you implement a custom `Promise.all()`?
2. How would you implement debounce and throttle with cancellation?
3. How would you handle WebSocket reconnection without losing updates?
4. How would you implement an infinite-scrolling React table with server-side pagination?
5. How would you design a real-time dashboard that receives 50,000 updates per second?

**Key senior-level lesson:** Don't optimize only the algorithm. Think about data structures, reference identity, rendering, network traffic, and consistency together.

# **5 Advanced JavaScript & React System Design Interview Questions**

These are senior-level topics involving asynchronous JavaScript, event scheduling, network reliability, React architecture, and high-throughput real-time systems.

## **1. How would you implement a custom&#x20;**`Promise.all()`**?**

### **Problem**

Implement a function that:

- Accepts an iterable of promises or normal values.
- Resolves when all promises resolve.
- Preserves the original input order.
- Rejects immediately when any input rejects.
- Resolves immediately for an empty iterable.

### **Solution**

```javascript
function customPromiseAll(iterable) {
    return new Promise((resolve, reject) => {
        const items = Array.from(iterable);
        const results = [];

        if (items.length === 0) {
            resolve(results);
            return;
        }

        let completed = 0;

        items.forEach((item, index) => {
            Promise.resolve(item)
                .then(value => {
                    results[index] = value;
                    completed++;

                    if (completed === items.length) {
                        resolve(results);
                    }
                })
                .catch(reject);
        });
    });
}
```

### **Example 1: All promises resolve**

```javascript
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
const p3 = Promise.resolve(30);

customPromiseAll([p1, p2, p3])
    .then(result => console.log(result))
    .catch(error => console.error(error));
```

Output:

```javascript
[10, 20, 30]
```

### **Example 2: Mixed promises and normal values**

```javascript
customPromiseAll([
    Promise.resolve('A'),
    'B',
    100
]).then(console.log);
```

Output:

```javascript
['A', 'B', 100]
```

### **Example 3: One promise rejects**

```javascript
customPromiseAll([
    Promise.resolve(10),
    Promise.reject('API failed'),
    Promise.resolve(30)
])
.then(console.log)
.catch(console.error);
```

Output:

```plaintext
API failed
```

### **Why do we use&#x20;**`Promise.resolve()`**?**

```javascript
Promise.resolve(item)
```

It converts normal values and thenables into promises.

This allows us to handle all input types consistently.

### **Why store results using the index?**

Consider:

```javascript
const promises = [
    delay(3000).then(() => 'A'),
    delay(1000).then(() => 'B'),
    delay(2000).then(() => 'C')
];
```

Completion order:

```plaintext
B → C → A
```

But Promise.all returns:

```javascript
['A', 'B', 'C']
```

Because results are stored using the original input index.

### **Dry run**

| Promise | Completion | Stored result    |
| ------- | ---------- | ---------------- |
| P1      | Third      | `results[0] = A` |
| P2      | First      | `results[1] = B` |
| P3      | Second     | `results[2] = C` |

The counter reaches 3 only after all three fulfill.

### **Complexity**

- Time: O(n) bookkeeping, excluding the asynchronous work.
- Space: O(n) for results.

**Senior interview note:** This is a simplified implementation for ordinary iterable inputs. The native `Promise.all()` has additional specification details around iterator handling, thenable assimilation, and abrupt completion.

## **2. How would you implement debounce and throttle with cancellation?**

Both techniques control how frequently a function executes.

### **Debounce**

Debounce executes a function only after a specified period has passed without another call.

**Real-world example:** Search suggestions.

When a user types:

```plaintext
R → Re → Rea → Reac → React
```

Instead of making five API requests, wait until typing stops.

### **Implementation**

```javascript
function debounce(callback, delay) {
    let timerId;

    function debounced(...args) {
        const context = this;

        clearTimeout(timerId);

        timerId = setTimeout(() => {
            callback.apply(context, args);
            timerId = undefined;
        }, delay);
    }

    debounced.cancel = () => {
        clearTimeout(timerId);
        timerId = undefined;
    };

    debounced.flush = () => {
        if (timerId === undefined) return;

        clearTimeout(timerId);
        timerId = undefined;

        callback();
    };

    return debounced;
}
```

A more complete implementation should preserve the latest arguments and `this` value when `flush()` is called:

```javascript
function debounce(callback, delay) {
    let timerId;
    let latestArgs;
    let latestThis;

    function invoke() {
        const args = latestArgs;
        const context = latestThis;

        timerId = undefined;
        latestArgs = latestThis = undefined;

        callback.apply(context, args);
    }

    function debounced(...args) {
        latestArgs = args;
        latestThis = this;

        clearTimeout(timerId);

        timerId = setTimeout(invoke, delay);
    }

    debounced.cancel = () => {
        clearTimeout(timerId);
        timerId = undefined;
        latestArgs = latestThis = undefined;
    };

    debounced.flush = () => {
        if (timerId !== undefined) {
            clearTimeout(timerId);
            invoke();
        }
    };

    return debounced;
}
```

Usage:

```javascript
const search = debounce(query => {
    console.log('API request:', query);
}, 500);

search('R');
search('Re');
search('React');
```

Only the last call executes after 500ms of inactivity.

Cancel:

```javascript
search.cancel();
```

Flush immediately:

```javascript
search('JavaScript');
search.flush();
```

### **Throttle**

Throttle ensures a function executes at most once during a specified time interval.

**Real-world example:** Scroll events, resize events, and frequent UI updates.

```javascript
function throttle(callback, delay) {
    let lastExecution = 0;
    let timerId;
    let latestArgs;
    let latestThis;

    function throttled(...args) {
        const now = Date.now();
        const remaining = delay - (now - lastExecution);

        latestArgs = args;
        latestThis = this;

        if (remaining <= 0) {
            clearTimeout(timerId);
            timerId = undefined;

            lastExecution = now;

            const callArgs = latestArgs;
            const context = latestThis;

            latestArgs = latestThis = undefined;

            callback.apply(context, callArgs);
        } else if (timerId === undefined) {
            timerId = setTimeout(() => {
                lastExecution = Date.now();
                timerId = undefined;

                const callArgs = latestArgs;
                const context = latestThis;

                latestArgs = latestThis = undefined;

                callback.apply(context, callArgs);
            }, remaining);
        }
    }

    throttled.cancel = () => {
        clearTimeout(timerId);

        timerId = undefined;
        latestArgs = latestThis = undefined;
        lastExecution = 0;
    };

    return throttled;
}
```

### **Comparison**

| Feature          | Debounce         | Throttle                   |
| ---------------- | ---------------- | -------------------------- |
| Execution        | After inactivity | At controlled intervals    |
| Search input     | Excellent        | Usually less suitable      |
| Scroll events    | Sometimes        | Excellent                  |
| Resize events    | Sometimes        | Excellent                  |
| Cancellation     | Supported        | Supported                  |
| Typical behavior | Last call wins   | Limits execution frequency |

### **React example**

```javascript
import { useEffect, useMemo, useState } from 'react';

function SearchBox() {
    const [query, setQuery] = useState('');

    const debouncedSearch = useMemo(
        () => debounce(value => {
            console.log('Search API:', value);
        }, 500),
        []
    );

    useEffect(() => {
        return () => debouncedSearch.cancel();
    }, [debouncedSearch]);

    function handleChange(event) {
        const value = event.target.value;

        setQuery(value);
        debouncedSearch(value);
    }

    return (
        <input
            value={query}
            onChange={handleChange}
            placeholder="Search..."
        />
    );
}
```

**Senior interview takeaway:** Debouncing controls when work starts; throttling controls how frequently work can execute.

## **3. How would you handle WebSocket reconnection without losing updates?**

### **Real-world scenario**

Imagine a live banking dashboard receiving account updates through WebSockets.

The connection drops temporarily because of:

- Network interruption.
- Server restart.
- Browser going offline.
- Load balancer disconnecting an idle connection.

The application must reconnect and recover updates that occurred while disconnected.

### **Important concept: Reconnecting is not the same as recovering missed messages**

Simply reconnecting is insufficient.

Consider:

```plaintext
Client receives update 101
Client receives update 102
Connection disconnects
Server generates updates 103, 104, 105
Client reconnects
```

Without a recovery mechanism, updates 103–105 may be lost.

The server must support message replay, a snapshot, or another synchronization mechanism.

### **Solution architecture**

**WebSocket connection**

Receive messages with sequence numbers

**Track last processed sequence**

Example: 102

**Connection lost**

Reconnect using exponential backoff

**Resume from sequence 102**

Server replays 103, 104, 105

**Apply missed updates**

Continue live streaming

### **Step 1: Server sends sequence numbers**

Example message:

```javascript
{
    sequence: 103,
    id: 500,
    balance: 25000,
    status: 'ACTIVE'
}
```

The client tracks the last successfully applied sequence.

```javascript
let lastSequence = 102;
```

When message 103 arrives:

```javascript
function processMessage(message) {
    if (message.sequence <= lastSequence) {
        return; // Duplicate or old message
    }

    if (message.sequence !== lastSequence + 1) {
        console.warn('Missing messages detected');
        return;
    }

    applyUpdate(message);

    lastSequence = message.sequence;
}
```

This example assumes a single ordered sequence. For multiple independent partitions, maintain a separate sequence per partition.

### **Step 2: Implement exponential backoff**

Repeatedly reconnecting immediately can overload the server.

Use exponential backoff with random jitter.

```javascript
function getReconnectDelay(attempt) {
    const baseDelay = 1000;
    const maxDelay = 30000;

    const exponentialDelay = Math.min(
        baseDelay * (2 ** attempt),
        maxDelay
    );

    const jitter = Math.random() * 1000;

    return exponentialDelay + jitter;
}
```

Example:

| Attempt | Approximate delay    |
| ------- | -------------------- |
| 1       | 1–2 seconds          |
| 2       | 2–3 seconds          |
| 3       | 4–5 seconds          |
| 4       | 8–9 seconds          |
| 5       | 16–17 seconds        |
| 6+      | Around 30–31 seconds |

Jitter prevents many clients from reconnecting simultaneously.

### **Step 3: WebSocket connection manager**

```javascript
class ReconnectingSocket {
    constructor(url, onMessage) {
        this.url = url;
        this.onMessage = onMessage;

        this.attempt = 0;
        this.socket = null;
        this.timer = null;
        this.closedManually = false;
        this.lastSequence = 0;
    }

    connect() {
        if (this.closedManually) return;

        const socket = new WebSocket(this.url);
        this.socket = socket;

        socket.onopen = () => {
            this.attempt = 0;

            // Ask the server to replay missed messages.
            socket.send(JSON.stringify({
                type: 'RESUME',
                lastSequence: this.lastSequence
            }));
        };

        socket.onmessage = event => {
            const message = JSON.parse(event.data);

            if (message.type === 'SNAPSHOT') {
                this.onMessage(message);
                this.lastSequence = message.sequence;
                return;
            }

            if (message.sequence <= this.lastSequence) {
                return;
            }

            if (message.sequence !== this.lastSequence + 1) {
                socket.send(JSON.stringify({
                    type: 'RESUME',
                    lastSequence: this.lastSequence
                }));

                return;
            }

            this.onMessage(message);
            this.lastSequence = message.sequence;
        };

        socket.onclose = () => {
            this.scheduleReconnect();
        };

        socket.onerror = () => {
            socket.close();
        };
    }

    scheduleReconnect() {
        if (this.closedManually || this.timer) return;

        const delay = getReconnectDelay(this.attempt++);

        this.timer = setTimeout(() => {
            this.timer = null;
            this.connect();
        }, delay);
    }

    close() {
        this.closedManually = true;

        clearTimeout(this.timer);
        this.timer = null;

        this.socket?.close();
    }
}
```

This is an architectural starting point, not a complete production implementation. In particular, the server's replay protocol, snapshot behavior, sequence scope, and message validation must be defined.

### **Step 4: What if the server cannot replay messages?**

Use snapshot synchronization.

For example:

1. Client reconnects.
2. Client requests the latest complete snapshot.
3. Server returns current customer data and a snapshot version.
4. Client replaces its local state with the snapshot.
5. Server streams messages after that snapshot version.

The snapshot and stream handoff must be coordinated by the server. Otherwise, updates can be missed between snapshot creation and subscription.

### **Step 5: Important production considerations**

| Problem               | Solution                             |
| --------------------- | ------------------------------------ |
| Duplicate messages    | Idempotent updates                   |
| Missing messages      | Sequence numbers and replay          |
| Server restart        | Durable event log                    |
| Long disconnection    | Snapshot resynchronization           |
| Reconnect storm       | Exponential backoff + jitter         |
| Slow client           | Bounded queues and backpressure      |
| Invalid messages      | Schema validation                    |
| Authentication expiry | Refresh authentication and reconnect |
| Component unmount     | Close socket and clear timers        |

**Important interview distinction:**

A WebSocket connection alone does not guarantee that no messages are lost. Reliable recovery requires cooperation from the server, typically through sequence numbers, durable message retention, replay, and snapshots.

## **4. How would you implement an infinite-scrolling React table with server-side pagination?**

### **Real-world scenario**

A customer dashboard contains 500,000 records.

Loading every record at once is expensive, so the backend exposes cursor-based pagination.

Example API:

```http
GET /api/customers?limit=50&cursor=abc123
```

Example response:

```javascript
{
    "items": [
        {
            "id": 101,
            "name": "Alice"
        },
        {
            "id": 102,
            "name": "Bob"
        }
    ],
    "nextCursor": "def456",
    "hasMore": true
}
```

### **Why cursor-based pagination?**

There are two common approaches:

| Offset pagination               | Cursor pagination                                  |
| ------------------------------- | -------------------------------------------------- |
| `page=2&limit=50`               | `cursor=abc123`                                    |
| Simple to implement             | Better for changing datasets                       |
| Large offsets can be expensive  | Efficient with suitable indexed ordering           |
| Records can shift between pages | More stable when cursor uses a unique ordering key |

For large changing datasets, cursor pagination is often preferable.

### **Architecture**

**React customer table**

**IntersectionObserver**

Detects when the bottom sentinel becomes visible

**Fetch next cursor**

GET /api/customers?cursor=...

**Append unique records**

Deduplicate by customer ID

### **Complete React implementation**

```javascript
import React, {
    useState,
    useEffect,
    useRef,
    useCallback
} from 'react';

function CustomerTable() {
    const [customers, setCustomers] = useState([]);
    const [cursor, setCursor] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const observerRef = useRef(null);
    const loadingRef = useRef(false);
    const cursorRef = useRef(null);
    const hasMoreRef = useRef(true);
    const seenIdsRef = useRef(new Set());

    const loadCustomers = useCallback(async (signal) => {
        if (loadingRef.current || !hasMoreRef.current) {
            return;
        }

        loadingRef.current = true;
        setLoading(true);
        setError('');

        try {
            const params = new URLSearchParams({
                limit: '50'
            });

            if (cursorRef.current) {
                params.set('cursor', cursorRef.current);
            }

            const response = await fetch(
                `/api/customers?${params}`,
                { signal }
            );

            if (!response.ok) {
                throw new Error('Failed to load customers');
            }

            const data = await response.json();

            setCustomers(previous => {
                const next = [...previous];

                for (const customer of data.items) {
                    if (!seenIdsRef.current.has(customer.id)) {
                        seenIdsRef.current.add(customer.id);
                        next.push(customer);
                    }
                }

                return next;
            });

            cursorRef.current = data.nextCursor;
            hasMoreRef.current = data.hasMore;

            setCursor(data.nextCursor);
            setHasMore(data.hasMore);
        } catch (error) {
            if (error.name !== 'AbortError') {
                setError(error.message);
            }
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        loadCustomers(controller.signal);

        return () => {
            controller.abort();
        };
    }, [loadCustomers]);

    const lastRowRef = useCallback(node => {
        observerRef.current?.disconnect();

        if (!node) return;

        observerRef.current = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    loadCustomers();
                }
            },
            {
                rootMargin: '200px'
            }
        );

        observerRef.current.observe(node);
    }, [loadCustomers]);

    useEffect(() => {
        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <div>
            <h2>Customer Table</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer, index) => (
                        <tr
                            key={customer.id}
                            ref={
                                index === customers.length - 1
                                    ? lastRowRef
                                    : null
                            }
                        >
                            <td>{customer.id}</td>
                            <td>{customer.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {loading && <p>Loading...</p>}

            {error && <p role="alert">{error}</p>}

            {!hasMore && <p>No more records.</p>}
        </div>
    );
}

export default CustomerTable;
```

This example illustrates cursor pagination and infinite loading. For production, the observer and request lifecycle should be further coordinated, particularly when search filters change or the component unmounts during a request.

### **Important implementation improvements**

**A. Search and filtering**

When the search query changes:

- Reset the cursor.
- Clear previously loaded records.
- Clear the deduplication set.
- Abort the previous request.
- Start loading from the first page for the new query.

**B. Prevent duplicate requests**

Use a loading guard or an in-flight request reference. This is especially important because `IntersectionObserver` can trigger multiple times.

**C. Handle stale requests**

Use `AbortController` and associate requests with the current search/filter version. An older response must not overwrite the latest search results.

**D. Add virtualization**

Infinite scrolling reduces how much data is initially loaded, but the DOM can still grow indefinitely.

For a long-running session, combine pagination with virtualization so old rows do not all remain mounted.

**E. Preserve record identity**

Use:

```javascript
key={customer.id}
```

Never use array indexes as keys when rows can be inserted, deleted, filtered, or reordered.

### **Complexity**

If each server page contains `k` records:

- Fetching one page: O(k) client-side processing.
- Appending records to an ordinary array: O(m + k), where m is the number already loaded.
- Rendering with virtualization: O(v), where v is the visible window plus overscan.

**Senior interview takeaway:** Infinite scrolling controls data loading. Virtualization controls DOM rendering. They solve different problems.

## **5. How would you design a real-time dashboard that receives 50,000 updates per second?**

### **Real-world scenario**

Imagine a financial monitoring dashboard receiving 50,000 account, transaction, and market updates every second.

Requirements:

- Process high-volume incoming events.
- Avoid freezing the browser.
- Display the latest values.
- Update only affected records.
- Avoid unnecessary React renders.
- Handle network interruptions.
- Maintain data consistency.

**First important decision:** Do not attempt to render 50,000 React updates every second.

Separate event ingestion from UI rendering.

### **Recommended architecture**

**Backend event producers**

50,000 events per second

**Message broker**

Partitioning, buffering, replay

**WebSocket gateway**

Subscriptions and delivery

**Browser ingestion**

WebSocket + Web Worker

**Batching and aggregation**

Coalesce updates by record ID

**Normalized client store**

Notify affected subscribers

**React dashboard**

Controlled rendering frequency + virtualization

### **Step 1: Use a message broker on the backend**

For high-volume event processing, consider technologies such as:

- Apache Kafka
- Apache Pulsar
- Redis Streams

The broker provides:

- Event buffering.
- Partitioning.
- Consumer groups.
- Replay capabilities.
- Fault tolerance.

Partition events by a suitable key, such as customer ID, so related events can maintain ordering within a partition.

### **Step 2: Use WebSocket subscriptions**

Instead of broadcasting every event to every connected browser, send only relevant updates.

Example:

```javascript
{
    type: 'ACCOUNT_UPDATE',
    sequence: 10501,
    id: 500,
    balance: 25000,
    version: 12
}
```

The backend should filter events based on the user's authorized subscriptions.

### **Step 3: Move expensive processing into a Web Worker**

A Web Worker can process incoming messages without blocking the main UI thread.

Main thread:

```javascript
const worker = new Worker(
    new URL('./dashboard.worker.js', import.meta.url),
    { type: 'module' }
);

const socket = new WebSocket(
    'wss://example.com/dashboard'
);

socket.onmessage = event => {
    worker.postMessage(event.data);
};

worker.onmessage = event => {
    updateDashboardStore(event.data);
};
```

Worker (`dashboard.worker.js`):

```javascript
const pendingUpdates = new Map();

self.onmessage = event => {
    const message = JSON.parse(event.data);

    const previous = pendingUpdates.get(message.id);

    pendingUpdates.set(message.id, {
        ...previous,
        ...message
    });
};

// Send aggregated updates periodically.
setInterval(() => {
    if (pendingUpdates.size === 0) return;

    const updates = [...pendingUpdates.values()];

    pendingUpdates.clear();

    self.postMessage(updates);
}, 100);
```

Here, updates are collected into approximately 100ms batches.

If the same account receives several independent field updates during that period, they can be merged into one latest-state update.

**Important:** Do not coalesce events when every event matters. Financial transactions, audit events, and event counters may need to preserve every individual event. In those cases, aggregate only the UI representation while retaining the complete event stream elsewhere.

### **Step 4: Update a normalized store**

Use a Map for efficient record lookup and replacement.

```javascript
const accounts = new Map();

function applyBatch(updates) {
    const changedIds = new Set();

    for (const update of updates) {
        const previous = accounts.get(update.id);

        if (!previous) continue;

        if (
            update.version <= previous.version
        ) {
            continue;
        }

        accounts.set(update.id, {
            ...previous,
            ...update
        });

        changedIds.add(update.id);
    }

    notifySubscribers(changedIds);
}
```

Instead of rebuilding a 100,000-element array for every update, this replaces only affected records.

For production, the store should also validate message schemas, handle missing records, and distinguish full snapshots from partial patches.

### **Step 5: Control React rendering frequency**

Suppose the backend sends 50,000 events per second.

We might process all relevant events but refresh the dashboard 10 times per second.

```javascript
const REFRESH_INTERVAL = 100;
```

This is approximately 10 UI refresh cycles per second.

The exact frequency should be selected based on user experience, display requirements, and measured browser performance.

Use:

- `useSyncExternalStore` for external store subscriptions.
- `React.memo` for stable row components.
- Virtualization for large tables.
- Aggregated chart updates instead of rendering every individual event.

### **Step 6: Apply backpressure**

What happens if incoming events arrive faster than the browser can process them?

Without controls:

```plaintext
Incoming events: 50,000/sec
Processing capacity: 20,000/sec

Backlog continuously grows.
Memory consumption increases.
UI becomes unresponsive.
```

Possible solutions:

1. Bound client-side queues.
2. Coalesce replaceable state updates.
3. Drop obsolete visual updates when appropriate.
4. Pause or reduce delivery where the protocol supports it.
5. Request a fresh snapshot if the client falls too far behind.
6. Move heavy processing to workers or backend services.

For events that cannot be dropped, the system must preserve them in a durable backend stream and let consumers recover from their last acknowledged position.

### **Step 7: Design separate data paths**

A useful architectural decision is to distinguish two types of information.

| Data type              | Processing strategy           |
| ---------------------- | ----------------------------- |
| Latest account balance | Keep latest value per account |
| Customer status        | Keep latest state             |
| Transaction history    | Preserve every event          |
| Audit records          | Durable event storage         |
| Chart values           | Aggregate into time buckets   |
| Live counters          | Incrementally aggregate       |

This distinction is crucial.

For example, if an account balance changes 100 times in one second, the dashboard may only need to display the latest balance. But a transaction-history component must not silently discard those 100 transactions.

### **Performance considerations**

| Area              | Recommended strategy         |
| ----------------- | ---------------------------- |
| Network           | WebSocket subscriptions      |
| Backend ingestion | Message broker               |
| Processing        | Web Worker                   |
| Data structure    | Map / normalized store       |
| Updates           | Batching and coalescing      |
| Rendering         | Controlled refresh frequency |
| Large tables      | Virtualization               |
| Charts            | Time-bucket aggregation      |
| Reliability       | Sequence numbers and replay  |
| Memory            | Bounded buffers              |

### **Senior-level discussion: What should you measure?**

Do not optimize based only on event count.

Monitor:

- Incoming events per second.
- Events processed per second.
- Queue length and processing lag.
- WebSocket latency.
- Worker processing time.
- Main-thread blocking time.
- React commit duration.
- Memory usage.
- Dropped or duplicated events.
- Snapshot recovery frequency.

**Interview takeaway:** Processing 50,000 events per second and rendering 50,000 updates per second are two different problems. A scalable design processes events efficiently, aggregates what can be aggregated, and updates the UI at a controlled frequency.

# **Final interview revision**

| No. | Topic                 | Key senior-level concept                    |
| --- | --------------------- | ------------------------------------------- |
| 1   | Custom Promise.all    | Promise aggregation and ordering            |
| 2   | Debounce and throttle | Event scheduling and cancellation           |
| 3   | WebSocket recovery    | Replay, sequence numbers, resynchronization |
| 4   | Infinite scrolling    | Cursor pagination and virtualization        |
| 5   | 50K real-time updates | Event-driven architecture and backpressure  |

## **Next 5 advanced interview challenges**

1. Implement a custom `Promise.race()`, `Promise.any()`, and `Promise.allSettled()`.
2. Implement a concurrency-limited promise pool that processes 100 API requests with a maximum of 5 running simultaneously.
3. Design a React application with micro-frontends and shared authentication.
4. How would you implement optimistic UI updates with rollback when an API request fails?
5. Design a real-time notification system using React, WebSockets, Redis, and Kafka.

These topics move beyond individual JavaScript methods into the architecture and engineering decisions expected in senior full-stack interviews.

# **5 Advanced JavaScript & React Senior Developer Interview Questions**

These questions cover promise orchestration, concurrency control, frontend architecture, state consistency, and distributed event-driven systems.

## **1. Implement custom&#x20;**`Promise.race()`**,&#x20;**`Promise.any()`**, and&#x20;**`Promise.allSettled()`

These three methods look similar, but their completion and rejection behavior is different.

### **A. Custom&#x20;**`Promise.race()`

**Requirement:** Return the result of the first promise that settles, whether fulfilled or rejected.

```javascript
function customPromiseRace(iterable) {
    return new Promise((resolve, reject) => {
        for (const item of iterable) {
            Promise.resolve(item).then(resolve, reject);
        }
    });
}
```

Example:

```javascript
const p1 = new Promise(resolve =>
    setTimeout(() => resolve('First'), 3000)
);

const p2 = new Promise(resolve =>
    setTimeout(() => resolve('Second'), 1000)
);

const p3 = new Promise((_, reject) =>
    setTimeout(() => reject('Third failed'), 2000)
);

customPromiseRace([p1, p2, p3])
    .then(console.log)
    .catch(console.error);
```

Output:

```plaintext
Second
```

**Why?**

`Promise.race()` settles as soon as the first input settles.

Important: If the iterable is empty, the returned promise remains pending forever.

### **B. Custom&#x20;**`Promise.any()`

**Requirement:** Return the first fulfilled promise. Reject only when every input rejects.

```javascript
function customPromiseAny(iterable) {
    return new Promise((resolve, reject) => {
        const items = Array.from(iterable);
        const errors = new Array(items.length);

        if (items.length === 0) {
            reject(new AggregateError([], 'All promises were rejected'));
            return;
        }

        let rejectedCount = 0;

        items.forEach((item, index) => {
            Promise.resolve(item)
                .then(resolve)
                .catch(error => {
                    errors[index] = error;
                    rejectedCount++;

                    if (rejectedCount === items.length) {
                        reject(
                            new AggregateError(
                                errors,
                                'All promises were rejected'
                            )
                        );
                    }
                });
        });
    });
}
```

Example:

```javascript
const p1 = Promise.reject('Server 1 failed');

const p2 = new Promise(resolve =>
    setTimeout(() => resolve('Server 2 success'), 2000)
);

const p3 = Promise.reject('Server 3 failed');

customPromiseAny([p1, p2, p3])
    .then(console.log)
    .catch(console.error);
```

Output:

```plaintext
Server 2 success
```

If all promises reject:

```javascript
customPromiseAny([
    Promise.reject('Error 1'),
    Promise.reject('Error 2')
])
.catch(error => {
    console.log(error instanceof AggregateError); // true
    console.log(error.errors);
});
```

Output:

```javascript
true
['Error 1', 'Error 2']
```

### **C. Custom&#x20;**`Promise.allSettled()`

**Requirement:** Wait for every promise to settle, regardless of whether it fulfills or rejects.

```javascript
function customPromiseAllSettled(iterable) {
    const items = Array.from(iterable);

    return Promise.all(
        items.map(item =>
            Promise.resolve(item).then(
                value => ({
                    status: 'fulfilled',
                    value
                }),
                reason => ({
                    status: 'rejected',
                    reason
                })
            )
        )
    );
}
```

Example:

```javascript
customPromiseAllSettled([
    Promise.resolve('Success'),
    Promise.reject('API failed'),
    100
]).then(console.log);
```

Output:

```javascript
[
    { status: 'fulfilled', value: 'Success' },
    { status: 'rejected', reason: 'API failed' },
    { status: 'fulfilled', value: 100 }
]
```

### **Comparison**

| Method                 | Resolves when        | Rejects when                                    |
| ---------------------- | -------------------- | ----------------------------------------------- |
| `Promise.race()`       | First input settles  | First input rejects                             |
| `Promise.any()`        | First input fulfills | All inputs reject                               |
| `Promise.allSettled()` | Every input settles  | Normally does not reject due to input rejection |
| `Promise.all()`        | Every input fulfills | First input rejects                             |

### **Dry run**

Inputs:

```javascript
[
    Promise.reject('A'),
    Promise.resolve('B'),
    Promise.resolve('C')
]
```

| Method         | Result                               |
| -------------- | ------------------------------------ |
| `race()`       | Depends on which settles first       |
| `any()`        | `B` or `C`, whichever fulfills first |
| `allSettled()` | Three status objects                 |
| `all()`        | Rejects with `A`                     |

### **Complexity**

For n inputs:

- Time: O(n) bookkeeping.
- Space: O(n) for results or errors.

**Senior-level note:** These are simplified implementations. Native Promise combinators also handle iterator errors and specification-level promise resolution behavior. `Promise.any()` preserves rejection reasons in input order, not rejection order.

## **2. Implement a concurrency-limited promise pool for 100 API requests, maximum 5 simultaneously**

### **Problem**

Suppose we have 100 customer API requests.

Requirements:

- Maximum 5 requests running simultaneously.
- Start another request whenever one finishes.
- Preserve the original result order.
- Handle individual failures.
- Do not start all 100 requests immediately.

### **Approach 1: Worker pool**

This is a commonly used approach.

```javascript
async function promisePool(tasks, concurrency = 5) {
    if (!Number.isInteger(concurrency) || concurrency < 1) {
        throw new RangeError('Concurrency must be a positive integer');
    }

    const results = new Array(tasks.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const index = nextIndex++;

            if (index >= tasks.length) {
                return;
            }

            try {
                results[index] = await tasks[index]();
            } catch (error) {
                results[index] = {
                    error: error.message
                };
            }
        }
    }

    const workers = Array.from(
        { length: Math.min(concurrency, tasks.length) },
        () => worker()
    );

    await Promise.all(workers);

    return results;
}
```

### **Usage**

```javascript
const tasks = Array.from(
    { length: 100 },
    (_, index) => async () => {
        const response = await fetch(`/api/users/${index + 1}`);

        if (!response.ok) {
            throw new Error(`Request ${index + 1} failed`);
        }

        return response.json();
    }
);

promisePool(tasks, 5).then(results => {
    console.log(results);
});
```

### **How does it work?**

**100 tasks, 5 workers**

**Worker 1**

Active

**Worker 2**

Active

**Worker 3**

Active

**Worker 4**

Active

**Worker 5**

Active

Each worker takes one task, waits for it to finish, and then takes another.

**Initial batch**

5 running

**One finishes**

1 new task starts

**All complete**

100 results

Example execution:

```plaintext
Time 0: Request 1, 2, 3, 4, 5 start
Time 1: Request 2 finishes → Request 6 starts
Time 2: Request 4 finishes → Request 7 starts
Time 3: Request 1 finishes → Request 8 starts
...
```

At no point will more than five workers be executing a task.

### **Approach 2: Batch processing**

A simpler alternative is to divide requests into batches of five.

```javascript
async function batchPool(tasks, limit = 5) {
    const results = [];

    for (let i = 0; i < tasks.length; i += limit) {
        const batch = tasks.slice(i, i + limit);

        const batchResults = await Promise.allSettled(
            batch.map(task => task())
        );

        results.push(...batchResults);
    }

    return results;
}
```

**Difference:**

- Worker pool: Starts a replacement immediately when any request finishes.
- Batch processing: Waits for every request in the current batch before starting the next batch.

For variable API response times, the worker pool generally offers better throughput.

### **Approach 3: Reusable concurrency limiter**

Sometimes you want a reusable limiter for individual operations.

```javascript
function createLimiter(limit) {
    let activeCount = 0;
    const queue = [];

    function runNext() {
        if (activeCount >= limit || queue.length === 0) {
            return;
        }

        const { task, resolve, reject } = queue.shift();

        activeCount++;

        Promise.resolve()
            .then(task)
            .then(resolve, reject)
            .finally(() => {
                activeCount--;
                runNext();
            });
    }

    return function limitTask(task) {
        return new Promise((resolve, reject) => {
            queue.push({ task, resolve, reject });
            runNext();
        });
    };
}
```

Usage:

```javascript
const limit = createLimiter(5);

const requests = Array.from({ length: 100 }, (_, index) =>
    limit(() => fetch(`/api/users/${index + 1}`))
);

const results = await Promise.allSettled(requests);
```

### **Comparison**

| Approach         | Best use case                                              |
| ---------------- | ---------------------------------------------------------- |
| Worker pool      | Processing a fixed list of tasks                           |
| Batch processing | Simple grouped API requests                                |
| Reusable limiter | Limiting requests across different parts of an application |

**Senior interview considerations:**

- Add retry with exponential backoff for transient failures.
- Support cancellation with `AbortController`.
- Consider rate limits such as 100 requests per minute separately from concurrency limits.
- Avoid unbounded queues for very large task streams.
- Preserve task identity and result ordering.
- Decide whether one task failure should stop the entire pool.

### **Complexity**

For n tasks:

- Scheduling: O(n).
- Result storage: O(n).
- Active execution: At most O(c), where c is the concurrency limit.
- Total execution time depends on the request durations and concurrency.

For 100 tasks and a concurrency limit of 5, at most five tasks run simultaneously.

## **3. Design a React application with micro-frontends and shared authentication**

### **Real-world scenario**

Imagine an enterprise banking portal with several independently developed modules:

- Dashboard
- Customer management
- Payments
- Reports
- User profile

Different development teams own different modules, but users should experience one application.

This is where micro-frontends are useful.

### **Recommended architecture**

**Main application / Shell**

Routing · Navigation · Layout · Error boundaries

**Shared platform services**

Authentication · Permissions · Design system · Logging

**Dashboard MFE**

Team A

**Payments MFE**

Team B

**Customers MFE**

Team C

**Reports MFE**

Team D

### **Step 1: Choose a micro-frontend integration strategy**

| Strategy               | Description                                         | Suitable when                                       |
| ---------------------- | --------------------------------------------------- | --------------------------------------------------- |
| Module Federation      | Loads independently deployed JavaScript modules     | Teams use compatible frontend tooling               |
| Single-SPA             | Orchestrates multiple frontend applications         | Different applications need lifecycle orchestration |
| Web Components         | Integrates independently built custom elements      | Framework independence is important                 |
| Build-time integration | Combines packages during build                      | Independent deployment is not essential             |
| iframe                 | Isolates applications in separate browsing contexts | Strong isolation is required                        |

For a React application, Module Federation is a common choice.

### **Step 2: Configure the shell application**

Example using Webpack Module Federation:

```javascript
// webpack.config.js

const ModuleFederationPlugin =
    require('webpack').container.ModuleFederationPlugin;

module.exports = {
    plugins: [
        new ModuleFederationPlugin({
            name: 'shell',

            remotes: {
                dashboard:
                    'dashboard@http://localhost:3001/remoteEntry.js',

                payments:
                    'payments@http://localhost:3002/remoteEntry.js',

                customers:
                    'customers@http://localhost:3003/remoteEntry.js'
            },

            shared: {
                react: {
                    singleton: true,
                    requiredVersion: '^18.0.0'
                },

                'react-dom': {
                    singleton: true,
                    requiredVersion: '^18.0.0'
                }
            }
        })
    ]
};
```

The remote applications expose their components independently.

Example remote configuration:

```javascript
// Dashboard remote webpack configuration

new ModuleFederationPlugin({
    name: 'dashboard',

    filename: 'remoteEntry.js',

    exposes: {
        './Dashboard': './src/Dashboard'
    },

    shared: {
        react: { singleton: true },
        'react-dom': { singleton: true }
    }
});
```

### **Step 3: Load micro-frontends in the shell**

```javascript
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Dashboard = lazy(() => import('dashboard/Dashboard'));
const Payments = lazy(() => import('payments/Payments'));
const Customers = lazy(() => import('customers/Customers'));

function App() {
    return (
        <BrowserRouter>
            <Navigation />

            <Suspense fallback={<div>Loading module...</div>}>
                <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/customers" element={<Customers />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
```

In production, remote loading should also have an error boundary and a fallback for unavailable remote applications.

### **Step 4: Design shared authentication**

This is the most important architectural decision.

You should avoid implementing separate login systems inside every micro-frontend.

Use a central identity provider.

Examples include:

- Keycloak
- Auth0
- Microsoft Entra ID

Recommended authentication flow:

**User opens application**

**Shell checks authentication**

**Identity provider**

OAuth 2.0 / OpenID Connect

**Secure session established**

**Shell loads authorized micro-frontends**

### **Step 5: Share authentication context**

The shell can expose a small authentication interface.

```javascript
const authService = {
    getCurrentUser() {
        return currentUser;
    },

    isAuthenticated() {
        return Boolean(currentUser);
    },

    hasPermission(permission) {
        return currentUser?.permissions?.includes(permission) ?? false;
    }
};

export default authService;
```

A micro-frontend can consume this interface through an agreed integration contract.

For example:

```javascript
function Payments({ auth }) {
    if (!auth.isAuthenticated()) {
        return <div>Please sign in.</div>;
    }

    if (!auth.hasPermission('PAYMENTS_VIEW')) {
        return <div>Access denied.</div>;
    }

    return <PaymentsDashboard />;
}
```

The actual interface can be injected by the shell or exposed through a shared platform package.

### **Important security consideration**

Frontend permission checks are for user experience, not security enforcement.

The backend must independently validate authentication and authorization for every protected API request.

For browser-based applications, a common design is:

- Use OpenID Connect Authorization Code Flow with PKCE.
- Keep sensitive session credentials in appropriately protected cookies, commonly `HttpOnly`, `Secure`, and suitable `SameSite` settings.
- Avoid storing long-lived access or refresh tokens in `localStorage`.
- Validate authorization on the backend.
- Apply CSRF protections when cookie-based authentication is used.
- Define a coordinated logout and session-expiry strategy.

### **Step 6: Share common functionality carefully**

| Shared functionality | Recommended approach                             |
| -------------------- | ------------------------------------------------ |
| Authentication       | Central identity provider and shell              |
| Design system        | Shared component library                         |
| Routing              | Shell owns top-level routes                      |
| User context         | Small shared contract                            |
| API clients          | Shared package or platform service               |
| Logging              | Centralized observability                        |
| Business state       | Keep within owning micro-frontend where possible |

Avoid sharing one giant global React state across all micro-frontends. It creates tight coupling and makes independent deployment harder.

### **Senior-level interview challenges**

**What happens if the Payments micro-frontend fails?**

- Shell should continue running.
- Show a module-specific fallback.
- Log the error.
- Provide a retry mechanism.

**What happens if two micro-frontends use incompatible React versions?**

- Define dependency compatibility policies.
- Use separate runtime boundaries where required.
- Avoid assuming every remote can share one singleton version.

**What happens when the user logs out?**

- Invalidate the central session.
- Notify all active modules.
- Clear module-specific user state.
- Close authenticated WebSocket connections.
- Redirect to the identity provider's logout flow when appropriate.

**Interview takeaway:** A micro-frontend architecture should support independent deployment without sacrificing consistent authentication, authorization, routing, observability, and user experience.

## **4. How would you implement optimistic UI updates with rollback when an API request fails?**

### **Real-world scenario**

Imagine a task-management application.

A user clicks the Complete button.

Instead of waiting for the server response, the UI immediately displays the task as completed.

If the server request fails, the application restores the previous state.

This is called optimistic UI updating.

### **Normal API approach**

```plaintext
User clicks Complete
       ↓
API request
       ↓
Wait for server response
       ↓
Update UI
```

### **Optimistic UI approach**

```plaintext
User clicks Complete
       ↓
Update UI immediately
       ↓
Send API request
       ↓
   API succeeds?
     /       \
   Yes       No
    ↓         ↓
 Keep UI    Rollback UI
```

### **Approach 1: React useState with rollback**

```javascript
import React, { useState } from 'react';

function TaskList() {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Learn React', completed: false },
        { id: 2, title: 'Learn JavaScript', completed: false }
    ]);

    const [pendingIds, setPendingIds] = useState([]);

    async function toggleTask(id) {
        const previousTask = tasks.find(task => task.id === id);

        if (!previousTask) return;

        // 1. Optimistic update
        setTasks(previous =>
            previous.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );

        setPendingIds(previous => [...previous, id]);

        try {
            // 2. API request
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    completed: !previousTask.completed
                })
            });

            if (!response.ok) {
                throw new Error('Unable to update task');
            }

            const updatedTask = await response.json();

            // 3. Synchronize with server response
            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (error) {
            // 4. Rollback
            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? previousTask : task
                )
            );

            console.error(error);
        } finally {
            setPendingIds(previous =>
                previous.filter(taskId => taskId !== id)
            );
        }
    }

    return (
        <div>
            {tasks.map(task => (
                <div key={task.id}>
                    <span>{task.title}</span>

                    <button
                        disabled={pendingIds.includes(task.id)}
                        onClick={() => toggleTask(task.id)}
                    >
                        {task.completed ? 'Completed' : 'Complete'}
                    </button>
                </div>
            ))}
        </div>
    );
}
```

This is a basic implementation, but it has an important concurrency limitation: two overlapping mutations to the same task can cause an older failed request to overwrite a newer successful update.

### **Approach 2: Snapshot-based rollback with TanStack Query**

For production applications, a server-state library can simplify optimistic updates.

Using TanStack Query:

```javascript
import { useMutation, useQueryClient } from '@tanstack/react-query';

function useUpdateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, completed }) => {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ completed })
            });

            if (!response.ok) {
                throw new Error('Update failed');
            }

            return response.json();
        },

        onMutate: async ({ id, completed }) => {
            await queryClient.cancelQueries({
                queryKey: ['tasks']
            });

            const previousTasks =
                queryClient.getQueryData(['tasks']);

            queryClient.setQueryData(
                ['tasks'],
                previous =>
                    previous?.map(task =>
                        task.id === id
                            ? { ...task, completed }
                            : task
                    )
            );

            return { previousTasks };
        },

        onError: (_error, _variables, context) => {
            queryClient.setQueryData(
                ['tasks'],
                context?.previousTasks
            );
        },

        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: ['tasks']
            });
        }
    });
}
```

Usage:

```javascript
function TaskItem({ task }) {
    const updateTask = useUpdateTask();

    return (
        <button
            onClick={() =>
                updateTask.mutate({
                    id: task.id,
                    completed: !task.completed
                })
            }
        >
            {task.completed ? 'Completed' : 'Complete'}
        </button>
    );
}
```

### **Approach 3: Use&#x20;**`useOptimistic`

React also provides the `useOptimistic` Hook for optimistic UI state.

```javascript
import React, { useOptimistic, useState } from 'react';

function TaskList({ initialTasks }) {
    const [tasks, setTasks] = useState(initialTasks);

    const [optimisticTasks, updateOptimisticTasks] =
        useOptimistic(
            tasks,
            (currentTasks, updatedTask) =>
                currentTasks.map(task =>
                    task.id === updatedTask.id
                        ? { ...task, ...updatedTask }
                        : task
                )
        );

    async function updateTask(id, completed) {
        updateOptimisticTasks({ id, completed });

        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ completed })
            });

            if (!response.ok) {
                throw new Error('Update failed');
            }

            const updatedTask = await response.json();

            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (error) {
            console.error(error);
            // When the Action finishes, the optimistic state
            // falls back to the underlying tasks state.
        }
    }

    return (
        <div>
            {optimisticTasks.map(task => (
                <button
                    key={task.id}
                    onClick={() => updateTask(
                        task.id,
                        !task.completed
                    )}
                >
                    {task.title}: {task.completed ? 'Done' : 'Pending'}
                </button>
            ))}
        </div>
    );
}
```

`useOptimistic` is designed to work within React Actions or transitions. In a production component, call the asynchronous update through an appropriate Action/transition so the optimistic state is scoped correctly.

### **Important interview question: What if two requests update the same record?**

Consider:

```plaintext
Request A: Mark task completed
Request B: Mark task incomplete

Request B succeeds
Request A fails later
```

A naive snapshot rollback from request A might overwrite the newer state from request B.

Possible solutions:

1. Serialize mutations per record.
2. Use mutation IDs and ignore stale responses.
3. Use server-side record versions.
4. Reconcile with the latest server response.
5. Invalidate and refetch after conflicting mutations.

For example, use a version field:

```javascript
{
    id: 101,
    completed: true,
    version: 8
}
```

The server can reject updates based on an outdated version using optimistic concurrency control.

### **Optimistic UI best practices**

| Concern           | Solution                        |
| ----------------- | ------------------------------- |
| API failure       | Rollback                        |
| Multiple updates  | Mutation IDs or serialization   |
| Stale response    | Version checking                |
| Duplicate request | Idempotency key                 |
| Server conflict   | Refetch and reconcile           |
| Loading feedback  | Pending state                   |
| Network offline   | Queue or retry when appropriate |

**Interview takeaway:** Optimistic updates improve perceived responsiveness, but correct rollback and reconciliation become difficult when multiple mutations overlap. Always consider concurrent updates, not just a single API failure.

## **5. Design a real-time notification system using React, WebSockets, Redis, and Kafka**

### **Real-world scenario**

Imagine an enterprise application where users receive notifications for:

- New customer registrations.
- Payment status changes.
- Account activity.
- Approval requests.
- System alerts.
- Important announcements.

Requirements:

1. Notifications should arrive in real time.
2. Offline users should receive missed notifications after reconnecting.
3. Notifications should be user-specific.
4. Users can mark notifications as read.
5. Duplicate notifications should be avoided.
6. The system should support millions of users.

### **Step 1: Overall architecture**

**Business services**

Payment · Customer · Order · Approval

**Apache Kafka**

Durable notification events

**Notification service**

Validation · Preferences · User routing

**Database**

Persistent notification history

**Redis**

Pub/Sub · Presence · Cache

**WebSocket gateway**

Manage active user connections

**React notification center**

Bell icon · Unread count · Notification list

### **Step 2: Understand the responsibility of each technology**

| Technology           | Responsibility                                   |
| -------------------- | ------------------------------------------------ |
| React                | Notification UI                                  |
| WebSocket            | Real-time communication                          |
| Kafka                | Durable event streaming                          |
| Redis Pub/Sub        | Distribute live events between gateway instances |
| Redis cache          | Cache presence and frequently accessed data      |
| Database             | Persist notification history and read status     |
| Notification service | Business rules and notification creation         |

**Important distinction:** Redis Pub/Sub is not a durable message queue. If a subscriber is disconnected, it can miss published messages. Kafka and persistent storage provide recovery capabilities.

### **Step 3: Backend produces notification events**

Suppose a payment service publishes an event.

Example Kafka event:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'PAYMENT_SUCCESS',
    userId: 'user-101',
    payload: {
        paymentId: 'PAY-5001',
        amount: 5000,
        currency: 'INR'
    },
    createdAt: '2026-12-28T10:00:00Z'
}
```

The payment service publishes this event to a Kafka topic:

```plaintext
notification-events
```

A notification consumer subscribes to this topic.

### **Step 4: Notification service processes events**

The notification service:

1. Consumes the Kafka event.
2. Validates the event.
3. Checks user notification preferences.
4. Creates a persistent notification record.
5. Publishes a live notification event to Redis.

Example notification record:

```javascript
{
    id: 'notification-1001',
    eventId: 'evt-1001',
    userId: 'user-101',
    title: 'Payment successful',
    message: 'Your payment was completed successfully.',
    read: false,
    createdAt: '2026-12-28T10:00:00Z'
}
```

Use a database with an appropriate index on:

```plaintext
(userId, createdAt)
```

For unread notifications, an index involving `userId` and `read` can also help, depending on the database and query patterns.

### **Step 5: Redis distributes live notifications**

Suppose there are three WebSocket gateway servers.

**Redis Pub/Sub**

**Gateway 1**

Users A, B

**Gateway 2**

Users C, D

**Gateway 3**

Users E, F

Each gateway delivers a notification only to the authenticated user's connection.

A possible Redis channel convention:

```plaintext
notifications:user-101
```

The notification service publishes:

```javascript
{
    id: 'notification-1001',
    userId: 'user-101',
    title: 'Payment successful',
    read: false
}
```

The gateway handling `user-101` forwards the event to that user's WebSocket connection.

For large systems, avoid creating excessive Redis channels without considering subscription overhead. A shared channel per gateway or a broker-backed routing strategy may be more appropriate.

### **Step 6: WebSocket gateway**

Simplified Node.js example using the `ws` package:

```javascript
import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({
    port: 8080
});

const userConnections = new Map();

wss.on('connection', (socket, request) => {
    // Authentication must happen before associating
    // a socket with a user.
    const userId = authenticateConnection(request);

    if (!userId) {
        socket.close(1008, 'Unauthorized');
        return;
    }

    if (!userConnections.has(userId)) {
        userConnections.set(userId, new Set());
    }

    const connections = userConnections.get(userId);

    connections.add(socket);

    socket.on('close', () => {
        connections.delete(socket);

        if (connections.size === 0) {
            userConnections.delete(userId);
        }
    });
});

function sendNotification(userId, notification) {
    const connections = userConnections.get(userId);

    if (!connections) return;

    for (const socket of connections) {
        if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify(notification));
        }
    }
}
```

This example shows connection routing inside one process. In a distributed deployment, each gateway also subscribes to its relevant Redis messages and routes them to its local sockets.

The `authenticateConnection` function is intentionally abstract: authentication should validate a secure session or token rather than trusting a user ID supplied by the browser.

### **Step 7: React notification component**

```javascript
import React, { useEffect, useState } from 'react';

function NotificationCenter() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const socket = new WebSocket(
            'wss://example.com/notifications'
        );

        socket.onmessage = event => {
            const notification = JSON.parse(event.data);

            setNotifications(previous => {
                if (
                    previous.some(
                        item => item.id === notification.id
                    )
                ) {
                    return previous;
                }

                return [notification, ...previous];
            });
        };

        return () => {
            socket.close();
        };
    }, []);

    const unreadCount = notifications.filter(
        notification => !notification.read
    ).length;

    return (
        <div>
            <button>
                Notifications ({unreadCount})
            </button>

            <ul>
                {notifications.map(notification => (
                    <li key={notification.id}>
                        <strong>{notification.title}</strong>
                        <p>{notification.message}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NotificationCenter;
```

This demonstrates live delivery, but it is not yet a complete notification center. A production application must also fetch notification history, support reconnecting, and synchronize read status with the backend.

### **Step 8: Implement mark-as-read functionality**

Frontend:

```javascript
async function markAsRead(notificationId) {
    const response = await fetch(
        `/api/notifications/${notificationId}/read`,
        {
            method: 'PATCH'
        }
    );

    if (!response.ok) {
        throw new Error('Unable to update notification');
    }
}
```

Backend responsibilities:

- Authenticate the user.
- Verify notification ownership.
- Update the persistent read status.
- Return the updated notification.
- Keep unread counts consistent.

Never rely on the frontend alone to enforce notification ownership.

### **Step 9: Recover notifications after disconnection**

This is an important senior-level requirement.

Example:

```plaintext
10:00 - User connected
10:01 - Notification A received
10:02 - User disconnected
10:03 - Notification B created
10:04 - Notification C created
10:05 - User reconnects
```

The client must receive B and C after reconnecting.

**Solution: Persistent notification history.**

On reconnect:

```http
GET /api/notifications?after=notification-1001
```

The backend returns the missing notifications.

For reliable pagination, use an opaque cursor or a stable ordered sequence rather than relying on timestamps alone.

The flow becomes:

1. Authenticate the WebSocket connection.
2. Fetch notifications after the last acknowledged cursor.
3. Deliver missed notifications.
4. Establish or confirm live subscription.
5. Continue receiving live events.
6. Deduplicate by notification ID.

The backend should coordinate the history fetch and live subscription so an event arriving during reconnect cannot fall between the two operations.

### **Step 10: Handle duplicate notifications**

Kafka consumers can process an event more than once, particularly when a consumer restarts around an acknowledgment boundary.

Use an idempotency strategy.

For example, enforce a unique database constraint on:

```plaintext
(eventId, userId)
```

Before creating a notification, check whether that event has already been processed for that user.

A robust approach is a transactional outbox:

1. Business transaction records the business change and an outbox event together.
2. An outbox publisher sends the event to Kafka.
3. The notification consumer creates the notification idempotently.
4. Kafka offset is committed after successful processing.

This reduces the risk of losing events between a database transaction and event publication.

### **Step 11: Production failure scenarios**

| Scenario                      | Solution                                                             |
| ----------------------------- | -------------------------------------------------------------------- |
| WebSocket disconnected        | Reconnect with backoff and jitter                                    |
| User offline                  | Persistent notification history                                      |
| Duplicate Kafka event         | Idempotency key                                                      |
| Redis unavailable             | Reconnect and rebuild subscriptions; recover from persistent history |
| Gateway restart               | Reconnect client and replay missed notifications                     |
| Large notification volume     | Pagination and batching                                              |
| Too many unread notifications | Server-side unread count                                             |
| Unauthorized connection       | Authenticate and authorize each session                              |
| Read status conflict          | Server-side reconciliation                                           |
| Kafka consumer failure        | Retry, dead-letter topic, monitoring                                 |

### **Step 12: Scaling considerations**

For a large deployment:

- Run multiple Kafka partitions and consumer instances.
- Use user ID as a partition key when per-user event ordering is important.
- Scale WebSocket gateways horizontally.
- Use Redis for cross-gateway event distribution and presence where appropriate.
- Persist notification history independently of WebSocket delivery.
- Use bounded per-connection outbound queues.
- Disconnect or resynchronize slow clients rather than allowing unlimited memory growth.
- Monitor consumer lag, delivery latency, reconnect rates, and failed notifications.

**Important architecture distinction:**

Kafka is the durable event pipeline. Redis Pub/Sub is a live distribution mechanism. The database is the notification history. WebSockets deliver events to currently connected browsers.

These responsibilities should not be confused.

# **Final senior interview revision**

| Question            | Main concepts to explain                         |
| ------------------- | ------------------------------------------------ |
| Promise combinators | Fulfillment, rejection, ordering, AggregateError |
| Concurrency pool    | Worker scheduling, limits, retries, cancellation |
| Micro-frontends     | Module Federation, shell, shared authentication  |
| Optimistic updates  | Immediate UI, rollback, reconciliation           |
| Notification system | Kafka, Redis, WebSockets, persistence, replay    |

## **Additional senior-level follow-up questions**

1. How would you implement a retry mechanism with exponential backoff and a maximum retry count?
2. How would you design a distributed rate limiter using Redis?
3. How would you prevent race conditions when multiple users update the same record?
4. How would you implement role-based access control across multiple React micro-frontends?
5. How would you guarantee idempotent processing when Kafka delivers an event more than once?

These are especially useful because senior interviews often focus less on writing one function and more on explaining failure scenarios, scalability, trade-offs, and production reliability.

# **5 Advanced Senior Developer Interview Questions – System Design & Distributed Systems**

These questions focus on production reliability, concurrency, security, and distributed architecture.

## **1. How would you implement a retry mechanism with exponential backoff and a maximum retry count?**

### **Real-world scenario**

Imagine a React application calls a backend API.

Sometimes the request fails because of:

- Temporary network interruption.
- HTTP 503 Service Unavailable.
- HTTP 429 Too Many Requests.
- Temporary server overload.

Instead of immediately failing, the application retries the request with increasing delays.

### **What is exponential backoff?**

The delay increases after every failed attempt.

Formula:

\\[ Delay = \min(MaxDelay,\ BaseDelay \times 2^{attempt}) \\]

Add random jitter to prevent many clients from retrying simultaneously.

**Example retry schedule**

**Initial request**

Immediately

**Retry 1**

1 second

**Retry 2**

2 seconds

**Retry 3**

4 seconds

**Retry 4**

8 seconds

**Retry 5**

16 seconds

Illustrative schedule before jitter and maximum-delay limits.

### **Implementation**

```javascript
function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'));
            return;
        }

        const timer = setTimeout(() => {
            cleanup();
            resolve();
        }, ms);

        function onAbort() {
            clearTimeout(timer);
            cleanup();
            reject(new DOMException('Aborted', 'AbortError'));
        }

        function cleanup() {
            signal?.removeEventListener('abort', onAbort);
        }

        signal?.addEventListener('abort', onAbort, {
            once: true
        });
    });
}
```

Retry implementation:

```javascript
async function retry(fn, options = {}) {
    const {
        maxRetries = 5,
        baseDelay = 1000,
        maxDelay = 30000,
        signal,
        shouldRetry = () => true
    } = options;

    let lastError;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (signal?.aborted) {
            throw new DOMException('Aborted', 'AbortError');
        }

        try {
            return await fn({ attempt, signal });
        } catch (error) {
            lastError = error;

            if (
                attempt === maxRetries ||
                !shouldRetry(error)
            ) {
                throw error;
            }

            const exponentialDelay = Math.min(
                maxDelay,
                baseDelay * (2 ** attempt)
            );

            const jitter = Math.random() * 1000;

            await sleep(
                exponentialDelay + jitter,
                signal
            );
        }
    }

    throw lastError;
}
```

### **Usage with fetch**

```javascript
async function fetchUsers({ signal }) {
    const response = await fetch('/api/users', {
        signal
    });

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`);
        error.status = response.status;
        throw error;
    }

    return response.json();
}

retry(fetchUsers, {
    maxRetries: 4,
    baseDelay: 1000,
    maxDelay: 10000,

    shouldRetry: error => {
        return (
            error.name === 'TypeError' ||
            error.status === 429 ||
            error.status >= 500
        );
    }
})
.then(console.log)
.catch(console.error);
```

### **Important: Which errors should be retried?**

| Error                | Retry?                                     |
| -------------------- | ------------------------------------------ |
| Network interruption | Usually yes                                |
| HTTP 429             | Yes, respect `Retry-After`                 |
| HTTP 500             | Often yes                                  |
| HTTP 502             | Usually yes                                |
| HTTP 503             | Usually yes                                |
| HTTP 400             | Usually no                                 |
| HTTP 401             | Refresh authentication first, if supported |
| HTTP 403             | Usually no                                 |
| HTTP 404             | Usually no                                 |

**Important production considerations:**

1. Respect the server's `Retry-After` header.
2. Retry only operations that are safe to repeat.
3. Use idempotency keys for retryable operations such as payment creation.
4. Set an overall timeout, not just a retry count.
5. Use jitter to avoid synchronized retries.
6. Avoid retry storms by using circuit breakers.

### **Alternative: Circuit breaker**

A circuit breaker temporarily stops requests when a service repeatedly fails.

**Closed**

Requests allowed

**Open**

Requests rejected

**Half-open**

Test request allowed

Closed → failures exceed threshold → Open → wait → Half-open → success returns to Closed.

**Interview takeaway:** Exponential backoff controls retry frequency; a circuit breaker prevents repeatedly calling an unhealthy service.

## **2. How would you design a distributed rate limiter using Redis?**

### **Real-world scenario**

Suppose an API supports thousands of users.

Requirements:

- Each user can make at most 100 requests per minute.
- The limit must apply across multiple backend instances.
- All instances must share the same request counter.
- Requests exceeding the limit should receive HTTP 429.

### **Why Redis?**

Consider three API servers:

```plaintext
             Load Balancer
                   |
          -------------------
          |        |        |
        API 1    API 2    API 3
          |        |        |
          -------------------
                   |
                 Redis
```

If each API server stores its own counter in memory, a user can exceed the limit by distributing requests across servers.

Redis provides shared state.

### **Approach 1: Fixed window counter**

The simplest approach uses:

- `INCR` to increment the counter.
- `EXPIRE` to set the expiration.
- Redis key based on user ID and time window.

Example key:

```plaintext
rate-limit:user-101:minute-12345
```

Redis Lua script:

```lua
local count = redis.call('INCR', KEYS[1])

if count == 1 then
    redis.call('EXPIRE', KEYS[1], ARGV[1])
end

if count > tonumber(ARGV[2]) then
    return {0, count}
end

return {1, count}
```

Arguments:

```plaintext
KEYS[1] = rate-limit:user-101:minute-12345
ARGV[1] = 60
ARGV[2] = 100
```

The script runs atomically, preventing concurrent requests from interleaving the increment and expiration logic.

### **Node.js implementation**

```javascript
async function checkRateLimit(redis, userId) {
    const windowSeconds = 60;
    const limit = 100;

    const window = Math.floor(Date.now() / 1000 / windowSeconds);

    const key = `rate-limit:${userId}:${window}`;

    const script = `
        local count = redis.call('INCR', KEYS[1])

        if count == 1 then
            redis.call('EXPIRE', KEYS[1], ARGV[1])
        end

        if count > tonumber(ARGV[2]) then
            return {0, count}
        end

        return {1, count}
    `;

    const result = await redis.eval(
        script,
        1,
        key,
        windowSeconds,
        limit
    );

    return {
        allowed: result[0] === 1,
        currentCount: result[1]
    };
}
```

Middleware:

```javascript
async function rateLimitMiddleware(req, res, next) {
    const userId = req.user.id;

    try {
        const result = await checkRateLimit(
            redis,
            userId
        );

        if (!result.allowed) {
            return res.status(429).json({
                message: 'Too many requests',
                retryAfter: 60
            });
        }

        next();
    } catch (error) {
        next(error);
    }
}
```

The middleware's behavior during Redis failure must be an explicit policy decision: fail closed for sensitive operations, or use a controlled fallback for less critical endpoints.

### **Problem with fixed window**

Suppose:

```plaintext
12:00:59 → 100 requests
12:01:00 → 100 requests
```

The user can make 200 requests in a very short period across the window boundary.

This is the fixed-window boundary problem.

### **Approach 2: Sliding window**

A sliding window considers requests during the previous 60 seconds rather than resetting at a fixed clock boundary.

One Redis implementation uses a sorted set:

- Score: request timestamp.
- Member: unique request ID.
- Remove entries older than 60 seconds.
- Count remaining entries.
- Allow only if below the limit.

Lua script:

```lua
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local requestId = ARGV[4]

redis.call(
    'ZREMRANGEBYSCORE',
    KEYS[1],
    '-inf',
    now - window
)

local count = redis.call('ZCARD', KEYS[1])

if count >= limit then
    return {0, count}
end

redis.call('ZADD', KEYS[1], now, requestId)
redis.call('EXPIRE', KEYS[1], window)

return {1, count + 1}
```

Because the entire script executes atomically, concurrent requests cannot all pass based on the same old count.

### **Approach 3: Token bucket**

The token bucket algorithm is useful when controlled bursts are allowed.

Example:

- Bucket capacity: 100 tokens.
- Refill: 10 tokens per second.
- Each request consumes one token.
- If no tokens remain, reject the request.

**Token bucket illustration**

**Available tokens**

# **70 / 100**

Illustrative bucket state: 70 available tokens.

### **Comparison**

| Algorithm      | Advantage                | Disadvantage                      |
| -------------- | ------------------------ | --------------------------------- |
| Fixed window   | Simple, efficient        | Boundary bursts                   |
| Sliding window | More accurate            | More Redis operations and storage |
| Token bucket   | Allows controlled bursts | More complex state management     |
| Leaky bucket   | Smooth request flow      | Can introduce queueing latency    |

### **Senior-level considerations**

- Use user ID, API key, tenant ID, or IP address as appropriate.
- Use different limits for different API endpoints.
- Consider Redis Cluster key placement.
- Use atomic Lua scripts.
- Define behavior when Redis is unavailable.
- Return `Retry-After`, `X-RateLimit-Limit`, and `X-RateLimit-Remaining` headers where appropriate.
- Consider separate limits for expensive operations.

**Interview takeaway:** A distributed rate limiter requires shared state and atomic operations. A local JavaScript counter cannot reliably enforce a limit across multiple backend instances.

## **3. How would you prevent race conditions when multiple users update the same record?**

### **Real-world scenario**

Two users open the same customer record.

Initial database state:

```javascript
{
    id: 101,
    name: 'Alice',
    status: 'ACTIVE',
    version: 5
}
```

Both users see version 5.

- User A changes the status to `INACTIVE`.
- User B changes the status to `PENDING`.
- User A saves first.
- User B saves afterward.

Without concurrency protection, User B might overwrite User A's changes without knowing the record has changed.

This is called a **lost update problem**.

### **Approach 1: Optimistic locking (recommended for many web applications)**

Optimistic locking uses a version number.

The client sends the version it originally read.

Example request:

```http
PATCH /api/customers/101
```

```json
{
    "status": "INACTIVE",
    "version": 5
}
```

The backend updates the record only if the version is still 5.

SQL:

```sql
UPDATE customers
SET
    status = 'INACTIVE',
    version = version + 1
WHERE
    id = 101
    AND version = 5;
```

Check the affected row count:

```javascript
if (result.rowCount === 0) {
    throw new Error('Record was modified by another user');
}
```

If User A updates first:

```javascript
{
    id: 101,
    status: 'INACTIVE',
    version: 6
}
```

User B's request still contains version 5.

Its SQL update affects zero rows.

The backend returns:

```http
409 Conflict
```

Example response:

```json
{
    "message": "This record was modified by another user.",
    "currentVersion": 6
}
```

The frontend can now fetch the latest record and ask the user to review the changes.

### **React handling**

```javascript
async function updateCustomer(customer) {
    const response = await fetch(
        `/api/customers/${customer.id}`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: customer.status,
                version: customer.version
            })
        }
    );

    if (response.status === 409) {
        throw new Error(
            'This record was changed by another user. Please refresh.'
        );
    }

    if (!response.ok) {
        throw new Error('Unable to update customer');
    }

    return response.json();
}
```

### **Approach 2: Pessimistic locking**

Pessimistic locking locks a database row while a transaction is processing it.

Example:

```sql
BEGIN;

SELECT *
FROM customers
WHERE id = 101
FOR UPDATE;

UPDATE customers
SET status = 'INACTIVE'
WHERE id = 101;

COMMIT;
```

Another transaction attempting to acquire the same row lock must wait until the first transaction finishes.

**Use cases:**

- Critical inventory operations.
- Financial ledger updates.
- Operations where conflicting changes are frequent.
- Multi-step transactions requiring exclusive access.

Be careful with long-running transactions because they can cause lock contention and deadlocks.

### **Approach 3: Atomic database operations**

For counters and inventory, prefer atomic updates instead of reading and then writing from application code.

Unsafe approach:

```javascript
const stock = await getStock(productId);

if (stock > 0) {
    await updateStock(productId, stock - 1);
}
```

Two requests can read the same stock value and both update it.

Safer SQL:

```sql
UPDATE products
SET stock = stock - 1
WHERE id = 101
  AND stock > 0;
```

Check the affected row count to determine whether stock was successfully reserved.

### **Approach 4: Idempotency keys**

For operations that must not be performed twice, such as creating an order, assign a unique idempotency key.

Example:

```javascript
{
    idempotencyKey: 'request-abc-123',
    orderId: 5001
}
```

The backend stores the key with the result.

If the same request is submitted again, it returns the previous result instead of executing the operation again.

### **Comparison**

| Technique           | Best use case                           | Main trade-off                     |
| ------------------- | --------------------------------------- | ---------------------------------- |
| Optimistic locking  | Collaborative editing, customer records | Conflicts require reconciliation   |
| Pessimistic locking | Critical multi-step transactions        | Lock contention                    |
| Atomic operations   | Counters, inventory                     | Limited to suitable operations     |
| Idempotency keys    | Duplicate request prevention            | Requires persistent key management |

### **Senior interview discussion**

**What if two users update different fields of the same record?**

For example:

- User A updates `name`.
- User B updates `status`.

You can use field-level merging or patch semantics, but the backend still needs a clear concurrency policy. A version conflict does not automatically mean every change must be discarded.

**What if the application has multiple backend instances?**

The concurrency protection must be enforced by the shared database or another centralized coordination mechanism, not by an in-memory variable in one Node.js server.

**Interview takeaway:** Never assume that because a React application displays the latest data, that data will still be current when the user saves it. Enforce concurrency control at the backend.

## **4. How would you implement role-based access control across multiple React micro-frontends?**

### **Real-world scenario**

Consider an enterprise application with four micro-frontends:

- Dashboard
- Customers
- Payments
- Reports

Different users have different permissions.

| Role    | Dashboard | Customers   | Payments    | Reports   |
| ------- | --------- | ----------- | ----------- | --------- |
| Admin   | View      | Full access | Full access | View      |
| Manager | View      | Edit        | Approve     | View      |
| Analyst | View      | View        | No access   | View      |
| Support | View      | Edit        | No access   | No access |

The challenge is to maintain consistent authorization across independently developed applications.

### **Step 1: Centralize authorization rules**

The identity provider authenticates the user.

The backend or authorization service determines their permissions.

Example user context:

```javascript
const user = {
    id: 'user-101',
    roles: ['MANAGER'],
    permissions: [
        'DASHBOARD_VIEW',
        'CUSTOMER_VIEW',
        'CUSTOMER_EDIT',
        'PAYMENT_VIEW',
        'PAYMENT_APPROVE',
        'REPORT_VIEW'
    ]
};
```

Prefer explicit permissions over scattering role-name checks throughout the frontend.

Why?

Because roles can change, and a user may have multiple roles.

### **Step 2: Create a shared authorization package**

For example:

```plaintext
shared-auth/
    AuthProvider.jsx
    useAuth.js
    PermissionGuard.jsx
    permissions.js
```

Permission constants:

```javascript
export const PERMISSIONS = {
    DASHBOARD_VIEW: 'DASHBOARD_VIEW',

    CUSTOMER_VIEW: 'CUSTOMER_VIEW',
    CUSTOMER_EDIT: 'CUSTOMER_EDIT',

    PAYMENT_VIEW: 'PAYMENT_VIEW',
    PAYMENT_APPROVE: 'PAYMENT_APPROVE',

    REPORT_VIEW: 'REPORT_VIEW'
};
```

### **Step 3: Create an authentication context**

```javascript
import React, {
    createContext,
    useContext
} from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ user, children }) {
    const value = {
        user,

        isAuthenticated: Boolean(user),

        hasPermission(permission) {
            return user?.permissions?.includes(permission) ?? false;
        },

        hasAnyPermission(permissions) {
            return permissions.some(permission =>
                user?.permissions?.includes(permission)
            );
        },

        hasAllPermissions(permissions) {
            return permissions.every(permission =>
                user?.permissions?.includes(permission)
            );
        }
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within AuthProvider'
        );
    }

    return context;
}
```

The shell initializes this provider after obtaining the authenticated user context.

### **Step 4: Create a reusable permission guard**

```javascript
import React from 'react';
import { useAuth } from './AuthProvider';

function PermissionGuard({
    permission,
    children,
    fallback = null
}) {
    const { hasPermission } = useAuth();

    if (!hasPermission(permission)) {
        return fallback;
    }

    return children;
}

export default PermissionGuard;
```

Usage:

```javascript
function PaymentDashboard() {
    return (
        <div>
            <h2>Payments</h2>

            <PermissionGuard
                permission="PAYMENT_APPROVE"
                fallback={<p>You cannot approve payments.</p>}
            >
                <button>Approve Payment</button>
            </PermissionGuard>
        </div>
    );
}
```

### **Step 5: Protect micro-frontend routes**

The shell can enforce top-level navigation permissions.

```javascript
function ProtectedRoute({
    permission,
    children
}) {
    const { hasPermission } = useAuth();

    if (!hasPermission(permission)) {
        return <div>Access denied</div>;
    }

    return children;
}
```

Example:

```javascript
<Routes>
    <Route
        path="/dashboard"
        element={
            <ProtectedRoute permission="DASHBOARD_VIEW">
                <Dashboard />
            </ProtectedRoute>
        }
    />

    <Route
        path="/payments"
        element={
            <ProtectedRoute permission="PAYMENT_VIEW">
                <Payments />
            </ProtectedRoute>
        }
    />
</Routes>
```

The remote application should also guard its own sensitive UI. Do not rely exclusively on the shell because a remote module might be loaded through another entry point.

### **Step 6: Share the authorization contract**

A good approach is to expose a small interface:

```javascript
const authorization = {
    user: {
        id: 'user-101'
    },

    hasPermission(permission) {
        return permissions.includes(permission);
    }
};
```

Each micro-frontend consumes the same contract.

Avoid sharing:

- Long-lived authentication secrets.
- Internal identity-provider credentials.
- Unrestricted access to session management.
- A large, mutable global application state.

### **Step 7: Enforce permissions at the API**

This is the most important security point.

Frontend checks only hide or display UI.

A user can still call the backend directly.

Backend example:

```javascript
function requirePermission(permission) {
    return (req, res, next) => {
        const permissions = req.user?.permissions ?? [];

        if (!permissions.includes(permission)) {
            return res.status(403).json({
                message: 'Forbidden'
            });
        }

        next();
    };
}
```

Usage:

```javascript
app.post(
    '/api/payments/:id/approve',
    authenticate,
    requirePermission('PAYMENT_APPROVE'),
    approvePayment
);
```

The backend must derive the user's trusted identity and permissions from validated authentication context, not from permissions sent by the browser.

### **Step 8: Handle permission changes**

Suppose an administrator removes a user's payment approval permission while the user is logged in.

Possible strategies:

1. Use short-lived authorization claims.
2. Refresh permissions periodically.
3. Publish permission-change events.
4. Invalidate cached authorization data.
5. Revalidate permissions on sensitive backend operations.

For sensitive actions, backend authorization should always use sufficiently current permissions.

### **RBAC vs ABAC**

| RBAC                           | ABAC                                        |
| ------------------------------ | ------------------------------------------- |
| Based on roles and permissions | Based on attributes and policies            |
| Admin, Manager, Analyst        | Department, location, ownership, risk level |
| Easier to implement            | More flexible                               |
| Good for role-based access     | Good for complex business rules             |

Example ABAC rule:

```javascript
function canEditCustomer(user, customer) {
    return (
        user.department === customer.department &&
        user.permissions.includes('CUSTOMER_EDIT')
    );
}
```

**Interview takeaway:** Share authorization contracts across micro-frontends, centralize identity, and enforce every real permission check at the backend. Frontend guards improve user experience but are not a security boundary.

## **5. How would you guarantee idempotent processing when Kafka delivers an event more than once?**

### **Real-world scenario**

Imagine an order-processing service consumes Kafka events.

Kafka delivers:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    orderId: 5001,
    amount: 5000
}
```

The consumer processes the event and saves the order.

However, the consumer crashes before successfully committing its Kafka offset.

When it restarts, Kafka delivers the same event again.

Without protection, the application might create the same order twice.

This is why we need **idempotent processing**.

### **What is idempotency?**

An operation is idempotent if executing it multiple times produces the same final effect as executing it once.

For example:

```javascript
// Not idempotent
balance = balance + 100;

// Idempotent state assignment, assuming same intended value
balance = 1000;
```

For event processing, the goal is to ensure that duplicate delivery does not produce duplicate business effects.

### **Step 1: Give every event a unique ID**

The producer should generate a unique event ID.

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    orderId: 5001,
    amount: 5000,
    createdAt: '2026-12-28T10:00:00Z'
}
```

The ID should remain the same when the event is retried.

Do not generate a new event ID every time the producer retries publication.

### **Step 2: Create an idempotency table**

Example SQL:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The primary key prevents the same event from being recorded twice.

### **Step 3: Process the event in a database transaction**

This is the critical part.

```sql
BEGIN;

INSERT INTO processed_events (event_id)
VALUES ('evt-1001')
ON CONFLICT DO NOTHING;
```

Check whether the insert actually inserted a row.

- If inserted: continue processing.
- If not inserted: this event has already been processed.

Then perform the business operation in the same transaction:

```sql
INSERT INTO orders (
    order_id,
    amount
)
VALUES (
    5001,
    5000
);

COMMIT;
```

The important rule is that the processed-event record and the business changes must commit atomically.

### **Node.js-style implementation**

```javascript
async function processOrderEvent(event, db) {
    await db.query('BEGIN');

    try {
        const result = await db.query(
            `
            INSERT INTO processed_events (event_id)
            VALUES ($1)
            ON CONFLICT DO NOTHING
            RETURNING event_id
            `,
            [event.eventId]
        );

        if (result.rowCount === 0) {
            await db.query('COMMIT');

            return {
                status: 'duplicate',
                eventId: event.eventId
            };
        }

        await db.query(
            `
            INSERT INTO orders (order_id, amount)
            VALUES ($1, $2)
            `,
            [event.orderId, event.amount]
        );

        await db.query('COMMIT');

        return {
            status: 'processed',
            eventId: event.eventId
        };

    } catch (error) {
        await db.query('ROLLBACK');
        throw error;
    }
}
```

This is illustrative PostgreSQL-style code. The actual Kafka consumer must acknowledge or commit its offset only after the database transaction succeeds.

### **Step 4: Understand the Kafka offset problem**

Consider this sequence:

1. **Kafka delivers event 1001**
2. **Consumer processes event**

   Database transaction commits successfully.
3. **Consumer crashes**

   Kafka offset was not committed.
4. **Consumer restarts**

   Kafka delivers event 1001 again.
5. **Idempotency check**

   Database finds event 1001 already processed.
6. **Skip duplicate and commit offset**

This prevents duplicate database effects even when Kafka redelivers the event.

### **Step 5: Understand delivery guarantees**

| Delivery guarantee | Meaning                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| At-most-once       | Event may be lost, but is not processed more than once                                                |
| At-least-once      | Event is retried until acknowledged; duplicates are possible                                          |
| Exactly-once       | Processing effects are coordinated to avoid duplicate effects within a defined transactional boundary |

In many real-world systems, at-least-once delivery combined with idempotent consumers is a practical design.

### **Step 6: What about Kafka's exactly-once semantics?**

Kafka supports transactions and idempotent producers.

For Kafka-to-Kafka processing, transactions can atomically publish output records and commit consumed offsets.

Example conceptual flow:

```plaintext
Consume input event
       ↓
Begin Kafka transaction
       ↓
Process event
       ↓
Publish output event
       ↓
Commit consumed offset in transaction
       ↓
Commit Kafka transaction
```

This is useful for stream-processing pipelines.

However, an important distinction:

**Kafka's exactly-once semantics do not automatically guarantee exactly-once effects in an external SQL database or payment service.**

For external systems, use database transactions, idempotency keys, unique constraints, or an appropriate transactional integration pattern.

### **Step 7: Use the transactional outbox pattern**

Suppose an order service:

1. Saves an order in a database.
2. Publishes an `ORDER_CREATED` event to Kafka.

What if the database commit succeeds but Kafka publication fails?

The order exists, but downstream services never receive the event.

The transactional outbox solves this.

Database tables:

```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    amount DECIMAL(12, 2)
);

CREATE TABLE outbox_events (
    event_id VARCHAR(100) PRIMARY KEY,
    event_type VARCHAR(100),
    payload JSONB,
    published BOOLEAN DEFAULT FALSE
);
```

Inside one database transaction:

```sql
BEGIN;

INSERT INTO orders (id, amount)
VALUES (5001, 5000);

INSERT INTO outbox_events (
    event_id,
    event_type,
    payload
)
VALUES (
    'evt-1001',
    'ORDER_CREATED',
    '{"orderId":5001,"amount":5000}'
);

COMMIT;
```

A separate outbox publisher reads unpublished events and publishes them to Kafka.

After successful publication, it marks them as published.

Even if the publisher crashes after Kafka receives the event but before the database records publication, it may publish the event again.

Therefore, downstream consumers still need idempotency.

### **Step 8: Handle duplicate processing at different layers**

| Layer            | Protection                          |
| ---------------- | ----------------------------------- |
| Kafka producer   | Idempotent producer                 |
| Kafka topic      | Stable event ID                     |
| Consumer         | Processed-event tracking            |
| Database         | Unique constraints and transactions |
| External API     | Idempotency key                     |
| Outbox publisher | Retry and duplicate tolerance       |
| Monitoring       | Duplicate detection and alerts      |

### **Step 9: What if the same business operation arrives with different event IDs?**

This is a more advanced scenario.

For example:

```javascript
{
    eventId: 'evt-1001',
    orderId: 5001,
    action: 'CREATE_ORDER'
}
```

And later:

```javascript
{
    eventId: 'evt-2001',
    orderId: 5001,
    action: 'CREATE_ORDER'
}
```

The event IDs are different, but both represent the same business operation.

An event-ID check alone will not prevent duplication.

Add a business-level unique constraint:

```sql
ALTER TABLE orders
ADD CONSTRAINT unique_order_id UNIQUE (order_id);
```

Use the correct business key for the operation.

### **Senior-level interview takeaway**

A reliable Kafka consumer generally needs:

1. Stable event IDs.
2. At-least-once delivery handling.
3. Database transactions.
4. Unique constraints.
5. Offset commits after successful processing.
6. Idempotent external API calls.
7. Dead-letter handling for permanently failing events.
8. Monitoring for retries, duplicates, and consumer lag.

The most important distinction to explain in an interview is:

**Exactly-once event delivery is not the same as exactly-once business effects.** Design the business operation to remain safe when an event is delivered more than once.

# **Final interview revision**

| No. | Topic                    | Most important concept                                  |
| --- | ------------------------ | ------------------------------------------------------- |
| 1   | Retry mechanism          | Exponential backoff, jitter, circuit breaker            |
| 2   | Distributed rate limiter | Redis atomic operations, token bucket                   |
| 3   | Race conditions          | Optimistic locking, transactions                        |
| 4   | Micro-frontend RBAC      | Shared authorization contracts, backend enforcement     |
| 5   | Kafka idempotency        | Event IDs, unique constraints, transactional processing |

## **Next 5 advanced challenges**

1. Design a distributed job scheduler using Node.js, Redis, and BullMQ.
2. Implement a circuit breaker in JavaScript with closed, open, and half-open states.
3. Design an API gateway with authentication, rate limiting, caching, and request tracing.
4. How would you implement distributed caching with Redis and prevent cache stampedes?
5. Design an order-processing system using Kafka, database transactions, outbox, and saga patterns.

These are strong topics for senior full-stack interviews because they test not just coding ability, but also your understanding of failure handling, concurrency, data consistency, and distributed architecture.

# **5 Advanced Senior Full-Stack Interview Questions – Distributed Systems**

These scenarios cover job scheduling, fault tolerance, API gateway architecture, distributed caching, and reliable order processing.

## **1. Design a distributed job scheduler using Node.js, Redis, and BullMQ**

### **Real-world scenario**

Imagine an e-commerce application that needs to process:

- Order confirmation emails.
- Payment verification.
- Scheduled reports.
- Invoice generation.
- Subscription renewals.
- Failed payment retries.
- Data synchronization.

You have multiple Node.js servers, and jobs must be processed reliably even if one server crashes.

### **Step 1: Understand the architecture**

**Node.js API**

Accepts requests and schedules jobs

**Redis**

Queue state · Delayed jobs · Locks

**Worker 1**

Node.js

**Worker 2**

Node.js

**Worker 3**

Node.js

**External services**

Email · Payment · Reports · Database

### **Step 2: Install BullMQ**

```bash
npm install bullmq ioredis
```

BullMQ uses Redis to coordinate jobs and worker processes.

### **Step 3: Create a queue**

```javascript
// queue.js

import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const connection = new IORedis(
    process.env.REDIS_URL,
    {
        maxRetriesPerRequest: null
    }
);

export const emailQueue = new Queue('email-queue', {
    connection
});
```

### **Step 4: Add jobs**

```javascript
// producer.js

import { emailQueue } from './queue.js';

async function scheduleEmail() {
    const job = await emailQueue.add(
        'welcome-email',
        {
            userId: 101,
            email: 'user@example.com'
        },
        {
            attempts: 5,

            backoff: {
                type: 'exponential',
                delay: 1000
            },

            removeOnComplete: 1000,
            removeOnFail: 5000
        }
    );

    return job.id;
}

scheduleEmail()
    .then(console.log)
    .catch(console.error);
```

BullMQ supports retries, delayed jobs, repeatable jobs, priorities, and job retention policies.

### **Step 5: Create a worker**

```javascript
// worker.js

import { Worker } from 'bullmq';
import { connection } from './queue.js';

const worker = new Worker(
    'email-queue',

    async job => {
        const { userId, email } = job.data;

        console.log('Processing:', job.id);

        await sendWelcomeEmail(email, userId);

        return {
            success: true,
            userId
        };
    },

    {
        connection,
        concurrency: 10
    }
);

worker.on('completed', job => {
    console.log('Completed:', job.id);
});

worker.on('failed', (job, error) => {
    console.error('Failed:', job?.id, error.message);
});

worker.on('error', error => {
    console.error('Worker error:', error);
});
```

`concurrency: 10` means this worker can process up to ten jobs concurrently. Multiple worker processes can increase the total processing capacity.

### **Step 6: Schedule delayed jobs**

Example: Send a reminder after 30 minutes.

```javascript
await emailQueue.add(
    'payment-reminder',
    {
        orderId: 5001
    },
    {
        delay: 30 * 60 * 1000
    }
);
```

### **Step 7: Schedule recurring jobs**

Example: Generate a daily report.

```javascript
await emailQueue.add(
    'daily-report',
    {
        reportType: 'sales'
    },
    {
        repeat: {
            pattern: '0 9 * * *'
        }
    }
);
```

This example schedules the job at 9 AM according to the scheduler's configured timezone. Define timezone behavior explicitly in production.

### **Step 8: Handle duplicate jobs**

Suppose an API request is submitted twice.

You can use a deterministic job ID:

```javascript
await emailQueue.add(
    'welcome-email',
    {
        userId: 101
    },
    {
        jobId: 'welcome-user-101'
    }
);
```

This helps prevent duplicate queued jobs while the existing job remains in the queue.

However, it does not guarantee that an external operation executes exactly once. The worker must still use idempotency controls.

### **Step 9: Production failure handling**

| Failure              | Solution                                                       |
| -------------------- | -------------------------------------------------------------- |
| Worker crashes       | BullMQ detects stalled jobs and can recover them               |
| Redis restart        | Redis persistence and suitable high-availability configuration |
| External API failure | Retry with backoff                                             |
| Duplicate job        | Deterministic job ID and business idempotency                  |
| Long-running job     | Job progress and suitable lock settings                        |
| Poison job           | Failed-job handling and dead-letter workflow                   |
| Too many jobs        | Worker concurrency and horizontal scaling                      |
| Graceful shutdown    | Stop accepting work and close workers cleanly                  |

**Senior-level consideration:** A distributed scheduler generally provides reliable, retryable job execution—not a guarantee that an external side effect happens exactly once. Design every worker to tolerate duplicate execution.

**Interview takeaway:** BullMQ manages scheduling and queue coordination; Redis stores queue state; Node.js workers execute jobs; external operations need independent idempotency.

## **2. Implement a circuit breaker in JavaScript with closed, open, and half-open states**

### **Real-world scenario**

Your React application calls a backend service through Node.js.

The service becomes unavailable.

If every incoming request continues calling it, the system may become overloaded.

A circuit breaker prevents repeated requests to an unhealthy service.

### **Understand the three states**

## **CLOSED**

Requests are allowed. Failures are counted.

Failure threshold reached

## **OPEN**

Requests fail fast without calling the service.

Recovery timeout expires

## **HALF-OPEN**

Allow a limited number of test requests.

Success

Return to CLOSED

Failure

Return to OPEN

### **Implementation**

```javascript
class CircuitBreaker {
    constructor(options = {}) {
        this.failureThreshold = options.failureThreshold ?? 3;
        this.resetTimeout = options.resetTimeout ?? 5000;
        this.halfOpenMaxCalls = options.halfOpenMaxCalls ?? 1;

        this.state = 'CLOSED';
        this.failureCount = 0;
        this.halfOpenCalls = 0;
        this.nextAttempt = 0;
    }

    async execute(fn) {
        if (this.state === 'OPEN') {
            if (Date.now() < this.nextAttempt) {
                throw new Error('Circuit breaker is OPEN');
            }

            this.state = 'HALF_OPEN';
            this.halfOpenCalls = 0;
        }

        if (this.state === 'HALF_OPEN') {
            if (this.halfOpenCalls >= this.halfOpenMaxCalls) {
                throw new Error('Circuit breaker is HALF_OPEN');
            }

            this.halfOpenCalls++;
        }

        try {
            const result = await fn();

            this.onSuccess();

            return result;
        } catch (error) {
            this.onFailure();

            throw error;
        }
    }

    onSuccess() {
        this.failureCount = 0;

        if (this.state === 'HALF_OPEN') {
            this.state = 'CLOSED';
            this.halfOpenCalls = 0;
        }
    }

    onFailure() {
        this.failureCount++;

        if (
            this.state === 'HALF_OPEN' ||
            this.failureCount >= this.failureThreshold
        ) {
            this.state = 'OPEN';
            this.nextAttempt = Date.now() + this.resetTimeout;
            this.halfOpenCalls = 0;
        }
    }
}
```

### **Usage**

```javascript
const breaker = new CircuitBreaker({
    failureThreshold: 3,
    resetTimeout: 5000,
    halfOpenMaxCalls: 1
});

async function getUsers() {
    return breaker.execute(async () => {
        const response = await fetch('/api/users');

        if (!response.ok) {
            throw new Error('User service failed');
        }

        return response.json();
    });
}
```

### **Dry run**

Assume:

```javascript
failureThreshold = 3;
resetTimeout = 5000;
```

| Request | Result                               | Circuit state |
| ------- | ------------------------------------ | ------------- |
| 1       | Failure                              | CLOSED        |
| 2       | Failure                              | CLOSED        |
| 3       | Failure                              | OPEN          |
| 4       | Rejected immediately                 | OPEN          |
| 5       | After timeout, test request succeeds | CLOSED        |

### **Important improvements for production**

The implementation above illustrates the basic state machine. A production circuit breaker should also consider:

1. Concurrent half-open requests and synchronization.
2. Request timeouts.
3. Which errors count as failures.
4. Rolling time windows instead of an unlimited historical failure counter.
5. Slow-call thresholds.
6. Metrics and logging.
7. Fallback responses where appropriate.
8. A way to manually reset or inspect the breaker.

A particularly important detail: a circuit breaker is usually maintained per downstream service or dependency. A single global breaker for unrelated services can cause unnecessary outages.

**Interview takeaway:** Retry tries to recover from temporary failure; a circuit breaker prevents repeated calls when a dependency is unhealthy. They complement each other.

## **3. Design an API gateway with authentication, rate limiting, caching, and request tracing**

### **Real-world scenario**

Imagine an e-commerce application with several backend services:

- User service
- Product service
- Order service
- Payment service
- Inventory service

Instead of allowing React to communicate independently with every backend service, route requests through an API gateway.

### **Step 1: Architecture**

**React frontend**

**API Gateway**

Authentication · Rate limiting · Caching · Tracing

**User service**

**Product service**

**Order service**

**Payment service**

Shared infrastructure

Redis · Observability

### **Step 2: Responsibilities of the gateway**

| Feature         | Responsibility                        |
| --------------- | ------------------------------------- |
| Authentication  | Validate user identity                |
| Authorization   | Enforce gateway-level access policies |
| Rate limiting   | Prevent excessive requests            |
| Caching         | Cache eligible responses              |
| Routing         | Forward requests to services          |
| Request tracing | Track requests across services        |
| Logging         | Record request metadata               |
| Load balancing  | Distribute traffic                    |

### **Step 3: Implement a simple Node.js gateway**

Install:

```bash
npm install express http-proxy-middleware ioredis
```

Example:

```javascript
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use(express.json());

// Authentication
app.use(async (req, res, next) => {
    try {
        const user = await authenticateRequest(req);

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
});

// Product service routing
app.use(
    '/api/products',
    createProxyMiddleware({
        target: 'http://product-service:3001',
        changeOrigin: true
    })
);

// Order service routing
app.use(
    '/api/orders',
    createProxyMiddleware({
        target: 'http://order-service:3002',
        changeOrigin: true
    })
);

app.listen(3000);
```

This is a simplified starting point. Production middleware ordering, header forwarding, body parsing, timeouts, and proxy error handling need deliberate configuration.

### **Step 4: Add authentication**

The gateway validates the session or access token.

Example conceptual middleware:

```javascript
async function authenticate(req, res, next) {
    const token = extractBearerToken(req);

    if (!token) {
        return res.status(401).json({
            message: 'Missing authentication'
        });
    }

    try {
        req.user = await verifyAccessToken(token);
        next();
    } catch {
        return res.status(401).json({
            message: 'Invalid authentication'
        });
    }
}
```

Security considerations:

- Verify token signature, issuer, audience, and expiration.
- Do not trust user IDs supplied in request headers.
- Use TLS between services.
- Ensure downstream services enforce authorization too, especially when they can be accessed through other paths.
- Avoid logging tokens or sensitive request data.

### **Step 5: Add Redis rate limiting**

Use a shared Redis counter so limits apply across gateway instances.

For example:

```plaintext
User 101 → 100 requests/minute
User 102 → 100 requests/minute
```

The gateway calls the atomic Redis rate-limiting operation discussed in question 2.

If the limit is exceeded:

```javascript
return res.status(429).json({
    message: 'Rate limit exceeded'
});
```

You can apply different limits to different endpoints.

For example, a payment creation endpoint might have a stricter limit than a product listing endpoint.

### **Step 6: Add response caching**

Product catalog responses are often cacheable.

Example:

```javascript
async function productCache(req, res, next) {
    const key = `products:${req.originalUrl}`;

    try {
        const cached = await redis.get(key);

        if (cached) {
            res.set('X-Cache', 'HIT');
            return res.json(JSON.parse(cached));
        }

        const originalJson = res.json.bind(res);

        res.json = async body => {
            await redis.set(
                key,
                JSON.stringify(body),
                'EX',
                60
            );

            res.set('X-Cache', 'MISS');

            return originalJson(body);
        };

        next();
    } catch (error) {
        // Cache failure should not necessarily break
        // an otherwise healthy read request.
        next();
    }
}
```

This is illustrative middleware; asynchronous response interception should be implemented carefully in production. In particular, cache writes should not accidentally delay or corrupt response handling.

**What should not be cached blindly?**

- Payment responses.
- Private customer records.
- User-specific account information.
- Responses containing sensitive data.
- Requests whose authorization context is not represented in the cache key.

Cache keys must include the relevant tenant, user, locale, query parameters, or authorization scope when these affect the response.

### **Step 7: Add distributed tracing**

A request may travel through:

```plaintext
React
  ↓
API Gateway
  ↓
Order Service
  ↓
Inventory Service
  ↓
Payment Service
```

Without tracing, debugging a slow request is difficult.

Use a correlation ID or distributed tracing standard such as OpenTelemetry.

Simplified correlation ID middleware:

```javascript
import { randomUUID } from 'node:crypto';

function requestTracing(req, res, next) {
    const traceId = randomUUID();

    req.traceId = traceId;

    res.setHeader('X-Request-ID', traceId);

    console.log({
        traceId,
        method: req.method,
        path: req.path,
        timestamp: new Date().toISOString()
    });

    next();
}
```

Propagate trace context to downstream services.

For production distributed tracing, use W3C Trace Context headers and OpenTelemetry instrumentation rather than generating unrelated IDs independently at every service.

### **Step 8: Handle gateway failures**

| Problem                    | Solution                   |
| -------------------------- | -------------------------- |
| Backend unavailable        | Circuit breaker            |
| Too many requests          | Redis rate limiter         |
| Slow backend               | Request timeout            |
| Repeated GET requests      | Caching                    |
| Gateway crash              | Multiple gateway instances |
| Unauthorized request       | Authentication middleware  |
| Slow request investigation | Distributed tracing        |
| Cache outage               | Controlled cache bypass    |
| Large request payload      | Request size limits        |

### **Senior-level interview question: Should all business logic live in the gateway?**

No.

The gateway should handle cross-cutting concerns such as routing, authentication, rate limiting, and observability.

Business logic should remain in the relevant domain services.

**Interview takeaway:** An API gateway centralizes access to backend services, but it should not become a monolithic business-logic layer or a single point of failure.

## **4. How would you implement distributed caching with Redis and prevent cache stampedes?**

### **Real-world scenario**

Imagine a product API receives 10,000 requests for the same popular product.

The database query is expensive.

Without caching:

```plaintext
10,000 requests
       ↓
10,000 database queries
       ↓
Database overload
```

With Redis caching:

```plaintext
10,000 requests
       ↓
     Redis
       ↓
Most requests return cached data
       ↓
Only cache misses reach database
```

### **Step 1: Understand cache-aside architecture**

Cache-aside is one of the most common caching strategies.

```plaintext
Request
   ↓
Check Redis
   ↓
Cache hit?
  /     \
Yes      No
 |        |
Return   Query DB
          |
       Store in Redis
          |
        Return
```

### **Step 2: Implement basic cache-aside**

```javascript
async function getProduct(productId) {
    const key = `product:${productId}`;

    // 1. Check Redis
    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    // 2. Query database
    const product = await db.product.findUnique({
        where: {
            id: productId
        }
    });

    if (!product) {
        return null;
    }

    // 3. Store result in Redis
    await redis.set(
        key,
        JSON.stringify(product),
        'EX',
        300
    );

    return product;
}
```

This caches a product for five minutes.

### **Step 3: Understand cache stampede**

Suppose a popular product's cache expires.

At that moment, 10,000 requests arrive.

All requests observe a cache miss and query the database simultaneously.

This is called a cache stampede.

Without protection

**Cache expires**

Request 1

**DB query**

Request 2

**DB query**

Request 3

**DB query**

Many simultaneous misses can overload the database.

### **Step 4: Solution 1 – Distributed lock using Redis**

Allow only one request to rebuild the cache.

Other requests wait briefly or use a stale value.

Acquire a lock:

```javascript
const lockKey = `lock:product:${productId}`;

const lockValue = crypto.randomUUID();

const acquired = await redis.set(
    lockKey,
    lockValue,
    'NX',
    'PX',
    10000
);
```

- `NX`: Set only if the key does not exist.
- `PX`: Lock expiry in milliseconds.

If acquired:

1. Query the database.
2. Update the cache.
3. Release the lock.

Release the lock safely using a Lua script:

```lua
if redis.call('GET', KEYS[1]) == ARGV[1] then
    return redis.call('DEL', KEYS[1])
end

return 0
```

The comparison prevents one process from deleting a lock that another process acquired after the original lock expired.

### **Step 5: Complete cache rebuild example**

```javascript
async function getProductWithLock(productId) {
    const key = `product:${productId}`;
    const lockKey = `lock:${key}`;
    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    const lockValue = crypto.randomUUID();

    const acquired = await redis.set(
        lockKey,
        lockValue,
        'NX',
        'PX',
        10000
    );

    if (acquired) {
        try {
            // Check again after acquiring the lock.
            const secondCheck = await redis.get(key);

            if (secondCheck) {
                return JSON.parse(secondCheck);
            }

            const product = await db.product.findUnique({
                where: { id: productId }
            });

            if (product) {
                await redis.set(
                    key,
                    JSON.stringify(product),
                    'EX',
                    300
                );
            }

            return product;
        } finally {
            await redis.eval(
                `
                if redis.call('GET', KEYS[1]) == ARGV[1] then
                    return redis.call('DEL', KEYS[1])
                end
                return 0
                `,
                1,
                lockKey,
                lockValue
            );
        }
    }

    // Another process is rebuilding the cache.
    // Wait briefly for its result.
    for (let i = 0; i < 10; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));

        const value = await redis.get(key);

        if (value) {
            return JSON.parse(value);
        }
    }

    throw new Error('Cache rebuild is taking too long');
}
```

This example needs production safeguards:

- The lock lifetime must cover the expected rebuild duration.
- A lock may expire while its owner is still querying the database.
- The waiting requests need a fallback or timeout policy.
- Use a database timeout and bounded retries.
- For long-running rebuilds, consider lock renewal or fencing tokens.

### **Step 6: Solution 2 – Stale-while-revalidate**

This approach serves an older cached value while a background task refreshes it.

Example:

```javascript
{
    data: {
        id: 101,
        name: 'Laptop'
    },
    expiresAt: 1800000000000,
    staleUntil: 1800000060000
}
```

Behavior:

| Cache state      | Action                                     |
| ---------------- | ------------------------------------------ |
| Fresh            | Return cached value                        |
| Stale but usable | Return old value and refresh in background |
| Fully expired    | Rebuild cache                              |

This is useful for product catalogs, dashboards, and other data where a short period of staleness is acceptable.

Do not use stale data for operations that require current financial balances, authorization decisions, or inventory reservations.

### **Step 7: Other stampede-prevention techniques**

| Technique              | Description                                |
| ---------------------- | ------------------------------------------ |
| Distributed locking    | One process rebuilds a key                 |
| TTL jitter             | Randomize expiration times                 |
| Stale-while-revalidate | Serve older data during refresh            |
| Request coalescing     | Combine concurrent misses in one process   |
| Prewarming             | Populate cache before expiry               |
| Negative caching       | Cache selected not-found responses briefly |

TTL jitter example:

```javascript
const baseTTL = 300;
const jitter = Math.floor(Math.random() * 60);

await redis.set(
    key,
    JSON.stringify(product),
    'EX',
    baseTTL + jitter
);
```

This helps avoid many unrelated cache entries expiring at the same time.

### **Step 8: Cache invalidation**

Suppose a product is updated.

You must prevent the cache from continuing to serve an outdated product.

Simple strategy:

```javascript
async function updateProduct(productId, updates) {
    const product = await db.product.update({
        where: { id: productId },
        data: updates
    });

    await redis.del(`product:${productId}`);

    return product;
}
```

For critical systems, consider transactional outbox events or versioned cache keys so that a database update and cache invalidation cannot silently become inconsistent.

### **Cache strategy comparison**

| Strategy      | Main characteristic                          |
| ------------- | -------------------------------------------- |
| Cache-aside   | Application controls cache reads and writes  |
| Write-through | Update cache as part of the write path       |
| Write-behind  | Write to cache first, persist asynchronously |
| Read-through  | Cache layer loads missing data               |
| Refresh-ahead | Refresh before expiry                        |

**Interview takeaway:** Redis improves read performance, but production caching requires a deliberate strategy for stampedes, invalidation, stale data, lock expiry, and Redis failure.

## **5. Design an order-processing system using Kafka, database transactions, outbox, and saga patterns**

### **Real-world scenario**

Imagine an e-commerce application where a customer places an order.

The system must:

1. Create the order.
2. Reserve inventory.
3. Process payment.
4. Confirm the order.
5. Send a confirmation notification.

The challenge is that each operation belongs to a different service and potentially a different database.

You cannot depend on one traditional database transaction to cover all services.

### **Step 1: Understand the architecture**

**React application**

Customer places an order

**Order service**

Order database + transactional outbox

**Kafka**

Order events

**Inventory service**

Reserve stock

**Payment service**

Authorize payment

**Notification service**

Send confirmation

**Order coordinator**

Manage workflow

### **Step 2: Define the order lifecycle**

Example order states:

```javascript
const ORDER_STATUS = {
    PENDING: 'PENDING',
    INVENTORY_RESERVED: 'INVENTORY_RESERVED',
    PAYMENT_PROCESSING: 'PAYMENT_PROCESSING',
    CONFIRMED: 'CONFIRMED',
    FAILED: 'FAILED',
    CANCELLED: 'CANCELLED'
};
```

Possible flow:

```plaintext
PENDING
   |
   v
INVENTORY_RESERVED
   |
   v
PAYMENT_PROCESSING
   |
   +------ Payment success ------> CONFIRMED
   |
   +------ Payment failure ------> CANCELLED
                                     |
                                     v
                              Release inventory
```

### **Step 3: Create the order and outbox event in one transaction**

A common problem is the dual-write problem.

Consider:

```javascript
await db.orders.create(order);

await kafka.send({
    topic: 'order-events',
    messages: [...]
});
```

What if the database succeeds but Kafka fails?

The order exists, but downstream services never receive the event.

What if Kafka succeeds but the database transaction fails?

Downstream services receive an event for an order that does not exist.

The transactional outbox pattern solves this.

Example database tables:

```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    status VARCHAR(50) NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL
);

CREATE TABLE outbox_events (
    event_id VARCHAR(100) PRIMARY KEY,
    aggregate_id BIGINT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create both records in one transaction:

```sql
BEGIN;

INSERT INTO orders (
    id,
    user_id,
    status,
    total_amount
)
VALUES (
    5001,
    101,
    'PENDING',
    5000
);

INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload
)
VALUES (
    'evt-1001',
    5001,
    'ORDER_CREATED',
    '{"orderId":5001,"totalAmount":5000}'
);

COMMIT;
```

Now the order and its event are stored atomically.

### **Step 4: Publish outbox events to Kafka**

A separate publisher reads unpublished outbox records.

Simplified example:

```javascript
async function publishOutboxEvents() {
    const events = await db.query(`
        SELECT *
        FROM outbox_events
        WHERE published = false
        ORDER BY created_at
        LIMIT 100
    `);

    for (const event of events.rows) {
        await kafkaProducer.send({
            topic: 'order-events',

            messages: [{
                key: String(event.aggregate_id),
                value: JSON.stringify({
                    eventId: event.event_id,
                    eventType: event.event_type,
                    payload: event.payload
                })
            }]
        });

        await db.query(
            `
            UPDATE outbox_events
            SET published = true
            WHERE event_id = $1
            `,
            [event.event_id]
        );
    }
}
```

This is a conceptual implementation. Multiple publishers require safe claiming of rows, for example with `FOR UPDATE SKIP LOCKED`, and a lease or claim mechanism.

There is still a possible duplicate publication if Kafka accepts the event and the publisher crashes before marking it published.

Therefore, downstream consumers must be idempotent.

For higher throughput, the outbox can also be published using change-data capture (CDC), for example through Debezium.

### **Step 5: Inventory service consumes the event**

The inventory service receives:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    payload: {
        orderId: 5001,
        productId: 101,
        quantity: 2
    }
}
```

It reserves inventory.

A safe SQL operation:

```sql
UPDATE inventory
SET available_quantity = available_quantity - 2
WHERE product_id = 101
  AND available_quantity >= 2;
```

If one row is updated, stock was reserved.

If zero rows are updated, there is insufficient stock.

The inventory service should update its own database and write an `INVENTORY_RESERVED` or `INVENTORY_FAILED` outbox event in the same transaction.

### **Step 6: Payment service processes the event**

If inventory reservation succeeds, the order workflow requests payment authorization.

Example:

```javascript
{
    eventId: 'evt-1002',
    eventType: 'INVENTORY_RESERVED',
    payload: {
        orderId: 5001,
        amount: 5000
    }
}
```

The payment service:

1. Validates the event.
2. Checks whether it has already processed the request.
3. Calls the payment provider using a stable idempotency key.
4. Stores the payment result.
5. Publishes `PAYMENT_SUCCESS` or `PAYMENT_FAILED`.

Example:

```javascript
async function processPayment(event) {
    const result = await paymentProvider.authorize({
        amount: event.payload.amount,
        idempotencyKey: `order-${event.payload.orderId}`
    });

    return result;
}
```

The payment provider must support the idempotency mechanism used here. If it does not, the payment service needs another reconciliation strategy to handle uncertain outcomes.

### **Step 7: Understand the Saga pattern**

The Saga pattern coordinates a business transaction across multiple independent services.

Each service performs a local transaction.

If a later operation fails, the workflow executes compensating actions for previously completed steps.

Example:

| Step | Action            | Compensation                             |
| ---- | ----------------- | ---------------------------------------- |
| 1    | Create order      | Cancel order                             |
| 2    | Reserve inventory | Release inventory                        |
| 3    | Authorize payment | Void authorization                       |
| 4    | Confirm order     | Initiate cancellation workflow if needed |

**Successful Saga**

1. Order created
2. Inventory reserved
3. Payment authorized
4. Order confirmed

**Failed Saga**

1. Order created
2. Inventory reserved
3. Payment failed
4. Release inventory
5. Cancel order

Important: A compensation is not necessarily a literal rollback of history.

For example, if a payment has already been captured, the compensation may be a refund rather than deleting the original payment record.

### **Step 8: Choreography vs orchestration**

There are two common Saga implementation approaches.

**A. Choreography**

Each service listens for events and publishes the next event.

```plaintext
Order Service
     |
 ORDER_CREATED
     v
Inventory Service
     |
 INVENTORY_RESERVED
     v
Payment Service
     |
 PAYMENT_SUCCESS
     v
Order Service
     |
 ORDER_CONFIRMED
```

Advantages:

- Services communicate through events.
- No central coordinator.
- Teams can own their own workflows.

Disadvantages:

- Workflow becomes difficult to understand as the number of services increases.
- Debugging event chains is harder.
- Business process state can become scattered.

**B. Orchestration**

A central Saga orchestrator manages the workflow.

```plaintext
          Order Saga
              |
       Reserve inventory
              |
       Authorize payment
              |
        Confirm order
              |
         Notify user
```

If payment fails:

```plaintext
Payment failure
       |
Release inventory
       |
Cancel order
       |
Notify user
```

Advantages:

- Centralized workflow visibility.
- Easier to manage compensating actions.
- Clear state transitions.

Disadvantages:

- Orchestrator introduces another service to maintain.
- Workflow design needs careful versioning and recovery.

For a complex order-processing system, orchestration is often easier to operate and troubleshoot.

### **Step 9: Implement a simplified Saga orchestrator**

```javascript
async function processOrder(order) {
    let inventoryReserved = false;
    let paymentAuthorized = false;

    try {
        await inventoryService.reserve(order);
        inventoryReserved = true;

        await paymentService.authorize(order);
        paymentAuthorized = true;

        await orderService.confirm(order.id);

        return {
            status: 'CONFIRMED'
        };

    } catch (error) {
        if (paymentAuthorized) {
            await paymentService.voidAuthorization(order);
        }

        if (inventoryReserved) {
            await inventoryService.release(order);
        }

        await orderService.cancel(order.id);

        throw error;
    }
}
```

This illustrates the business sequence, but it is not a production distributed Saga by itself.

In production, the orchestrator must persist workflow state after each successful step. It must resume after crashes, make commands idempotent, handle timeouts and uncertain responses, and execute compensations with retries.

### **Step 10: Handle failure scenarios**

| Failure                                                   | Solution                                                   |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Kafka temporarily unavailable                             | Outbox retries publication                                 |
| Duplicate event                                           | Idempotent consumer                                        |
| Inventory unavailable                                     | Retry or reject reservation                                |
| Payment timeout                                           | Query provider using transaction reference before retrying |
| Payment failure                                           | Release inventory and cancel order                         |
| Worker crashes                                            | Resume persisted Saga state                                |
| Compensation fails                                        | Retry and alert operations team                            |
| Events arrive out of order                                | Validate workflow state and event sequence                 |
| Database commit succeeds but event publication fails      | Transactional outbox                                       |
| Consumer processes event but crashes before offset commit | Idempotent processing                                      |

### **Step 11: Use event ordering and partitioning**

For order workflows, events belonging to the same order should generally be keyed by the order ID.

Example:

```javascript
await producer.send({
    topic: 'order-events',

    messages: [{
        key: String(orderId),
        value: JSON.stringify(event)
    }]
});
```

This helps ensure events with the same key are assigned to the same Kafka partition, preserving their partition order.

However, multiple producers and services can still generate logically out-of-order events. Include:

- Event ID.
- Aggregate ID.
- Event type.
- Aggregate version or sequence.
- Timestamp.
- Correlation ID.

Consumers should validate expected state transitions rather than relying only on timestamps.

### **Step 12: Monitor the workflow**

Important production metrics:

| Metric                         | Why it matters                        |
| ------------------------------ | ------------------------------------- |
| Order completion time          | Measures overall workflow performance |
| Kafka consumer lag             | Detects processing delays             |
| Outbox backlog                 | Detects publication problems          |
| Payment failure rate           | Detects payment issues                |
| Inventory reservation failures | Detects stock problems                |
| Compensation failure rate      | Detects incomplete recovery           |
| Duplicate event count          | Detects delivery/retry behavior       |
| Stuck Saga count               | Finds workflows needing intervention  |

**Interview takeaway:** The transactional outbox solves reliable event publication from a database transaction. Idempotent consumers handle duplicate delivery. The Saga pattern coordinates multiple service transactions and compensations when a distributed business operation fails.

# **Final senior interview revision**

| Question                  | Core concept            | What to emphasize                   |
| ------------------------- | ----------------------- | ----------------------------------- |
| Distributed job scheduler | BullMQ + Redis          | Retries, workers, idempotency       |
| Circuit breaker           | State machine           | Failure threshold, recovery         |
| API gateway               | Centralized entry point | Security, caching, tracing          |
| Distributed caching       | Redis                   | Stampede prevention, invalidation   |
| Order processing          | Kafka + Outbox + Saga   | Consistency, compensation, recovery |

## **5 additional advanced interview challenges**

1. How would you design a multi-tenant SaaS application with tenant-level data isolation?
2. How would you implement distributed tracing across Node.js microservices using OpenTelemetry?
3. How would you design a high-availability system with Redis Cluster and Kafka replication?
4. How would you implement event sourcing with snapshots and replay?
5. How would you design a payment reconciliation system that handles duplicate, delayed, and out-of-order events?

These topics build on the same senior-level skills: making distributed systems reliable when individual services, networks, databases, or workers fail.

# **Senior Backend & System Design Interview Answers**

These five scenarios test distributed-system architecture, reliability, data consistency, scalability, and failure recovery. I'll cover the architecture, implementation strategy, important trade-offs, and interview points for each.

## **1. Design a multi-tenant SaaS application with tenant-level data isolation**

### **Real-world scenario**

Imagine building a SaaS project-management platform used by multiple companies.

- Company A has 500 employees.
- Company B has 2,000 employees.
- Company C has 100 employees.

All companies use the same application, but one tenant must never access another tenant's data.

### **1.1 Architecture**

**Client applications**

Tenant A · Tenant B · Tenant C

**API Gateway / Authentication**

Validate identity and resolve tenant context

**Node.js application services**

Tenant-aware authorization and data access

**Tenant A**

Data partition

**Tenant B**

Data partition

**Tenant C**

Data partition

### **1.2 Three database isolation strategies**

| Strategy                          | Description               | Best suited for               |
| --------------------------------- | ------------------------- | ----------------------------- |
| Shared database, shared tables    | Every row has `tenant_id` | Most SaaS applications        |
| Shared database, separate schemas | Each tenant has a schema  | Moderate isolation            |
| Separate database per tenant      | Independent database      | Strong isolation / enterprise |

**Approach 1: Shared tables**

```sql
CREATE TABLE projects (
    id BIGINT PRIMARY KEY,
    tenant_id UUID NOT NULL,
    project_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_projects_tenant
ON projects(tenant_id);
```

Every tenant-owned query must include the tenant identifier:

```sql
SELECT *
FROM projects
WHERE tenant_id = $1
AND id = $2;
```

**Approach 2: Separate schemas**

```plaintext
database
  ├── tenant_a
  │     ├── users
  │     └── projects
  ├── tenant_b
  │     ├── users
  │     └── projects
  └── tenant_c
        ├── users
        └── projects
```

**Approach 3: Separate databases**

```plaintext
Tenant A → Database A
Tenant B → Database B
Tenant C → Database C
```

This provides stronger infrastructure-level isolation, but increases operational cost, migrations, backups, and connection management complexity.

### **1.3 Resolve tenant context in Node.js**

Tenant identity should come from a trusted, validated authentication context, not from an arbitrary request header.

```javascript
function tenantMiddleware(req, res, next) {
  const user = req.user;

  if (!user?.tenantId) {
    return res.status(403).json({
      message: "Tenant context missing"
    });
  }

  req.tenantId = user.tenantId;

  next();
}
```

Then create a tenant-aware repository:

```javascript
class ProjectRepository {
  constructor(db, tenantId) {
    this.db = db;
    this.tenantId = tenantId;
  }

  async findAll() {
    return this.db.query(
      `SELECT * FROM projects
       WHERE tenant_id = $1`,
      [this.tenantId]
    );
  }

  async findById(id) {
    return this.db.query(
      `SELECT * FROM projects
       WHERE tenant_id = $1 AND id = $2`,
      [this.tenantId, id]
    );
  }
}
```

### **1.4 Add PostgreSQL Row-Level Security**

For defense in depth, PostgreSQL supports Row-Level Security (RLS).

```sql
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation
ON projects
USING (
  tenant_id =
  current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id =
  current_setting('app.tenant_id')::uuid
);
```

Set the tenant context within each transaction:

```sql
BEGIN;

SELECT set_config(
  'app.tenant_id',
  'tenant-uuid',
  true
);

SELECT * FROM projects;

COMMIT;
```

The third argument to `set_config` makes the setting transaction-local. Use transaction-scoped connections and ensure tenant context cannot leak through a connection pool.

### **1.5 Additional isolation considerations**

- Redis keys: `tenant:{tenantId}:projects`.
- Kafka events: include `tenantId` and validate it at consumers.
- Object storage: tenant-specific prefixes and access policies.
- Background jobs: carry tenant context explicitly.
- Audit logs: record tenant, user, action, and resource.
- Database constraints: use tenant-aware unique keys and foreign keys.
- Admin access: require explicit privileged authorization and audit it.

**Interview takeaway:** Tenant isolation must be enforced at every layer, especially the database. Filtering data only in React or relying on a frontend-supplied `tenantId` is not security.

## **2. Implement distributed tracing across Node.js microservices using OpenTelemetry**

### **Real-world scenario**

An order API calls:

1. User service
2. Inventory service
3. Payment service
4. Notification service

The order request takes 5 seconds, but you don't know which service is slow.

Distributed tracing lets you follow one request across all services.

### **2.1 Architecture**

**API Gateway**

Trace ID: abc-123

**Order Service**

Span 1

**User Service**

Span 2

**Inventory Service**

Span 3

**Payment Service**

Span 4

**OpenTelemetry Collector**

Collect, process, export telemetry

**Trace backend**

Jaeger / Grafana Tempo / compatible backend

### **2.2 Important concepts**

| Concept             | Meaning                                    |
| ------------------- | ------------------------------------------ |
| Trace               | Complete end-to-end request                |
| Span                | Individual operation within a trace        |
| Trace ID            | Unique identifier for the trace            |
| Span ID             | Unique identifier for an operation         |
| Parent Span         | Relationship between operations            |
| Context propagation | Passing trace information between services |
| Baggage             | Additional contextual key-value data       |

Example:

```plaintext
Trace ID: abc-123

Order Service       0ms ───────────── 500ms
  User Service      20ms ── 80ms
  Inventory         100ms ───── 250ms
  Payment           260ms ─────── 450ms
```

### **2.3 Install packages**

```bash
npm install \
  @opentelemetry/api \
  @opentelemetry/sdk-node \
  @opentelemetry/auto-instrumentations-node \
  @opentelemetry/exporter-trace-otlp-http
```

### **2.4 Configure OpenTelemetry**

Create `tracing.js`:

```javascript
const { NodeSDK } =
  require("@opentelemetry/sdk-node");

const {
  getNodeAutoInstrumentations
} = require(
  "@opentelemetry/auto-instrumentations-node"
);

const {
  OTLPTraceExporter
} = require(
  "@opentelemetry/exporter-trace-otlp-http"
);

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: "http://localhost:4318/v1/traces"
  }),

  instrumentations: [
    getNodeAutoInstrumentations()
  ]
});

sdk.start();

process.on("SIGTERM", async () => {
  await sdk.shutdown();
  process.exit(0);
});
```

Load tracing before importing application modules:

```javascript
// First import
require("./tracing");

// Then load application
require("./server");
```

This allows supported libraries to be instrumented before they are initialized.

### **2.5 Create custom spans**

```javascript
const {
  trace,
  SpanStatusCode
} = require("@opentelemetry/api");

const tracer = trace.getTracer("order-service");

async function createOrder(order) {
  return tracer.startActiveSpan(
    "create-order",
    async (span) => {
      try {
        span.setAttribute(
          "order.type",
          order.type
        );

        const result = await saveOrder(order);

        span.setStatus({
          code: SpanStatusCode.OK
        });

        return result;
      } catch (error) {
        span.recordException(error);

        span.setStatus({
          code: SpanStatusCode.ERROR
        });

        throw error;
      } finally {
        span.end();
      }
    }
  );
}
```

### **2.6 Propagate context between services**

For HTTP requests, OpenTelemetry instrumentation can automatically propagate W3C Trace Context headers:

```plaintext
traceparent: 00-<trace-id>-<parent-span-id>-01
```

For Kafka, inject trace context into message headers when producing and extract it when consuming. For asynchronous workflows, use the appropriate parent or span-link relationship rather than assuming every message is a synchronous child call.

**Important:** Do not manually create a new unrelated trace for every microservice request.

### **2.7 Production considerations**

- Use sampling to control telemetry volume.
- Avoid recording passwords, tokens, payment details, or personal data.
- Add service name, environment, and version attributes.
- Monitor trace export failures and collector availability.
- Use traces together with metrics and structured logs.
- Propagate context through HTTP, Kafka, and background jobs.

**Interview takeaway:** OpenTelemetry provides vendor-neutral instrumentation and context propagation. A trace explains where time is spent; metrics show how often a problem occurs; logs provide detailed event context.

## **3. Design a high-availability system with Redis Cluster and Kafka replication**

### **Real-world scenario**

An e-commerce application must continue operating when:

- A Redis node fails.
- A Kafka broker becomes unavailable.
- A machine or availability zone goes down.
- Network interruptions occur.

### **3.1 High-level architecture**

**Node.js application instances**

Multiple instances across availability zones

**Redis Cluster**

Primary A

Replica A

Primary B

Replica B

Primary C

Replica C

**Kafka Cluster**

Broker 1

Partition leaders

Broker 2

Replicas

Broker 3

Replicas

### **3.2 Redis Cluster high availability**

Redis Cluster provides:

- Data sharding across multiple primary nodes.
- Replication for each primary.
- Automatic failover when a primary becomes unavailable, provided an eligible replica can be promoted.
- Distributed key slots.

Example:

```plaintext
Redis Cluster

Primary 1 → Replica 1
Primary 2 → Replica 2
Primary 3 → Replica 3
```

If Primary 1 fails, an eligible replica can be promoted.

Node.js example using `ioredis`:

```javascript
const Redis = require("ioredis");

const redis = new Redis.Cluster([
  { host: "redis-1", port: 6379 },
  { host: "redis-2", port: 6379 },
  { host: "redis-3", port: 6379 }
], {
  redisOptions: {
    password: process.env.REDIS_PASSWORD
  },

  clusterRetryStrategy(times) {
    return Math.min(times * 100, 2000);
  }
});

redis.on("error", (error) => {
  console.error("Redis error:", error);
});
```

### **3.3 Kafka replication**

Kafka replicates partitions across brokers.

Example:

```plaintext
Topic: orders
Replication Factor: 3

Partition 0:
Broker 1 → Leader
Broker 2 → Follower
Broker 3 → Follower
```

If Broker 1 fails, Kafka can elect an eligible in-sync replica as the new leader.

Important producer configuration:

```javascript
const producer = kafka.producer({
  idempotent: true,
  maxInFlightRequests: 5
});
```

Recommended topic/broker settings for a three-replica deployment:

```properties
replication.factor=3
min.insync.replicas=2
```

Use producer acknowledgments:

```javascript
await producer.send({
  topic: "orders",
  acks: -1,
  messages: [
    {
      key: order.id,
      value: JSON.stringify(order)
    }
  ]
});
```

`acks: -1` requests acknowledgment from all current in-sync replicas, subject to the topic's replication and ISR configuration.

### **3.4 Failure handling**

| Failure                      | Expected behavior                                         |
| ---------------------------- | --------------------------------------------------------- |
| Redis primary failure        | Replica promotion                                         |
| Redis replica failure        | Primary remains available, redundancy reduced             |
| Kafka leader failure         | New leader elected from eligible ISR                      |
| Kafka broker failure         | Replicas serve affected partitions                        |
| Application instance failure | Load balancer routes to healthy instances                 |
| Network partition            | Retry, timeout, and consistency policy determine behavior |

### **3.5 Important production configurations**

**Redis**

- Distribute primaries and replicas across availability zones.
- Configure `maxmemory` and eviction policies deliberately.
- Use timeouts, bounded retries, and connection pooling.
- Monitor replication lag and failover events.
- Understand that asynchronous replication can lose recently acknowledged writes during some failures.
- Avoid treating Redis as the only durable source of critical business data.

**Kafka**

- Replication factor of 3 across failure domains.
- `min.insync.replicas=2`.
- Producer `acks=-1`.
- Idempotent producer.
- Monitor under-replicated partitions and ISR shrinkage.
- Use consumer groups and safe offset management.
- Test broker and zone failures.

**Important distinction:** Redis Cluster and Kafka replication solve different problems. Redis is typically used for low-latency state/cache access; Kafka is a durable replicated event log. Replication does not automatically guarantee zero data loss or zero downtime.

**Interview takeaway:** High availability requires redundancy, health checks, failover, bounded retries, data consistency decisions, and regular failure testing—not simply adding replicas.

## **4. Implement event sourcing with snapshots and replay**

### **Real-world scenario**

Imagine a banking application maintaining customer account balances.

Instead of storing only the current balance, store every business event that changes the account.

For example:

```plaintext
Account Created       +0
Money Deposited      +5000
Money Withdrawn      -1000
Money Deposited      +2000

Current Balance       6000
```

The event history becomes the source of truth, and the current account balance is calculated by replaying events.

### **4.1 Event sourcing architecture**

**Client / Command API**

Deposit · Withdraw · Transfer

**Command Handler**

Validate business rules

**Append-only Event Store**

AccountCreated · MoneyDeposited · MoneyWithdrawn

**Projection**

Current balance

**Snapshot**

Saved account state

### **4.2 Event store database design**

Example PostgreSQL table:

```sql
CREATE TABLE account_events (
    event_id UUID PRIMARY KEY,
    account_id UUID NOT NULL,
    version BIGINT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),

    UNIQUE(account_id, version)
);
```

Example event records:

```json
{
  "eventId": "event-001",
  "accountId": "account-101",
  "version": 1,
  "eventType": "AccountCreated",
  "payload": {
    "initialBalance": 0
  }
}
```

```json
{
  "eventId": "event-002",
  "accountId": "account-101",
  "version": 2,
  "eventType": "MoneyDeposited",
  "payload": {
    "amount": 5000
  }
}
```

```json
{
  "eventId": "event-003",
  "accountId": "account-101",
  "version": 3,
  "eventType": "MoneyWithdrawn",
  "payload": {
    "amount": 1000
  }
}
```

The `version` provides an ordering mechanism and supports optimistic concurrency.

### **4.3 Implement event replay in JavaScript**

First define the state:

```javascript
const initialState = {
  balance: 0
};
```

Create an event reducer:

```javascript
function applyEvent(state, event) {
  switch (event.eventType) {
    case "AccountCreated":
      return {
        ...state,
        balance: event.payload.initialBalance
      };

    case "MoneyDeposited":
      return {
        ...state,
        balance:
          state.balance + event.payload.amount
      };

    case "MoneyWithdrawn":
      return {
        ...state,
        balance:
          state.balance - event.payload.amount
      };

    default:
      return state;
  }
}
```

Replay all events:

```javascript
function replayEvents(events) {
  return events.reduce(
    (state, event) => applyEvent(state, event),
    initialState
  );
}
```

Usage:

```javascript
const events = [
  {
    eventType: "AccountCreated",
    payload: { initialBalance: 0 }
  },
  {
    eventType: "MoneyDeposited",
    payload: { amount: 5000 }
  },
  {
    eventType: "MoneyWithdrawn",
    payload: { amount: 1000 }
  }
];

const account = replayEvents(events);

console.log(account.balance); // 4000
```

In production, load events in account-version order and validate that no versions are missing.

### **4.4 Why do we need snapshots?**

Suppose an account has 1 million events.

Replaying every event whenever the account is requested is expensive.

Instead, save a snapshot after a defined number of events.

Example:

```plaintext
Events 1–1000
      ↓
Snapshot at version 1000
      ↓
Events 1001–1100
      ↓
Replay only 100 events
      ↓
Current state at version 1100
```

Snapshot table:

```sql
CREATE TABLE account_snapshots (
    account_id UUID PRIMARY KEY,
    version BIGINT NOT NULL,
    state JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

Snapshot example:

```json
{
  "accountId": "account-101",
  "version": 1000,
  "state": {
    "balance": 250000
  }
}
```

Load snapshot and replay remaining events:

```javascript
async function loadAccount(accountId) {
  const snapshot = await getLatestSnapshot(accountId);

  const startVersion = snapshot?.version ?? 0;

  let state = snapshot?.state ?? initialState;

  const events = await getEventsAfterVersion(
    accountId,
    startVersion
  );

  for (const event of events) {
    state = applyEvent(state, event);
  }

  return state;
}
```

### **4.5 Snapshot creation**

A snapshot can be created periodically or after a certain number of new events.

```javascript
async function createSnapshot(accountId) {
  const snapshot = await loadAccount(accountId);

  await saveSnapshot({
    accountId,
    version: snapshot.version,
    state: snapshot.state
  });
}
```

This is illustrative: the production implementation should capture the state and version consistently. If new events arrive while the snapshot is being created, the saved version must identify exactly which events are represented.

### **4.6 Replay use cases**

| Use case                  | Benefit                            |
| ------------------------- | ---------------------------------- |
| Rebuild account balance   | Reconstruct state                  |
| Audit history             | Know how state changed             |
| Bug correction            | Rebuild projections                |
| New reporting requirement | Create a new projection            |
| Data migration            | Replay into a new model            |
| Debugging                 | Inspect historical business events |

### **4.7 Important production challenges**

**Event versioning**

Events are permanent, so schemas evolve.

For example, an older event may contain:

```json
{
  "amount": 1000
}
```

A newer version may contain:

```json
{
  "amount": 1000,
  "currency": "INR"
}
```

Use explicit event schema versions and upcasters or compatible event handlers.

**Concurrency**

Two commands may attempt to append events to the same account simultaneously.

Use optimistic concurrency:

```sql
INSERT INTO account_events (
    event_id,
    account_id,
    version,
    event_type,
    payload
)
VALUES ($1, $2, $3, $4, $5);
```

The unique constraint on `(account_id, version)` prevents two events from claiming the same version. On conflict, reload state and revalidate the command.

**Other considerations**

- Never silently edit or delete historical events.
- Store event IDs for deduplication.
- Keep event handlers deterministic.
- Rebuild projections without publishing duplicate external side effects.
- Protect sensitive event data and define retention policies.
- Use an outbox when publishing committed events to Kafka.

**Interview takeaway:** Event sourcing stores business events instead of only the latest state. Snapshots optimize reconstruction, while replay enables auditing, rebuilding projections, and historical analysis.

## **5. Design a payment reconciliation system that handles duplicate, delayed, and out-of-order events**

### **Real-world scenario**

An e-commerce application processes payments through an external payment provider.

Your application records a payment as pending, but the provider sends asynchronous webhook events.

Possible problems:

1. The same webhook is delivered multiple times.
2. A successful payment event arrives late.
3. A refund event arrives before an older payment-success event.
4. Your application crashes after receiving an event but before processing it.
5. The provider's records don't match your internal payment records.

You need a reliable reconciliation system.

### **5.1 Architecture**

**Payment Provider**

Payment events · Refund events · Settlement files

**Webhook API**

Verify signature · Validate · Store event

**Kafka Event Topic**

Durable asynchronous processing

**Reconciliation Service**

Deduplication · Ordering · Validation · State transitions

**Payment Ledger**

Internal financial records

**Reconciliation Reports**

Matched / unmatched / exceptions

### **5.2 Database design**

Use separate tables for provider events, payment state, and financial ledger entries.

**Payment table**

```sql
CREATE TABLE payments (
    payment_id UUID PRIMARY KEY,
    order_id UUID NOT NULL,
    provider_payment_id VARCHAR(255) UNIQUE,
    amount BIGINT NOT NULL,
    currency VARCHAR(3) NOT NULL,
    status VARCHAR(50) NOT NULL,
    version BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT NOW()
);
```

Store amounts in the smallest currency unit, such as paise for INR, rather than floating-point values.

**Provider event inbox**

```sql
CREATE TABLE payment_events (
    event_id VARCHAR(255) PRIMARY KEY,
    provider_payment_id VARCHAR(255) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    provider_sequence BIGINT,
    provider_created_at TIMESTAMP,
    payload JSONB NOT NULL,
    processing_status VARCHAR(30) DEFAULT 'RECEIVED',
    received_at TIMESTAMP DEFAULT NOW()
);
```

**Financial ledger**

```sql
CREATE TABLE payment_ledger (
    ledger_id UUID PRIMARY KEY,
    payment_id UUID NOT NULL,
    entry_type VARCHAR(50) NOT NULL,
    amount BIGINT NOT NULL,
    currency VARCHAR(3) NOT NULL,
    reference_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

The ledger should be append-only. Corrections should generally be represented by additional compensating entries, not by rewriting historical entries.

### **5.3 Handle duplicate events**

Suppose the provider sends this event three times:

```json
{
  "eventId": "evt-101",
  "paymentId": "pay-101",
  "eventType": "PAYMENT_SUCCESS",
  "amount": 50000
}
```

The provider's event ID is the deduplication key.

```sql
INSERT INTO payment_events (
    event_id,
    provider_payment_id,
    event_type,
    payload
)
VALUES ($1, $2, $3, $4)
ON CONFLICT (event_id) DO NOTHING;
```

For financial processing, also enforce a unique business reference on the ledger entry.

Why both?

- Event ID prevents processing the same provider event twice.
- Ledger reference prevents duplicate financial effects if different events refer to the same business operation.

The event insert, payment update, and ledger insert should be coordinated in a database transaction.

### **5.4 Handle delayed and out-of-order events**

Consider these events:

```plaintext
10:00 → PAYMENT_CREATED
10:05 → PAYMENT_SUCCESS
10:10 → REFUND_COMPLETED
```

But they arrive in this order:

```plaintext
1. REFUND_COMPLETED
2. PAYMENT_CREATED
3. PAYMENT_SUCCESS
```

Do not blindly update payment status based on whichever event arrives last.

Use a state machine and explicit transition rules.

**CREATED**

**SUCCESS**

**REFUNDED**

**FAILED**

Terminal outcome, subject to provider-specific rules

A refund event received before a payment-success event should not necessarily be discarded. It may be stored as pending until the underlying payment is verified.

Use these rules:

- Store every valid provider event.
- Preserve provider timestamps and sequence/version information.
- Apply events according to provider-defined ordering guarantees.
- Keep events that cannot yet be applied in a pending state.
- Query the provider's authoritative payment status when event ordering is ambiguous.
- Do not infer that an event with a later timestamp is always the correct state without considering provider semantics.

### **5.5 Implement a safe state transition**

Example:

```javascript
const transitions = {
  CREATED: ["SUCCESS", "FAILED"],
  SUCCESS: ["REFUNDED", "PARTIALLY_REFUNDED"],
  FAILED: [],
  REFUNDED: [],
  PARTIALLY_REFUNDED: ["REFUNDED"]
};

function canTransition(current, next) {
  return transitions[current]?.includes(next) ?? false;
}
```

Apply a transition:

```javascript
async function updatePaymentStatus(
  payment,
  nextStatus
) {
  if (!canTransition(payment.status, nextStatus)) {
    throw new Error(
      `Invalid transition: ${payment.status} -> ${nextStatus}`
    );
  }

  return updatePaymentInDatabase(
    payment.payment_id,
    payment.version,
    nextStatus
  );
}
```

In production, `updatePaymentInDatabase` should use a conditional update:

```sql
UPDATE payments
SET status = $1,
    version = version + 1,
    updated_at = NOW()
WHERE payment_id = $2
  AND version = $3;
```

If no row is updated, another worker may have changed the payment. Reload and re-evaluate.

### **5.6 Reconciliation against provider settlement files**

Webhooks alone are not enough.

Run a scheduled reconciliation job that compares:

- Internal payment records.
- Provider transaction records.
- Provider settlement reports.
- Refund and chargeback records.

Example:

| Payment | Internal status | Provider status | Result        |
| ------- | --------------- | --------------- | ------------- |
| PAY-101 | SUCCESS         | SUCCESS         | Matched       |
| PAY-102 | PENDING         | SUCCESS         | Missing event |
| PAY-103 | SUCCESS         | FAILED          | Mismatch      |
| PAY-104 | REFUNDED        | REFUNDED        | Matched       |

The reconciliation service should create exception records for mismatches rather than silently changing financial records.

Possible exception categories:

- Missing provider event.
- Missing internal payment.
- Amount mismatch.
- Currency mismatch.
- Duplicate settlement.
- Unexpected refund.
- Delayed settlement.
- Chargeback.

### **5.7 Processing flow with database transactions**

A reliable worker follows this pattern:

```plaintext
Receive Kafka event
       ↓
Begin database transaction
       ↓
Check event ID in inbox
       ↓
Already processed?
    Yes → Skip
    No  → Continue
       ↓
Lock or version-check payment
       ↓
Validate event and state transition
       ↓
Write payment update + ledger entry
       ↓
Mark event processed
       ↓
Commit database transaction
       ↓
Commit Kafka offset
```

If the worker crashes before the database transaction commits, the event can be retried.

If it crashes after the database commit but before the Kafka offset commit, Kafka may deliver the event again. The inbox and ledger uniqueness constraints make that retry safe.

### **5.8 Delayed event recovery and exception handling**

Implement scheduled jobs:

```plaintext
Every few minutes:
  Find events stuck in RECEIVED / PENDING

Every hour:
  Query provider for unresolved payment statuses

Daily:
  Download settlement report
  Compare provider and internal records
  Generate mismatch report
```

For repeated processing failures:

- Retry transient errors with exponential backoff.
- Move permanently failing events to a dead-letter queue.
- Alert operations teams.
- Preserve original event payloads and processing history.
- Provide a controlled manual review and correction workflow.

### **5.9 Important financial-system considerations**

1. Verify webhook signatures and prevent replay attacks.
2. Never trust the webhook amount alone; validate against the stored payment and provider.
3. Use integer minor currency units and verify currency.
4. Keep an immutable audit trail.
5. Use idempotency keys for provider API calls.
6. Distinguish authorization, capture, settlement, refund, and chargeback.
7. Never treat a timeout as proof that a payment failed; query the provider.
8. Reconcile against settlement records, not just webhook notifications.

**Interview takeaway:** A payment reconciliation system needs durable event ingestion, idempotent processing, explicit state transitions, an immutable ledger, provider-side verification, and scheduled reconciliation. Event delivery order must never be treated as financial truth.

## **Quick senior-level interview revision**

| Question               | Most important concept        | Key technology / pattern                  |
| ---------------------- | ----------------------------- | ----------------------------------------- |
| Multi-tenant SaaS      | Tenant isolation              | RLS, tenant-aware queries                 |
| Distributed tracing    | End-to-end request visibility | OpenTelemetry, trace context              |
| High availability      | Replication and failover      | Redis Cluster, Kafka ISR                  |
| Event sourcing         | State reconstruction          | Event store, snapshots, replay            |
| Payment reconciliation | Financial consistency         | Inbox, idempotency, ledger, state machine |

### **Five follow-up questions interviewers may ask**

1. **Multi-tenancy:** How would you migrate a tenant from shared tables to a dedicated database without downtime?
2. **OpenTelemetry:** How would you propagate trace context across Kafka consumers and asynchronous background jobs?
3. **High availability:** What happens when Redis acknowledges a write but the primary fails before replication?
4. **Event sourcing:** How would you change an event schema without breaking historical event replay?
5. **Payment reconciliation:** How would you resolve a payment that is marked successful internally but failed in the provider's settlement report?

These are particularly useful follow-ups because they test implementation decisions and failure recovery rather than just architectural definitions.


# **Advanced System Design Follow-up Questions**

These five questions focus on production migration, distributed consistency, failure recovery, and backward compatibility. These are common areas where senior-level interviews go deeper.

## **1. Multi-tenancy: Migrate a tenant from shared tables to a dedicated database without downtime**

### **Real-world scenario**

Initially, all tenants share one PostgreSQL database:

```plaintext
Shared Database
  ├── Tenant A
  ├── Tenant B
  ├── Tenant C
  └── Tenant D
```

Tenant A grows significantly and requires a dedicated database.

Target architecture:

```plaintext
Tenant A → Dedicated Database A

Tenant B ─┐
Tenant C ─┼── Shared Database
Tenant D ─┘
```

The challenge is migrating Tenant A while users continue reading and writing data.

### **1.1 Recommended migration strategy: Expand, migrate, switch, contract**

1. **Prepare dedicated database**

   Provision schema, indexes, permissions, and migration version.
2. **Backfill existing data**

   Copy Tenant A records from shared tables to dedicated tables.
3. **Synchronize ongoing writes**

   Capture changes made during the backfill and apply them to the new database.
4. **Validate consistency**

   Compare row counts, checksums, relationships, and important business totals.
5. **Switch tenant routing**

   Route new Tenant A requests to the dedicated database.
6. **Monitor and retire old data**

   Keep a rollback window before removing Tenant A's old records.

### **1.2 Introduce a tenant database registry**

Do not hardcode database selection throughout your application.

```sql
CREATE TABLE tenant_database_registry (
    tenant_id UUID PRIMARY KEY,
    database_key VARCHAR(100) NOT NULL,
    migration_status VARCHAR(30) NOT NULL
);
```

Example:

| Tenant | Database key | Status    |
| ------ | ------------ | --------- |
| A      | dedicated_a  | DEDICATED |
| B      | shared_main  | SHARED    |
| C      | shared_main  | SHARED    |

Node.js routing:

```javascript
async function getTenantDatabase(tenantId) {
  const tenant = await registry.findByTenantId(tenantId);

  if (!tenant) {
    throw new Error("Unknown tenant");
  }

  return databaseConnections.get(tenant.databaseKey);
}
```

### **1.3 Backfill data in batches**

```sql
SELECT *
FROM projects
WHERE tenant_id = $1
  AND id > $2
ORDER BY id
LIMIT 1000;
```

Copy each batch into the dedicated database using idempotent upserts.

```sql
INSERT INTO projects (
    id,
    tenant_id,
    project_name
)
VALUES ($1, $2, $3)
ON CONFLICT (id)
DO UPDATE SET
    project_name = EXCLUDED.project_name;
```

Use a stable checkpoint so the migration can resume after failure.

### **1.4 Capture writes during migration**

The difficult part is that users may continue changing records while the backfill is running.

There are two common approaches:

**Approach A: Change Data Capture (CDC)**

Use PostgreSQL logical replication or a CDC tool such as Debezium.

```plaintext
Shared Database
      |
      | Initial snapshot
      ↓
Dedicated Database

Shared DB changes
      |
      | CDC stream
      ↓
Dedicated Database
```

CDC captures inserts, updates, and deletes that occur during the migration.

**Approach B: Transactional dual-write**

Write changes to both databases through a controlled migration service.

However, two independent database writes are not atomic. One may succeed while the other fails. Therefore, naive dual-write is unsafe.

If using dual-write, maintain a durable migration log/outbox, retries, idempotent application, and reconciliation.

### **1.5 Cutover strategy**

Before switching:

- Verify CDC lag is zero or within an agreed threshold.
- Confirm data counts and checksums.
- Verify tenant-specific foreign keys and indexes.
- Test read and write operations against the new database.

Then update the routing registry:

```sql
UPDATE tenant_database_registry
SET database_key = 'dedicated_a',
    migration_status = 'DEDICATED'
WHERE tenant_id = 'tenant-a';
```

Use atomic configuration updates and cache invalidation so all application instances eventually route consistently.

### **1.6 Rollback strategy**

Keep the old database available during a defined rollback window.

A rollback is not simply changing the routing entry if the new database has accepted writes.

You must first reconcile or replicate post-cutover writes back to the old database, or otherwise have a tested recovery mechanism.

**Interview takeaway:** Use batch backfill + CDC + validation + controlled cutover. Avoid uncontrolled dual writes. The migration must have a tested rollback plan and a clear source of truth at every stage.

## **2. OpenTelemetry: Propagate trace context across Kafka consumers and asynchronous background jobs**

### **Real-world scenario**

An API receives an order request and publishes an event to Kafka.

A background consumer processes it later.

```plaintext
API Gateway
    ↓
Order Service
    ↓
Kafka
    ↓
Inventory Consumer
    ↓
Payment Consumer
    ↓
Notification Worker
```

The challenge: these operations may execute on different machines and at different times, but should remain traceable.

### **2.1 Understand context propagation**

OpenTelemetry uses the W3C Trace Context standard.

The most important HTTP-style header is:

```plaintext
traceparent:
00-<trace-id>-<span-id>-01
```

Kafka doesn't automatically behave like HTTP. The producer must inject trace context into message headers, and the consumer must extract it.

### **2.2 Producer implementation**

Install:

```bash
npm install \
  @opentelemetry/api \
  @opentelemetry/core
```

Example using the OpenTelemetry API:

```javascript
const {
  context,
  propagation,
  trace
} = require("@opentelemetry/api");

const tracer = trace.getTracer("order-service");

async function publishOrderEvent(kafka, order) {
  return tracer.startActiveSpan(
    "publish-order-event",
    async (span) => {
      try {
        const headers = {};

        propagation.inject(
          context.active(),
          headers
        );

        await kafka.send({
          topic: "orders",
          messages: [{
            key: order.id,
            value: JSON.stringify(order),
            headers
          }]
        });
      } catch (error) {
        span.recordException(error);
        throw error;
      } finally {
        span.end();
      }
    }
  );
}
```

The Kafka message carries the trace context in its headers.

### **2.3 Consumer implementation**

The consumer extracts the context and creates a processing span.

```javascript
const {
  context,
  propagation,
  trace,
  SpanKind
} = require("@opentelemetry/api");

const tracer = trace.getTracer("inventory-service");

async function processOrderMessage(message) {
  const extractedContext = propagation.extract(
    context.active(),
    message.headers
  );

  return context.with(
    extractedContext,
    async () => {
      return tracer.startActiveSpan(
        "process-order",
        {
          kind: SpanKind.CONSUMER
        },
        async (span) => {
          try {
            const order = JSON.parse(
              message.value.toString()
            );

            span.setAttribute(
              "order.id",
              order.id
            );

            await updateInventory(order);
          } catch (error) {
            span.recordException(error);
            throw error;
          } finally {
            span.end();
          }
        }
      );
    }
  );
}
```

This assumes the Kafka client returns headers in a form supported by the propagator. Some clients return header values as buffers; normalize them to strings before extraction if necessary.

### **2.4 Asynchronous background jobs**

Consider a BullMQ job:

```plaintext
Order API
   ↓
BullMQ Queue
   ↓
Worker
   ↓
Generate Invoice
```

Trace context must be stored in the job payload or job metadata.

Producer:

```javascript
const headers = {};

propagation.inject(
  context.active(),
  headers
);

await queue.add("generate-invoice", {
  orderId: "order-101",
  traceContext: headers
});
```

Worker:

```javascript
async function invoiceWorker(job) {
  const parentContext = propagation.extract(
    context.active(),
    job.data.traceContext
  );

  return context.with(
    parentContext,
    async () => {
      return tracer.startActiveSpan(
        "generate-invoice",
        async (span) => {
          try {
            await generateInvoice(
              job.data.orderId
            );
          } finally {
            span.end();
          }
        }
      );
    }
  );
}
```

### **2.5 Parent-child relationships versus span links**

There is an important senior-level distinction.

- Use a parent-child relationship when a single message represents continuation of one request.
- Use span links when processing is detached, batched, fan-in/fan-out, or associated with multiple originating traces.

For example, one batch job that consumes 100 messages may need links to the 100 originating spans rather than pretending it has 100 parents.

### **2.6 Production considerations**

- Propagate trace context through every asynchronous boundary.
- Do not place sensitive information in baggage.
- Avoid creating new root traces unnecessarily.
- Use consistent instrumentation across services.
- Add retry attempt attributes.
- For delayed jobs, record queue wait time separately from processing time.
- Avoid making trace export a dependency for business processing.

**Interview takeaway:** Context propagation connects traces across asynchronous boundaries. Kafka headers and job metadata carry the context, while OpenTelemetry creates spans around producer and consumer operations.

## **3. High availability: What happens when Redis acknowledges a write but the primary fails before replication?**

### **Real-world scenario**

You have:

```plaintext
Application
    |
    v
Redis Primary
    |
    | Asynchronous replication
    v
Redis Replica
```

The application executes:

```redis
SET payment:101 SUCCESS
```

Redis Primary acknowledges the write.

However, before the write reaches the replica, the primary crashes.

The replica gets promoted, but it does not contain the latest write.

Potential data loss

The application was told that the write succeeded, but the new primary has lost that update.

### **3.1 Why does this happen?**

Redis replication is asynchronous by default.

```plaintext
1. Application sends SET
2. Primary writes to memory
3. Primary sends success response
4. Replica has not received the write yet
5. Primary crashes
6. Replica is promoted
7. Latest write is missing
```

This means Redis replication does not provide strict zero-data-loss guarantees.

### **3.2 Mitigation strategies**

**Approach 1: WAIT command**

Redis supports `WAIT`, which waits for a specified number of replicas to acknowledge previous writes from the current connection.

```javascript
await redis.set("payment:101", "SUCCESS");

const replicasAcknowledged = await redis.wait(1, 1000);

if (replicasAcknowledged < 1) {
  throw new Error(
    "Replica acknowledgment not received"
  );
}
```

This reduces the risk of losing an acknowledged write.

However, `WAIT` does not make Redis strongly consistent or guarantee that an acknowledged replica will always be promoted.

Use the same Redis connection for the write and `WAIT`, and account for the possibility of a timeout after the primary has already applied the write.

**Approach 2: AOF persistence**

Enable Append Only File persistence:

```conf
appendonly yes
appendfsync everysec
```

Common policies:

| Policy     | Behavior                                                  |
| ---------- | --------------------------------------------------------- |
| `always`   | Sync after every write; higher durability, higher latency |
| `everysec` | Sync approximately every second                           |
| `no`       | Let the operating system decide when to flush             |

AOF improves local durability but does not solve asynchronous replication loss on its own.

**Approach 3: Keep critical transactions in a durable database**

For payments, orders, and financial records:

```plaintext
Payment Request
      |
      v
PostgreSQL Transaction
      |
      ├── Payment Record
      └── Outbox Event
               |
               v
             Kafka
               |
               v
          Redis Cache
```

The database is the source of truth.

Redis is used for caching, rate limiting, sessions, or other use cases where its consistency guarantees are appropriate.

### **3.3 Recovery after failover**

Suppose the application reads:

```plaintext
payment:101 = PENDING
```

even though it previously received a successful Redis write.

Recovery should:

1. Detect Redis failover.
2. Reconnect through the Redis Cluster client.
3. Treat potentially lost cache entries as stale or missing.
4. Reload authoritative data from the database.
5. Rebuild the cache.
6. Reconcile any important operations using durable records.

### **3.4 Important distinction**

| Mechanism              | What it provides                                                   |
| ---------------------- | ------------------------------------------------------------------ |
| Redis replication      | Replica copies of primary data                                     |
| `WAIT`                 | Acknowledgment from replicas                                       |
| AOF                    | Local persistence                                                  |
| Redis Cluster          | Sharding and failover                                              |
| PostgreSQL transaction | Durable business transaction, subject to its configured durability |
| Kafka replication      | Replicated event log with configurable acknowledgment guarantees   |

**Interview takeaway:** Redis high availability does not automatically mean strong consistency. For critical business operations, commit to a durable database first and use Redis as a secondary system.

## **4. Event sourcing: Change an event schema without breaking historical event replay**

### **Real-world scenario**

Initially, your application publishes:

```json
{
  "eventType": "MoneyDeposited",
  "amount": 1000
}
```

Later, the business requires currency information:

```json
{
  "eventType": "MoneyDeposited",
  "amount": 1000,
  "currency": "INR"
}
```

The event store already contains millions of older events without `currency`.

You cannot simply change the old event records and assume replay will work.

### **4.1 Recommended strategy: Version events**

Add an explicit schema version.

Version 1:

```json
{
  "eventType": "MoneyDeposited",
  "eventVersion": 1,
  "payload": {
    "amount": 1000
  }
}
```

Version 2:

```json
{
  "eventType": "MoneyDeposited",
  "eventVersion": 2,
  "payload": {
    "amount": 1000,
    "currency": "INR"
  }
}
```

### **4.2 Use an upcaster**

An upcaster converts an older event representation into the latest internal representation during replay.

```javascript
function upcastEvent(event) {
  if (
    event.eventType === "MoneyDeposited" &&
    event.eventVersion === 1
  ) {
    return {
      ...event,
      eventVersion: 2,
      payload: {
        ...event.payload,
        currency: "INR"
      }
    };
  }

  return event;
}
```

Then replay using the normalized event:

```javascript
function replayEvents(events) {
  return events.reduce((state, rawEvent) => {
    const event = upcastEvent(rawEvent);

    return applyEvent(state, event);
  }, initialState);
}
```

Important: The example assumes that all historical version-1 amounts are INR. If that assumption is not guaranteed, the currency must be recovered from reliable historical context or the event must be treated as ambiguous. Never invent missing financial data.

### **4.3 Alternative: Version-specific event handlers**

Instead of converting old events, maintain separate handlers.

```javascript
function applyEvent(state, event) {
  switch (event.eventType) {
    case "MoneyDeposited":
      if (event.eventVersion === 1) {
        return applyDepositV1(state, event);
      }

      if (event.eventVersion === 2) {
        return applyDepositV2(state, event);
      }

      throw new Error("Unsupported event version");

    default:
      return state;
  }
}
```

This is useful when old and new event semantics differ significantly.

### **4.4 Three migration strategies**

| Strategy                  | How it works                       | Trade-off                          |
| ------------------------- | ---------------------------------- | ---------------------------------- |
| Upcasting                 | Convert old events during reads    | Simple replay interface            |
| Version-specific handlers | Preserve and handle each version   | More handler complexity            |
| Event migration           | Transform stored historical events | Riskier; requires careful auditing |

For financial or audit-sensitive systems, preserving the original event and using upcasters or version-specific handlers is often preferable.

### **4.5 Important: Event schema changes versus business meaning**

Adding an optional field is usually easier than changing the meaning of an existing field.

Example:

Old meaning:

```json
{
  "amount": 1000
}
```

New meaning:

```json
{
  "amount": 1000,
  "amountType": "NET"
}
```

If the new application interprets old amounts as net amounts when they were actually gross amounts, replay can produce incorrect financial state.

For a genuine semantic change, consider introducing a new event type:

```plaintext
MoneyDepositedV1
MoneyDepositedV2
```

Or use an explicit versioned event contract with clearly defined semantics.

### **4.6 Safe deployment strategy**

1. Deploy consumers that understand both old and new versions.
2. Confirm all application instances support the new schema.
3. Start producing version-2 events.
4. Monitor unsupported-version errors.
5. Replay historical events in a test environment.
6. Rebuild projections and compare results.
7. Retain the original event data and migration history.

### **4.7 Snapshot compatibility**

Snapshots also need schema versioning.

```json
{
  "snapshotVersion": 2,
  "accountId": "account-101",
  "aggregateVersion": 1000,
  "state": {
    "balance": 5000,
    "currency": "INR"
  }
}
```

When a snapshot is incompatible, migrate it using a snapshot upcaster or discard and rebuild it from the event stream.

**Interview takeaway:** Never assume historical events will match the latest schema. Use explicit versions, upcasters, backward-compatible handlers, and replay tests.

## **5. Payment reconciliation: Resolve a payment marked successful internally but failed in the provider's settlement report**

### **Real-world scenario**

Your application shows:

```plaintext
Payment ID: PAY-101
Order ID: ORD-501
Amount: ₹5,000
Internal Status: SUCCESS
Provider Settlement Status: FAILED
```

This is a financial discrepancy.

The application must determine whether:

- The customer was charged.
- The payment was captured.
- The provider failed to settle the amount.
- The provider report is delayed or incorrect.
- The transaction needs a refund, retry, or manual investigation.

**Important:** A settlement failure does not automatically mean the original payment failed.

### **5.1 Reconciliation architecture**

**Internal database**

Payments and ledger

**Payment provider**

Transactions and settlement files

**Reconciliation engine**

Compare transaction ID, amount, currency, status

Matched

No action required

Mismatch

Investigation required

**Exception management**

Provider verification · Ledger correction · Audit trail

### **5.2 Step 1: Verify the provider's authoritative status**

First, fetch the payment directly from the provider using its transaction identifier.

```javascript
async function verifyPayment(payment) {
  return provider.getPayment(
    payment.providerPaymentId
  );
}
```

Compare:

```javascript
function comparePayment(internal, provider) {
  return {
    sameAmount:
      internal.amount === provider.amount,

    sameCurrency:
      internal.currency === provider.currency,

    sameTransaction:
      internal.providerPaymentId === provider.id,

    sameStatus:
      internal.status === provider.status
  };
}
```

Also verify the transaction lifecycle:

```plaintext
CREATED
   ↓
AUTHORIZED
   ↓
CAPTURED
   ↓
SETTLED
```

Refunds, reversals, and chargebacks have separate lifecycle events.

A payment can be captured successfully but fail during settlement. These are different business outcomes.

### **5.3 Step 2: Classify the discrepancy**

| Scenario                                                | Investigation / action                               |
| ------------------------------------------------------- | ---------------------------------------------------- |
| Internal SUCCESS, provider CAPTURED, settlement pending | Wait for settlement                                  |
| Internal SUCCESS, provider settlement FAILED            | Investigate settlement failure                       |
| Internal SUCCESS, provider payment FAILED               | Verify provider transaction and investigate mismatch |
| Internal PENDING, provider CAPTURED                     | Update internal state after verification             |
| Internal SUCCESS, provider REFUNDED                     | Verify refund and record compensating ledger entries |
| Amount mismatch                                         | Create financial exception                           |

Never automatically change a payment to FAILED merely because a settlement report contains a failure status.

### **5.4 Step 3: Create an exception record**

```sql
CREATE TABLE reconciliation_exceptions (
    exception_id UUID PRIMARY KEY,
    payment_id UUID NOT NULL,
    exception_type VARCHAR(100) NOT NULL,
    internal_status VARCHAR(50),
    provider_status VARCHAR(50),
    resolution_status VARCHAR(50) DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT NOW(),
    resolved_at TIMESTAMP
);
```

Example:

```json
{
  "paymentId": "PAY-101",
  "exceptionType": "SETTLEMENT_STATUS_MISMATCH",
  "internalStatus": "SUCCESS",
  "providerStatus": "FAILED",
  "resolutionStatus": "OPEN"
}
```

This allows operations teams to investigate without losing the original discrepancy.

### **5.5 Step 4: Use a financial ledger**

Never overwrite historical financial entries.

Suppose ₹5,000 was originally recorded as captured.

Your ledger might contain:

```plaintext
Payment Captured       +5000
Settlement Failed      Pending investigation
```

If the provider confirms that the payment was reversed, record a compensating entry:

```plaintext
Payment Reversal       -5000
```

If the provider later settles it successfully, record the corresponding settlement entry.

The exact debit and credit accounts depend on your accounting model. A production ledger should use double-entry bookkeeping, where each transaction balances.

### **5.6 Step 5: Resolve based on provider confirmation**

Example resolution workflow:

```plaintext
Internal SUCCESS
       |
       v
Settlement report FAILED
       |
       v
Fetch provider transaction
       |
       v
Provider confirms status?
       |
       ├── No → Keep exception OPEN
       |
       └── Yes
             |
             v
       Determine failure reason
             |
       ┌─────┴─────────┐
       |               |
  Temporary issue   Permanent failure
       |               |
  Follow provider    Follow refund /
  retry procedure   reversal procedure
       |               |
       └──────┬────────┘
              |
              v
       Update ledger
              |
              v
       Close exception
```

Do not retry a financial operation blindly. Use provider-supported idempotency keys and confirm the existing transaction's status before initiating another operation.

### **5.7 Step 6: Automate reconciliation**

A scheduled reconciliation job can process discrepancies periodically.

```javascript
async function reconcilePayments() {
  const payments =
    await getUnreconciledPayments();

  for (const payment of payments) {
    try {
      const providerPayment =
        await verifyPayment(payment);

      const result = comparePayment(
        payment,
        providerPayment
      );

      if (!result.sameTransaction ||
          !result.sameAmount ||
          !result.sameCurrency) {
        await createException(
          payment,
          providerPayment,
          "TRANSACTION_MISMATCH"
        );

        continue;
      }

      if (!result.sameStatus) {
        await createException(
          payment,
          providerPayment,
          "STATUS_MISMATCH"
        );
      }
    } catch (error) {
      await recordReconciliationFailure(
        payment.payment_id,
        error.message
      );
    }
  }
}
```

This is illustrative. In production, process payments in bounded batches, use provider pagination, rate limits, retry policies, and idempotent exception creation.

### **5.8 Step 7: Monitor financial discrepancies**

Track:

- Total captured amount.
- Total settled amount.
- Total refunded amount.
- Settlement failures.
- Unmatched transactions.
- Amount mismatches.
- Pending reconciliation exceptions.
- Average time to resolve exceptions.

For example:

**Illustrative reconciliation dashboard**

# **98.5%**

Matched transactions

# **1.5%**

Exceptions

# **125**

Pending investigations

# **₹2.5L**

Unresolved amount

Sample figures for interview illustration, not actual operational data.

**Interview takeaway:** Never resolve a financial discrepancy by simply overwriting payment status. Verify provider truth, preserve the ledger, create an auditable exception, and apply only confirmed financial corrections.

## **Final revision: Five senior-level concepts**

| Topic                  | What the interviewer expects                                             |
| ---------------------- | ------------------------------------------------------------------------ |
| Tenant migration       | CDC, backfill, consistency validation, cutover, rollback                 |
| Distributed tracing    | W3C Trace Context, Kafka headers, span links                             |
| Redis failure          | Async replication, `WAIT`, persistence, durable source of truth          |
| Event schema evolution | Versioning, upcasting, replay compatibility                              |
| Payment reconciliation | Provider verification, immutable ledger, idempotency, exception handling |

**Senior interview tip:** For every distributed-system design question, explain three things: what happens during normal operation, what happens when a component fails, and how the system recovers without duplicating or losing business operations.