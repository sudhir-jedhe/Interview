***size.md***

The function `collectionSize` is designed to return the size of a collection, handling three different types of collections: arrays, sets, and maps. Let's break down its functionality and see how it works.

### Explanation

1. **Array**:  
   If the input `collection` is an array (checked using `Array.isArray(collection)`), the function returns its length using the `.length` property.

2. **Set**:  
   If the input is a `Set` (checked using `collection instanceof Set`), it returns the size of the set using the `.size` property. A `Set` is a collection of unique values, and `.size` returns the number of unique elements in the set.

3. **Map**:  
   If the input is a `Map` (checked using `collection instanceof Map`), it returns the size of the map using the `.size` property. A `Map` stores key-value pairs, and `.size` returns the number of key-value pairs in the map.

4. **Error Handling**:  
   If the input is none of the above (i.e., it's not an array, set, or map), the function throws an error indicating that the collection type is invalid.

### Code

```javascript
function collectionSize(collection) {
  if (Array.isArray(collection)) {
    return collection.length;
  } else if (collection instanceof Set) {
    return collection.size;
  } else if (collection instanceof Map) {
    return collection.size;
  } else {
    throw new Error("Invalid collection type");
  }
}
```

### Example Usage

1. **Array Example**:

   ```javascript
   const arr = [1, 2, 3, 4];
   console.log(collectionSize(arr)); // Output: 4
   ```

2. **Set Example**:

   ```javascript
   const mySet = new Set([1, 2, 3, 4]);
   console.log(collectionSize(mySet)); // Output: 4
   ```

3. **Map Example**:

   ```javascript
   const myMap = new Map([
     ['a', 1],
     ['b', 2],
     ['c', 3]
   ]);
   console.log(collectionSize(myMap)); // Output: 3
   ```

4. **Invalid Collection Type Example**:

   ```javascript
   const obj = { a: 1, b: 2 };
   try {
     console.log(collectionSize(obj)); // This will throw an error
   } catch (e) {
     console.log(e.message); // Output: "Invalid collection type"
   }
   ```

### Edge Cases

- **Empty collections**:
  - If the collection is an empty array, set, or map, the function will return `0` because these collections have no elements.
  
  Example:

  ```javascript
  console.log(collectionSize([])); // Output: 0 (Empty array)
  console.log(collectionSize(new Set())); // Output: 0 (Empty set)
  console.log(collectionSize(new Map())); // Output: 0 (Empty map)
  ```

- **Non-array, non-set, non-map types**:
  - If a non-collection type is passed (like an object or a string), the function will throw an error.
  
  Example:

  ```javascript
  console.log(collectionSize("Hello")); // Throws "Invalid collection type"
  ```

### Conclusion

This function provides a flexible way to determine the size of common JavaScript collections (arrays, sets, and maps). It handles different collection types and throws an error for unsupported types, ensuring that it only works with valid collections.

# `size.md`**&#x20;– JavaScript Collection Size Complete Guide**

Your `collectionSize()` implementation is correct for ordinary arrays, Sets, and Maps.

There are some interesting JavaScript concepts behind this problem, particularly:

- Difference between `length` and `size`.
- `Array.isArray()` versus `instanceof`.
- Cross-realm collection detection.
- Array-like objects versus iterable collections.
- Generic collection-size utilities.

Let's review the implementation and explore alternatives.

## **1. Recommended implementation**

Recommended

```javascript
function collectionSize(collection) {
  if (Array.isArray(collection)) {
    return collection.length;
  }

  if (collection instanceof Set || collection instanceof Map) {
    return collection.size;
  }

  throw new TypeError("Unsupported collection type");
}
```

This is a cleaner version of your original code.

### **Example**

```javascript
console.log(collectionSize([1, 2, 3]));
// 3

console.log(collectionSize(new Set([1, 2, 2, 3])));
// 3

console.log(collectionSize(new Map([
  ["a", 1],
  ["b", 2]
])));
// 2
```

## **2. Understanding length vs size**

This is an important interview concept.

| Collection | Property         | Meaning                                      |
| ---------- | ---------------- | -------------------------------------------- |
| Array      | `length`         | Number of indexed positions, including holes |
| Set        | `size`           | Number of unique values                      |
| Map        | `size`           | Number of key-value entries                  |
| String     | `length`         | Number of UTF-16 code units                  |
| Object     | No built-in size | Usually count enumerable own keys            |

Example:

```javascript
const arr = [10, 20, 30];

const set = new Set([10, 20, 20, 30]);

const map = new Map([
  ["a", 10],
  ["b", 20]
]);

console.log(arr.length); // 3
console.log(set.size);   // 3
console.log(map.size);   // 2
```

**Important:** Set automatically removes duplicate values, whereas arrays can contain duplicates.

## **3. Alternative approaches**

### **Approach 1 – Using a switch statement**

```javascript
function collectionSize(collection) {
  switch (true) {
    case Array.isArray(collection):
      return collection.length;

    case collection instanceof Set:
    case collection instanceof Map:
      return collection.size;

    default:
      throw new TypeError("Unsupported collection type");
  }
}
```

Useful when more collection types are added later.

### **Approach 2 – Using Object.prototype.toString()**

```javascript
function collectionSize(collection) {
  const type = Object.prototype.toString.call(collection);

  switch (type) {
    case "[object Array]":
      return collection.length;

    case "[object Set]":
    case "[object Map]":
      return collection.size;

    default:
      throw new TypeError("Unsupported collection type");
  }
}
```

This can recognize some collections across JavaScript realms, unlike ordinary `instanceof`.

However, `Object.prototype.toString()` can be influenced by `Symbol.toStringTag`, so it is not a foolproof type check for untrusted objects.

### **Approach 3 – Using constructor-independent built-in getters**

For more advanced cross-realm handling, native collection getters can be used:

```javascript
const setSizeGetter =
  Object.getOwnPropertyDescriptor(Set.prototype, "size").get;

const mapSizeGetter =
  Object.getOwnPropertyDescriptor(Map.prototype, "size").get;

function collectionSize(collection) {
  if (Array.isArray(collection)) {
    return collection.length;
  }

  try {
    return setSizeGetter.call(collection);
  } catch {}

  try {
    return mapSizeGetter.call(collection);
  } catch {}

  throw new TypeError("Unsupported collection type");
}
```

The native getters verify the internal Set or Map data, rather than trusting a user-defined `size` property.

This is more advanced than most applications need.

## **4. Supporting plain objects and strings**

Your original function intentionally supports only arrays, Sets, and Maps.

If the requirement changes to support plain objects and strings too, you can extend it:

```javascript
function collectionSize(collection) {
  if (Array.isArray(collection)) {
    return collection.length;
  }

  if (collection instanceof Set || collection instanceof Map) {
    return collection.size;
  }

  if (typeof collection === "string") {
    return collection.length;
  }

  if (
    collection !== null &&
    typeof collection === "object"
  ) {
    return Object.keys(collection).length;
  }

  throw new TypeError("Unsupported collection type");
}
```

Example:

```javascript
console.log(collectionSize("React")); 
// 5

console.log(collectionSize({ a: 1, b: 2, c: 3 }));
// 3
```

Note that `Object.keys()` counts only enumerable own string-keyed properties. It excludes inherited properties and symbol keys.

For all own keys, including non-enumerable and symbol keys, use:

```javascript
Reflect.ownKeys(obj).length;
```

## **5. Important advanced concepts**

### **A. Sparse arrays**

Array `length` counts positions, not just elements that are actually present.

```javascript
const arr = [10, , 30, , 50];

console.log(arr.length); // 5
console.log(Object.keys(arr).length); // 3
```

**Array positions**

**10**

0

**Empty**

1

**30**

2

**Empty**

3

**50**

4

Length = 5; actual populated positions = 3.

### **B. Set uniqueness**

```javascript
const values = new Set([1, 2, 2, 3, 3, 3]);

console.log(values.size); // 3
```

Set considers values using SameValueZero equality.

For objects, equality is based on reference identity:

```javascript
const set = new Set([
  { id: 1 },
  { id: 1 }
]);

console.log(set.size); // 2
```

These are two different object references.

### **C. Map counts entries, not values**

```javascript
const map = new Map([
  ["name", "Alex"],
  ["age", 25],
  ["city", "Pune"]
]);

console.log(map.size); // 3
```

Even if two keys contain the same value, they are separate entries.

### **D. WeakSet and WeakMap**

```javascript
const weakSet = new WeakSet();
const weakMap = new WeakMap();
```

Neither provides a `.size` property.

Why? Weak collections do not expose their complete contents for enumeration. This helps their keys or values participate in garbage collection without requiring the collection to keep them alive.

Therefore, your original function correctly rejects WeakSet and WeakMap.

### **E. Iterable does not mean measurable size**

These are iterable:

```javascript
const arr = [1, 2, 3];
const set = new Set([1, 2, 3]);
const map = new Map([["a", 1]]);
```

But not every iterable exposes a size or length.

For example, a generator is iterable but has no built-in `.size` or `.length`.

```javascript
function* generateNumbers() {
  yield 10;
  yield 20;
  yield 30;
}

const generator = generateNumbers();

console.log(generator.size);   // undefined
console.log(generator.length); // undefined
```

You could count its values by consuming it, but that changes the generator's iteration state.

## **6. Time and space complexity**

| Collection | Operation                  | Time | Extra space |
| ---------- | -------------------------- | ---- | ----------- |
| Array      | `length`                   | O(1) | O(1)        |
| Set        | `size`                     | O(1) | O(1)        |
| Map        | `size`                     | O(1) | O(1)        |
| Object     | `Object.keys().length`     | O(n) | O(n)        |
| Object     | `Reflect.ownKeys().length` | O(n) | O(n)        |

Your original implementation has **O(1) time and O(1) auxiliary space** for supported collections.

## **7. Real-world scenarios**

1. **Shopping cart:** Count products in an array.
2. **Unique user tracking:** Count unique users using a Set.
3. **Caching:** Count stored key-value entries in a Map.
4. **Form validation:** Count fields in a form configuration object.
5. **Pagination:** Determine the total number of records in an array.
6. **Application analytics:** Count unique event types using a Set.

### **React example – Count selected products**

```javascript
function Cart({ products }) {
  const selectedProducts = new Set(
    products
      .filter(product => product.selected)
      .map(product => product.id)
  );

  return (
    <div>
      Selected products: {selectedProducts.size}
    </div>
  );
}
```

Here, the Set ensures that duplicate product IDs are counted only once.

## **8. Edge cases to test**

| Input                 | Expected result                         |
| --------------------- | --------------------------------------- |
| `[]`                  | `0`                                     |
| `[1, 2, 3]`           | `3`                                     |
| `[1, , 3]`            | `3`                                     |
| `new Set()`           | `0`                                     |
| `new Set([1, 1, 2])`  | `2`                                     |
| `new Map()`           | `0`                                     |
| `new Map([["a", 1]])` | `1`                                     |
| `{}`                  | Throws error in original implementation |
| `null`                | Throws error                            |
| `"Hello"`             | Throws error in original implementation |
| `new WeakMap()`       | Throws error                            |

## **9. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is the difference between array.length and Set.size?

Array length counts indexed positions, including empty slots. Set size counts unique values.

2.Why does a Set remove duplicate primitive values?

Set uses SameValueZero equality to determine whether a value already exists.

3.Can a Set contain two objects with identical properties?

Yes. Objects are compared by reference, not by their property contents.

4.Why does Map.size count entries rather than values?

A Map stores key-value pairs, and each unique key represents one entry.

5.Why doesn't WeakMap have a size property?

WeakMap does not expose enumerable contents because its keys are weakly held and may be garbage-collected.

6.What is the difference between Array.isArray() and instanceof Array?

Array.isArray() reliably recognizes arrays across realms, while instanceof Array can fail for arrays created in another realm.

7.What is a cross-realm object?

An object created in another JavaScript execution environment, such as an iframe, with a different set of built-in constructors.

8.How do you count enumerable own properties of an object?

Use Object.keys(obj).length.

9.How do you count all own properties, including symbols and non-enumerable properties?

Use Reflect.ownKeys(obj).length.

10.Does array.length count sparse array holes?

Yes. It represents the array's length, not the number of populated elements.

11.Can you get the size of a generator without consuming it?

Not generally. Generators do not expose a size property, and counting their values consumes their iteration state.

12.What is the time complexity of collectionSize for arrays, Sets, and Maps?

O(1), because their length or size is directly available.

13.Why is Object.keys(obj).length O(n)?

It needs to enumerate the object's enumerable own string-keyed properties and create an array of keys.

14.How would you support arrays, Sets, Maps, and plain objects in one utility?

Use explicit type checks, returning length for arrays, size for Sets and Maps, and Object.keys(obj).length for plain objects.

15.Would you use collectionSize() for WeakMap and WeakSet?

No. They do not expose their size or enumerable contents, so their size cannot be reliably determined.

Hide all answers

## **10. Final interview takeaway**

```javascript
// Array
[1, 2, 3].length; 

// Set
new Set([1, 2, 2, 3]).size;

// Map
new Map([["a", 1], ["b", 2]]).size;

// Object
Object.keys({ a: 1, b: 2 }).length;
```

**Senior-level interview answer:**

> JavaScript uses `length` for arrays and strings, while Set and Map use `size`. Arrays count indexed positions, including sparse holes; Sets count unique values, and Maps count key-value entries. For plain objects, we can use Object.keys() to count enumerable own properties. WeakMap and WeakSet do not expose their size.

**Key takeaway:** Don't assume every iterable has a `size` property. Choose the appropriate size mechanism based on the collection type.
