***entries.md***

The code you shared demonstrates how to work with key-value pairs and objects in JavaScript. Let's break it down and clarify what each part of the code does:

### 1. `iterateObject()` function

This function iterates over the properties of an object and logs each key-value pair.

```js
function iterateObject() {
  let exampleObj = {
    book: "Sherlock Holmes",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
  };

  Object.entries(exampleObj).map((entry) => {
    let key = entry[0];
    let value = entry[1];
    console.log(key, value);
  });
}
iterateObject();
```

**Explanation**:

- `Object.entries(exampleObj)` converts the object into an array of key-value pairs.
- `.map()` is used to iterate over each pair. However, `.map()` is not necessary here unless you want to transform the data; a simple `.forEach()` would suffice.
- In each iteration, the `key` and `value` are logged.

The output of this code will be:

```
book Sherlock Holmes
author Arthur Conan Doyle
genre Mystery
```

### 2. `createObjectFromKeyValuePairs(keyValuePairArray)` function

This function takes an array of key-value pairs and returns an object constructed from those pairs.

```js
function createObjectFromKeyValuePairs(keyValuePairArray) {
  const object = {};
  for (const [key, value] of keyValuePairArray) {
    object[key] = value;
  }
  return object;
}

const keyValuePairArray = [
  ["name", "John Doe"],
  ["age", 30],
];
const object = createObjectFromKeyValuePairs(keyValuePairArray);

console.log(object); // { name: 'John Doe', age: 30 }
```

**Explanation**:

- The function uses a `for...of` loop to iterate over the `keyValuePairArray` (which contains arrays of key-value pairs).
- It then adds each key-value pair to the `object`.
- Finally, the object is returned.

The output will be:

```
{ name: 'John Doe', age: 30 }
```

### 3. Using `Object.entries()` with the `employee` object

This part iterates over the `employee` object and logs each key-value pair.

```js
const employee = {
  id: 204,
  name: "sudhir",
  city: "badlapur",
};

Object.entries(employee).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
```

**Explanation**:

- `Object.entries(employee)` converts the object into an array of key-value pairs.
- `.forEach()` iterates over each pair and logs it in a formatted string.

The output will be:

```
id: 204
name: sudhir
city: badlapur
```

### 4. `Object.fromEntries()` to create an object from an array of key-value pairs

Here, `Object.fromEntries()` is used to construct an object from an array of key-value pairs, which is the reverse of `Object.entries()`.

```js
const videoEntries = [
  ["id", 24365],
  ["title", "video101"],
  ["size", "500MB"],
  ["status", "active"],
];

const video = Object.fromEntries(videoEntries);
console.log(video);
console.log(Object.entries(video));
```

**Explanation**:

- `Object.fromEntries(videoEntries)` creates an object from the `videoEntries` array.
- The result is logged to the console.

The output will be:

```
{
  id: 24365,
  title: 'video101',
  size: '500MB',
  status: 'active'
}
```

And `Object.entries(video)` will return the array of key-value pairs:

```
[
  ['id', 24365],
  ['title', 'video101'],
  ['size', '500MB'],
  ['status', 'active']
]
```

### Summary of Key Methods

- **`Object.entries(obj)`**: Converts an object into an array of key-value pairs.
- **`Object.fromEntries(array)`**: Converts an array of key-value pairs into an object.
- **`Object.keys(obj)`**: Returns an array of the object's keys.
- **`Object.values(obj)`**: Returns an array of the object's values.

You’ve demonstrated some effective uses of these methods for transforming and interacting with objects in JavaScript!

Your breakdown is spot-on, accurate, and covers the core mechanisms of working with key-value pairs in modern JavaScript. A few extra insights expand on what you've compiled:

### 1. `iterateObject()` & Choosing the Right Array Method

You rightly pointed out that `.map()` is an anti-pattern here because it creates a new unused array in memory. In addition to `.forEach()`, modern JavaScript clean-ups often use **array destructuring directly in the callback signature**:

```js
// Cleaner parameter handling
Object.entries(exampleObj).forEach(([key, value]) => {
  console.log(key, value);
});

```

### 2. Manual Object Creation vs. Native Standard

Your custom `createObjectFromKeyValuePairs` function is a great imperative demonstration of how key-value conversion works under the hood. In modern ES2019+ codebases, this helper function is completely replaced by the native **`Object.fromEntries()`** method you showed in section 4.

### 3. Key Method Comparison Summary

| Method                        | Input                 | Output                  | Common Use Case                                                 |
| ----------------------------- | --------------------- | ----------------------- | --------------------------------------------------------------- |
| `Object.entries(obj)`         | Object                | `[[key, value], ...]`   | Filtering or mapping over object properties using array methods |
| `Object.fromEntries(entries)` | `[[key, value], ...]` | Object                  | Reconstructing an object after performing array transformations |
| `Object.keys(obj)`            | Object                | `['key1', 'key2', ...]` | Checking property count or validating keys                      |
| `Object.values(obj)`          | Object                | `['val1', 'val2', ...]` | Summing numeric values or checking data existence               |

