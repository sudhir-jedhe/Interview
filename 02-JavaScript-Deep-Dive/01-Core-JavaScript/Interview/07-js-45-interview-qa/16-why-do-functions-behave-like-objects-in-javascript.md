# Why do functions behave like objects in JavaScript?

#### 16. Why do functions behave like objects in JavaScript?

Functions in JavaScript are **First-Class Objects** (specifically, instances of the `Function` built-in object).

They inherit from `Function.prototype` and `Object.prototype`, meaning they can be assigned to variables, passed as arguments, returned from other functions, and have properties/methods dynamically attached to them.

```javascript
function greet() {
  return 'Hello';
}

// Attaching properties to a function object
greet.language = 'English';
greet.version = '1.0';

console.log(greet());         // Output: "Hello"
console.log(greet.language);  // Output: "English"
console.log(greet instanceof Object); // Output: true

```

---

