# Why does reference equality matter?

#### 23. Why does reference equality matter?

Primitives (strings, numbers, booleans) are compared by **value**. Objects, Arrays, and Functions are compared by **memory reference pointer**.

Two distinct objects with identical properties are not equal because they occupy different memory addresses. In frontend frameworks (like React), reference changes trigger re-renders, while unchanged references skip re-renders.

```javascript
const objA = { id: 1 };
const objB = { id: 1 };
const objC = objA;

console.log(objA === objB); // false (Different memory addresses)
console.log(objA === objC); // true  (Same memory address pointer)

```

---

