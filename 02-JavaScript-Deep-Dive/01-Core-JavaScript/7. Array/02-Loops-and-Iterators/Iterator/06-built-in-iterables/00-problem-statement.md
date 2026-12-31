# Built-in Iterables

JavaScript Iterables

An **Iterable** in JavaScript is any object that defines its iteration behavior—meaning it allows its values to be looped over using constructs like `for...of`, the spread operator (`...`), or destructuring.

For an object to be an iterable, it must implement the **Iterable Protocol** by having a method with the key `[Symbol.iterator]`.

---

## 1. Built-in Iterables

JavaScript includes several built-in objects that implement the iterable protocol by default:

* **Arrays**
* **Strings**
* **Maps**
* **Sets**
* **TypedArrays**
* **`arguments` object**
* **NodeList** *(in browser environments)*

```javascript
// Example 1: Iterating over an Array
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit); // Output: "apple", "banana", "cherry"
}

// Example 2: Iterating over a String
const str = "JS";
for (const char of str) {
  console.log(char); // Output: "J", "S"
}

// Example 3: Iterating over a Map
const map = new Map([["a", 1], ["b", 2]]);
for (const [key, value] of map) {
  console.log(`${key}: ${value}`); // Output: "a: 1", "b: 2"
}

```

---

## 2. The Iteration Protocols

The iterable mechanism works through two complementary protocols:

### A. The Iterable Protocol

An object is an **Iterable** if it has a property with the `Symbol.iterator` key—a function that returns an **Iterator** object.

### B. The Iterator Protocol

An object is an **Iterator** if it implements a `.next()` method that returns an object with two properties:

* `value`: The current iteration value.
* `done`: A boolean (`true` if iteration is complete, `false` otherwise).

```javascript
// Manually calling the iterator of an array
const numbers = [10, 20];
const iterator = numbers[Symbol.iterator]();

console.log(iterator.next()); // Output: { value: 10, done: false }
console.log(iterator.next()); // Output: { value: 20, done: false }
console.log(iterator.next()); // Output: { value: undefined, done: true }

```

---

## 3. Creating Custom Iterables

You can make any plain JavaScript object iterable by adding a `[Symbol.iterator]` method to it.

