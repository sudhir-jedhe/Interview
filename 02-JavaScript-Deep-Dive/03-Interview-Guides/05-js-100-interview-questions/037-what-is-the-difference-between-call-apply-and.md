# Question 37: What is the difference between call(), apply(), and bind() in JavaScript?

### Question 37: What is the difference between `call()`, `apply()`, and `bind()` in JavaScript?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `call()` and `apply()` invoke a function immediately with an explicit `this` value (`call` takes individual arguments; `apply` takes an array-like list), while `bind()` returns a new function with `this` and optional leading arguments permanently bound.
- **Detailed Explanation:**
- **`fn.call(thisArg, arg1, arg2)`:** Immediate execution, comma-separated arguments.
- **`fn.apply(thisArg, [arg1, arg2])`:** Immediate execution, array/array-like argument list.
- **`const bound = fn.bind(thisArg, arg1)`:** Deferred execution; returns a reusable bound function.

- **Example:**

```javascript
function greet(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}
const person = { name: "Ada" };

console.log(greet.call(person, "Hello", "!")); // "Hello, Ada!"
console.log(greet.apply(person, ["Hi", "."])); // "Hi, Ada."
const sayHey = greet.bind(person, "Hey");
console.log(sayHey("?")); // "Hey, Ada?"
```

- **Important Nuance:** If a bound function is called with `new`, the bound `thisArg` is ignored in favor of the newly constructed instance, though pre-bound arguments still apply.

---

