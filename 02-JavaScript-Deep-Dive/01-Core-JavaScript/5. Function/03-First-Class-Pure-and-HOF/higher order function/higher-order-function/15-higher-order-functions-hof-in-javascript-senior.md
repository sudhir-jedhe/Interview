# **Higher-Order Functions (HOF) in JavaScript – Senior Developer Interview Guide**

Your notes cover the fundamentals correctly. Let's refine them with some important interview-level distinctions, practical examples, execution flow, common mistakes, and coding exercises.

## **1. What is a Higher-Order Function?**

A **Higher-Order Function (HOF)** is a function that satisfies at least one condition:

1. Accepts another function as an argument.
2. Returns another function.

JavaScript supports this because functions are **first-class citizens**.

```javascript
function execute(callback) {
  return callback();
}

function greet() {
  return "Hello JavaScript";
}

console.log(execute(greet));
```

Output:

```plaintext
Hello JavaScript
```

Execution flow:

1. `greet` is passed as a callback.
2. `execute` receives the function.
3. `callback()` executes `greet`.
4. The result is returned.

**Important:** Passing `greet` and passing `greet()` are different.

```javascript
execute(greet);   // Passes the function
execute(greet()); // Passes the result of calling the function
```

## **2. HOF vs First-Class Functions**

| First-class functions             | Higher-order functions               |
| --------------------------------- | ------------------------------------ |
| A JavaScript language capability  | A function pattern                   |
| Functions behave like values      | Functions accept or return functions |
| Can assign functions to variables | Can accept callbacks                 |
| Can return functions              | Can create functions dynamically     |

Example of first-class functions:

```javascript
const greet = () => "Hello";

const anotherFunction = greet;

console.log(anotherFunction());
```

Example of a higher-order function:

```javascript
function execute(callback) {
  return callback();
}
```

Remember: First-class functions make higher-order functions possible.

## **3. HOF Returning a Function – Closures**

This is one of the most important interview concepts.

```javascript
function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));
```

Output:

```plaintext
10
15
```

**Execution flow:**

```plaintext

multiplier(2)
      |
      v
Returns inner function
      |
      v
double = inner function
      |
      v
double(5)
      |
      v
5 * 2 = 10

```

Why does the inner function remember `factor`?

Because of **closures**. The returned function retains access to the lexical environment where it was created.

Real-world applications:

- Configurable API clients.
- Reusable validation functions.
- Permission checks.
- Logging utilities.
- Debounce and throttle implementations.

## **4. Array Methods Are HOFs**

JavaScript array methods accept callback functions.

### **map()**

Transforms every element and returns a new array.

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(result);
```

Output: `[2, 4, 6]`

### **filter()**

Returns elements that satisfy a condition.

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.filter(num => num % 2 === 0);

console.log(result);
```

Output: `[2, 4]`

### **reduce()**

Combines elements into a single accumulated result.

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.reduce(
  (acc, num) => acc + num,
  0
);

console.log(result);
```

Output: `10`

### **Real-world example: E-commerce cart**

```javascript
const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 1 }
];

const total = cart.reduce((acc, item) => {
  return acc + item.price * item.quantity;
}, 0);

console.log(total);
```

Output:

```plaintext
54000
```

## **5. Function Composition**

Function composition combines smaller functions to create a larger operation.

Your original `compose` implementation works as a left-to-right pipeline, but conventional mathematical `compose` applies functions from right to left.

**Left-to-right: **`pipe()`

```javascript
const pipe = (...functions) => {
  return initialValue =>
    functions.reduce(
      (value, fn) => fn(value),
      initialValue
    );
};

const increment = num => num + 1;
const square = num => num * num;

const result = pipe(increment, square)(3);

console.log(result); // 16
```

**Right-to-left: **`compose()`

```javascript
const compose = (...functions) => {
  return initialValue =>
    functions.reduceRight(
      (value, fn) => fn(value),
      initialValue
    );
};

const increment = num => num + 1;
const square = num => num * num;

const result = compose(square, increment)(3);

console.log(result); // 16
```

Both calculate:

\\[ (3+1)^2=16 \\]

## **6. HOF in React**

### **Example 1: Event handler factory**

```javascript
function UserList() {
  const createClickHandler = (id) => {
    return () => {
      console.log("Clicked user:", id);
    };
  };

  return (
    <>
      <button onClick={createClickHandler(101)}>
        Edit User 101
      </button>

      <button onClick={createClickHandler(102)}>
        Edit User 102
      </button>
    </>
  );
}
```

Here, `createClickHandler` returns a function.

React receives the returned function and executes it when the user clicks.

**Interview distinction:**

```javascript
<button onClick={handleClick}>
  Click
</button>
```

Passes a function reference.

```javascript
<button onClick={handleClick()}>
  Click
</button>
```

Calls the function during rendering and passes its return value. This is usually incorrect for event handlers unless the function intentionally returns another function.

### **Example 2: Higher-Order Component**

```javascript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <h2>Access Denied</h2>;
    }

    return <Component {...props} />;
  };
}

function Dashboard() {
  return <h1>Dashboard</h1>;
}

const SecureDashboard = withAuth(Dashboard);
```

A Higher-Order Component (HOC) is a React-specific pattern that accepts a component and returns an enhanced component.

### **Example 3: React.memo**

```javascript
const UserCard = React.memo(function UserCard({ user }) {
  return <h2>{user.name}</h2>;
});
```

`React.memo` accepts a component and returns a memoized component. It is commonly described as a HOC.

It can skip rendering when its props are unchanged according to its comparison behavior.

### **Example 4: Redux middleware**

```javascript
const loggerMiddleware = store => next => action => {
  console.log("Action:", action.type);

  const result = next(action);

  console.log("Updated state:", store.getState());

  return result;
};
```

This is a chain of higher-order functions:

- First function receives `store`.
- Second function receives `next`.
- Third function receives `action`.

This is also an example of currying.

## **7. Important corrections for senior interviews**

| Example        | Is it a HOF?       | Reason                                                                                                          |
| -------------- | ------------------ | --------------------------------------------------------------------------------------------------------------- |
| `map()`        | Yes                | Accepts a callback                                                                                              |
| `filter()`     | Yes                | Accepts a callback                                                                                              |
| `reduce()`     | Yes                | Accepts a callback                                                                                              |
| `setTimeout()` | Yes                | Accepts a callback                                                                                              |
| `React.memo()` | Yes                | Accepts and returns a component                                                                                 |
| `withAuth()`   | Yes                | Accepts and returns a component                                                                                 |
| `multiplier()` | Yes                | Returns a function                                                                                              |
| `useState()`   | No, not inherently | It returns a state value and setter, not a function that accepts or returns a function as its defining behavior |
| `useEffect()`  | Yes                | Accepts a callback function                                                                                     |
| Custom hooks   | Not necessarily    | They are HOFs only if they accept or return functions                                                           |

A useful distinction: **Not every function that returns an object containing a function is automatically a HOF.** The defining behavior must be accepting a function or returning a function.