### Typical Workflow Pattern

A common real-world pattern is chaining these methods together to transform an object's values:

```js
const prices = { apple: 1.5, banana: 0.8, cherry: 2.5 };

// Apply 10% tax to all prices in one fluent chain
const pricesWithTax = Object.fromEntries(
  Object.entries(prices).map(([item, price]) => [item, price * 1.1])
);

```

# `entries.md`**&#x20;– JavaScript&#x20;**`Object.entries()`**&#x20;and&#x20;**`Object.fromEntries()`

Your notes correctly cover the core methods. For senior JavaScript interviews, it's useful to understand their behavior with filtering, duplicate keys, symbols, inherited properties, and real-world data transformations.

## **1.&#x20;**`Object.entries()`**&#x20;– Convert an object into key-value pairs**

`Object.entries()` returns an array containing the object's **own, enumerable, string-keyed properties**.

```javascript
const employee = {
  id: 204,
  name: "Sudhir",
  city: "Badlapur",
};

const entries = Object.entries(employee);

console.log(entries);
```

Output:

```javascript
[
  ["id", 204],
  ["name", "Sudhir"],
  ["city", "Badlapur"]
]
```

### **Iterate using destructuring**

```javascript
Object.entries(employee).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
```

Use `forEach()` when you only need to perform an action. Use `map()` when you need to transform each entry and create a new array.

## **2.&#x20;**`Object.fromEntries()`**&#x20;– Convert key-value pairs into an object**

Introduced in ES2019, `Object.fromEntries()` converts an iterable of key-value pairs into an object.

```javascript
const entries = [
  ["id", 101],
  ["name", "John"],
  ["age", 30],
];

const employee = Object.fromEntries(entries);

console.log(employee);
```

Output:

```javascript
{
  id: 101,
  name: "John",
  age: 30
}
```

## **3. Practical use cases**

### **Example 1: Transform object values**

Apply a 10% increase to product prices.

```javascript
const prices = {
  apple: 100,
  banana: 50,
  orange: 80,
};

const updatedPrices = Object.fromEntries(
  Object.entries(prices).map(([key, value]) => [
    key,
    value * 1.1,
  ])
);

console.log(updatedPrices);
```

Output:

```javascript
{
  apple: 110,
  banana: 55,
  orange: 88
}
```

### **Example 2: Filter object properties**

Suppose you want to remove inactive users from an object.

```javascript
const users = {
  user1: { name: "John", active: true },
  user2: { name: "David", active: false },
  user3: { name: "Sarah", active: true },
};

const activeUsers = Object.fromEntries(
  Object.entries(users).filter(([key, user]) => user.active)
);

console.log(activeUsers);
```

Output:

```javascript
{
  user1: { name: "John", active: true },
  user3: { name: "Sarah", active: true }
}
```

### **Example 3: Convert object values into uppercase**

```javascript
const employee = {
  name: "john",
  city: "pune",
  department: "engineering",
};

const result = Object.fromEntries(
  Object.entries(employee).map(([key, value]) => [
    key,
    value.toUpperCase(),
  ])
);

console.log(result);
```

Output:

```javascript
{
  name: "JOHN",
  city: "PUNE",
  department: "ENGINEERING"
}
```

This example assumes all values are strings.

### **Example 4: Convert an array into an object**

```javascript
const fruits = ["Apple", "Banana", "Orange"];

const result = Object.fromEntries(
  fruits.map((fruit, index) => [index, fruit])
);

console.log(result);
```

Output:

```javascript
{
  "0": "Apple",
  "1": "Banana",
  "2": "Orange"
}
```

## **4. Important interview edge cases**

### **A. Duplicate keys**

When duplicate keys are present, the last value wins.

```javascript
const entries = [
  ["name", "John"],
  ["age", 30],
  ["name", "David"],
];

console.log(Object.fromEntries(entries));
```

Output:

```javascript
{
  name: "David",
  age: 30
}
```

### **B. Symbol keys**

`Object.entries()` ignores symbol-keyed properties.

```javascript
const id = Symbol("id");

const user = {
  name: "John",
  [id]: 101,
};

console.log(Object.entries(user));
```

Output:

```javascript
[["name", "John"]]
```

However, `Object.fromEntries()` can create symbol-keyed properties:

```javascript
const id = Symbol("id");

const user = Object.fromEntries([
  ["name", "John"],
  [id, 101],
]);

console.log(user[id]); // 101
```

### **C. Inherited properties**

