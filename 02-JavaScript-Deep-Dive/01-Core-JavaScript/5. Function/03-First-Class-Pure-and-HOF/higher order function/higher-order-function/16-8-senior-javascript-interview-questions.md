# **8. Senior JavaScript Interview Questions**

### **Q1. Is a callback always a higher-order function?**

No. A callback is a function passed to another function. The function receiving it is the higher-order function.

### **Q2. Is every HOF a closure?**

No. A HOF can accept a callback without creating a closure.

```javascript
function execute(fn) {
  return fn();
}
```

This is a HOF, but it does not necessarily create a closure.

### **Q3. What is the difference between currying and HOF?**

- HOF: Accepts or returns functions.
- Currying: Transforms a function with multiple arguments into a sequence of functions, each typically accepting one argument.

```javascript
const add = a => b => a + b;

console.log(add(10)(20)); // 30
```

Currying is implemented using higher-order functions.

### **Q4. Why use HOFs in React?**

- Reusable event handlers.
- Component enhancement.
- Middleware.
- Functional composition.
- Reusable callback logic.
- Separation of concerns.

### **Q5. Can a HOF return multiple functions?**

Yes. It can return an object containing multiple functions or an array of functions.

```javascript
function createCounter() {
  let count = 0;

  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getValue());  // 1
```