`Object.entries()` only returns own properties, not inherited ones.

```javascript
const parent = {
  role: "Developer",
};

const employee = Object.create(parent);

employee.name = "John";

console.log(Object.entries(employee));
```

Output:

```javascript
[["name", "John"]]
```

### **D. Non-enumerable properties**

Non-enumerable properties are excluded.

```javascript
const user = { name: "John" };

Object.defineProperty(user, "secret", {
  value: "12345",
  enumerable: false,
});

console.log(Object.entries(user));
```

Output:

```javascript
[["name", "John"]]
```

To retrieve all own string property names, including non-enumerable ones, use `Object.getOwnPropertyNames()`.

### **E. Object entries are shallow**

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune",
  },
};

const result = Object.fromEntries(Object.entries(user));

result.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

The nested object is still shared between the original and reconstructed objects.

## **5.&#x20;**`Object.keys()`**&#x20;vs&#x20;**`Object.values()`**&#x20;vs&#x20;**`Object.entries()`

| Method                 | Returns              | Example                           |
| ---------------------- | -------------------- | --------------------------------- |
| `Object.keys()`        | Property names       | `["name", "age"]`                 |
| `Object.values()`      | Property values      | `["John", 30]`                    |
| `Object.entries()`     | Key-value pairs      | `[["name", "John"], ["age", 30]]` |
| `Object.fromEntries()` | Reconstructed object | `{ name: "John", age: 30 }`       |

All three extraction methods return only own, enumerable, string-keyed properties.

## **6. Real-world React scenario**

**Scenario:** An API returns product information, and you need to display only products that are in stock.

```javascript
const products = {
  p1: { name: "Laptop", stock: 10 },
  p2: { name: "Mobile", stock: 0 },
  p3: { name: "Keyboard", stock: 5 },
};

const availableProducts = Object.fromEntries(
  Object.entries(products).filter(
    ([id, product]) => product.stock > 0
  )
);

console.log(availableProducts);
```

Output:

```javascript
{
  p1: { name: "Laptop", stock: 10 },
  p3: { name: "Keyboard", stock: 5 }
}
```

In React, this transformation can be performed before updating state or with `useMemo` when the calculation is expensive and depends on changing data.

```javascript
const availableProducts = useMemo(() => {
  return Object.fromEntries(
    Object.entries(products).filter(
      ([id, product]) => product.stock > 0
    )
  );
}, [products]);
```

## **7. Senior JavaScript interview questions**

**Interview practice**

10/10 revealed

1\. What is the difference between Object.entries() and Object.fromEntries()?

Object.entries() converts an object into an array of key-value pairs. Object.fromEntries() converts an iterable of key-value pairs into an object.

2\. Does Object.entries() return inherited properties?

No. It returns only own enumerable string-keyed properties.

3\. What happens when Object.fromEntries() receives duplicate keys?

The last occurrence wins because later entries overwrite earlier values.

4\. Can Object.fromEntries() create symbol properties?

Yes. It accepts symbol keys and creates symbol-keyed properties.

5\. Does Object.entries() include non-enumerable properties?

No. Use Object.getOwnPropertyNames() or Reflect.ownKeys() when you need non-enumerable properties.

6\. How would you filter an object based on its values?

Use Object.entries(), filter(), and Object.fromEntries() to filter entries and reconstruct the object.

7\. Does Object.fromEntries() perform a deep clone?

No. It creates a new outer object, but nested object references remain shared.

8\. Can Object.fromEntries() accept a Map?

Yes. Map is iterable and produces key-value pairs, so Object.fromEntries(new Map(...)) works.

9\. What happens if an entry does not contain exactly two elements?

The iterator result for each entry must itself be an object. Its first two indexed values are used as the key and value; malformed non-object entries cause a TypeError.

10\. What is the time complexity of Object.entries() and Object.fromEntries()?

Both are generally O(n) for n entries, excluding the cost of getters, iterators, and property-key conversions.

Hide all answers

## **8. Complexity analysis**

For an object containing `n` enumerable own properties:

| Operation                      | Typical time complexity |
| ------------------------------ | ----------------------- |
| `Object.entries(obj)`          | O(n)                    |
| `Object.keys(obj)`             | O(n)                    |
| `Object.values(obj)`           | O(n)                    |
| `Object.fromEntries(entries)`  | O(n)                    |
| Entries + filter + fromEntries | O(n)                    |
| Entries + map + fromEntries    | O(n)                    |

**Senior interview takeaway:** Remember the transformation pattern:

```javascript
const result = Object.fromEntries(
  Object.entries(obj)
    .filter(([key, value]) => condition)
    .map(([key, value]) => [key, transform(value)])
);
```

This is a useful pattern for filtering, transforming, and reconstructing JavaScript objects without directly mutating the original object.
