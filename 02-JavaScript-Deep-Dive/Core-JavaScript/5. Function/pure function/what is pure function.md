***what is pure function.md***

Pure functions are a fundamental concept in functional programming. They make code more predictable, easier to test, and easier to debug. Let’s analyze the differences between **pure** and **impure** functions with examples:

---

### **Impure Function**

An impure function has one or more of the following characteristics:

1. **Mutates External State**: Modifies variables or data structures outside its own scope.
2. **Relies on External State**: Depends on variables or states that are not passed explicitly as arguments.
3. **Produces Side Effects**: Performs actions like logging, writing to files, or making network requests.

#### Example

```javascript
let numberArray = [];
const impureAddNumber = (number) => numberArray.push(number);

console.log(impureAddNumber(6)); // Returns 1 (new array length)
console.log(numberArray);        // Mutated: [6]
```

- **Issue**: The function alters `numberArray`, which is defined outside its scope.
- **Unpredictability**: The outcome depends on the state of `numberArray` at the time of function execution.

---

### **Pure Function**

A pure function adheres to the following rules:

1. **Deterministic**: Given the same input, always returns the same output.
2. **No Side Effects**: Does not modify external state or interact with external systems.
3. **Immutable**: Creates new data structures rather than modifying existing ones.

#### Example

```javascript
const pureAddNumber = (number) => (argNumberArray) =>
  argNumberArray.concat([number]);

let numberArray = [6];

console.log(pureAddNumber(7)(numberArray)); // Returns [6, 7]
console.log(numberArray);                   // Remains [6]
```

- **Benefits**:
  - **Immutability**: `numberArray` is not altered.
  - **Predictability**: The function output depends only on its input.

---

### **Why Favor Pure Functions?**

1. **Simplified Testing**:
   - Testing pure functions requires no setup of external states.
   - Example:

     ```javascript
     const result = pureAddNumber(5)([1, 2, 3]);
     console.log(result); // [1, 2, 3, 5]
     ```

2. **Avoids Bugs**:
   - Impure functions that modify shared states can introduce subtle bugs.
   - Example:

     ```javascript
     let sharedState = [1, 2];
     const impureFunction = (num) => sharedState.push(num);
     impureFunction(3);
     console.log(sharedState); // Modified: [1, 2, 3]
     ```

3. **Easier Debugging**:
   - Outputs of pure functions depend only on their inputs, making them predictable.

4. **Parallel Execution**:
   - Pure functions do not rely on shared states, enabling safe parallel or concurrent execution.

---

### **ES6 and Immutability**

Modern JavaScript encourages immutability through features like:

1. **`const`**: Ensures variables do not get reassigned.
2. **Array Methods**: Methods like `concat`, `map`, and `filter` return new arrays instead of modifying existing ones.

#### Example

```javascript
const originalArray = [1, 2, 3];
const newArray = originalArray.concat(4);

console.log(originalArray); // [1, 2, 3]
console.log(newArray);      // [1, 2, 3, 4]
```

---

### **Conclusion**

- **Impure Functions**: Risky due to side effects and reliance on external states.
- **Pure Functions**: Reliable, predictable, and easier to work with.
- **Immutability**: Helps maintain functional programming principles and avoid unintended state changes.

By embracing pure functions and immutability, you write cleaner, more maintainable, and less error-prone code.

# Pure Function in JavaScript & React

A **Pure Function** is a function that:

```text
✅ Always returns the same output for the same input

✅ Has no side effects

✅ Does not modify external state
```

Pure-function concepts are frequently discussed in frontend training material because modern frameworks encourage predictable, reusable logic rather than directly manipulating the DOM or external state. [\[SLF - Mast...Recording \| Video\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/_layouts/15/viewer.aspx?sourcedoc={8fa5e82a-6df6-4e29-ad05-0c2dfad058ed})

***

# Rule 1: Same Input → Same Output

### Pure Function

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(2, 3));
console.log(add(2, 3));
```

Output:

```text
5
5
```

Always:

```javascript
add(2, 3)
```

returns:

```text
5
```

***

# Rule 2: No Side Effects

### Pure

```javascript
function double(num) {
  return num * 2;
}
```

Doesn't change anything outside.

***

### Impure

```javascript
let count = 0;

function increment() {

  count++;

  return count;
}
```

Output:

```text
1
2
3
```

Same call:

```javascript
increment()
```

returns different values.

Not pure ❌

***

# Example: Array Mutation

## Impure Function

```javascript
const users = [];

function addUser(user) {

  users.push(user);

}
```

Problem:

```text
Modifies external array
```

Not pure.

***

## Pure Function

```javascript
function addUser(users, user) {

  return [
    ...users,
    user
  ];
}
```

Input:

```javascript
["Sudhir"]
```

Output:

```javascript
["Sudhir", "John"]
```

Original array unchanged ✅

***

# Pure Functions in React

React strongly encourages immutable updates and predictable state handling.

## Bad (Mutating State)

```jsx
function addItem() {

  items.push({
    id: 1
  });

  setItems(items);
}
```

Mutating data directly.

***

## Good (Pure Update)

```jsx
function addItem() {

  setItems(prev => [

    ...prev,

    { id: 1 }

  ]);
}
```

Creates new state.

More predictable.

***

# Reducer Example

A Redux reducer must be pure.

## Good

```javascript
function reducer(
  state,
  action
) {

  switch(action.type) {

    case "ADD":

      return {

        ...state,

        count:
          state.count + 1
      };

    default:

      return state;
  }
}
```

Pure ✅

***

## Bad

```javascript
function reducer(
  state,
  action
) {

  state.count++;

  return state;
}
```

Mutates state ❌

***

# Common Pure Function Examples

## Calculate Discount

```javascript
function discount(
  price,
  percent
) {

  return (
    price -
    (price * percent / 100)
  );
}
```

***

## Tax Calculation

```javascript
function tax(
  amount,
  rate
) {

  return amount * rate;
}
```

***

## Cart Total

```javascript
function getTotal(items){

  return items.reduce(
    (sum,item)=>
      sum + item.price,
    0
  );
}
```

***

# Common Impure Functions

## Random Numbers

```javascript
function getRandom() {

  return Math.random();

}
```

Different output every time.

Impure ❌

***

## Current Time

```javascript
function getTime() {

  return Date.now();

}
```

Different output.

Impure ❌

***

## Network Calls

```javascript
function fetchUsers() {

  return fetch("/api/users");

}
```

Side effect.

Impure ❌

***

# Why Are Pure Functions Important?

```text
✅ Easier Testing

✅ Predictable Behavior

✅ Easier Debugging

✅ Better Performance

✅ Works Well With React

✅ Works Well With Redux
```

***

# Interview Questions

### What is a Pure Function?

A function that:

```text
Returns same output
for same input

and

Has no side effects
```

***

### What is a Side Effect?

```text
Modifying external variable

Updating DOM

Changing state

API Call

Writing file

Console logging
```

***

### Is Math.random() Pure?

❌ No

***

### Is Date.now() Pure?

❌ No

***

### Is Redux Reducer Pure?

✅ Must be pure

***

### Why Does React Prefer Pure Functions?

Because pure functions are:

```text
Predictable
Reusable
Easy to test
Easy to optimize
```

***

# Senior React Interview Answer

> A pure function is a function that always returns the same result for the same inputs and does not cause side effects such as mutating external variables, modifying the DOM, making API calls, or updating global state. Pure functions are fundamental to React and Redux because they make applications predictable, easier to test, and easier to optimise. Common examples include calculation functions, array transformations using `map`, `filter`, and `reduce`, and Redux reducers that return new state instead of mutating existing state.

# Pure Functions in React

A **pure function** is a function that:

```text
✅ Returns the same output for the same input
✅ Has no side effects
✅ Does not modify external variables or state
```

Pure, predictable logic is encouraged in modern frontend frameworks because it makes applications easier to reason about and maintain.

***

# React Example 1: Pure Utility Function

## Pure Function

```javascript
function calculateDiscount(
  price,
  percentage
) {
  return price - (price * percentage) / 100;
}

console.log(
  calculateDiscount(1000, 10)
);
```

Output:

```text
900
```

Same input:

```javascript
calculateDiscount(1000, 10)
```

Always returns:

```text
900
```

***

# React Example 2: Pure Component

```jsx
function UserCard({
  name,
  role
}) {

  return (
    <div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}
```

This component is pure because:

```text
Same props
↓
Same UI
```

***

# React Example 3: Cart Total

```jsx
function calculateTotal(items) {

  return items.reduce(
    (sum, item) =>
      sum + item.price,
    0
  );
}

function Cart() {

  const items = [
    { price: 100 },
    { price: 200 },
    { price: 300 }
  ];

  const total =
    calculateTotal(items);

  return (
    <h2>
      Total: ₹{total}
    </h2>
  );
}
```

Output:

```text
Total: ₹600
```

***

# React Example 4: Pure State Update

## Bad (Impure)

```javascript
items.push(newItem);

setItems(items);
```

Mutates existing array.

***

## Good (Pure)

```javascript
setItems(prev => [
  ...prev,
  newItem
]);
```

Creates a new array.

***

# Benefits of Pure Functions in React

## 1. Easier Testing

```javascript
function add(a, b) {
  return a + b;
}
```

Test:

```javascript
expect(add(2, 3))
  .toBe(5);
```

No mocks needed.

***

## 2. Predictable Behaviour

```text
Input
↓
Function
↓
Output
```

No hidden changes.

***

## 3. Better Performance

Works well with:

```text
React.memo
useMemo
useCallback
```

because React can safely compare values and skip unnecessary work.

***

## 4. Easier Debugging

Pure functions don't modify:

```text
Global Variables
DOM
Props
Redux State
```

which reduces bugs.

***

## 5. Better State Management

Redux reducers are expected to be pure functions.

```javascript
function reducer(
  state,
  action
) {

  switch(action.type) {

    case "ADD":
      return {
        ...state,
        count:
          state.count + 1
      };

    default:
      return state;
  }
}
```

***

# Common Pure Function Interview Questions

### Q1. What is a Pure Function?

**Answer:**

A function that always returns the same output for the same input and has no side effects.

***

### Q2. What is a Side Effect?

Examples:

```text
❌ API Call
❌ DOM Manipulation
❌ Updating Global Variables
❌ Writing to Local Storage
❌ Mutating Arrays/Objects
```

***

### Q3. Is `Math.random()` a Pure Function?

```javascript
Math.random()
```

❌ No

Reason:

```text
Different output every call
```

***

### Q4. Is `Date.now()` a Pure Function?

```javascript
Date.now()
```

❌ No

Reason:

```text
Returns different value each time
```

***

### Q5. Are Redux Reducers Pure?

✅ Yes

Reducers should:

```text
Return new state
Never mutate existing state
```

***

### Q6. Why Does React Prefer Pure Functions?

Because they are:

```text
✅ Predictable
✅ Testable
✅ Reusable
✅ Easy to Memoize
✅ Easy to Debug
```

***

### Q7. Difference Between Pure and Impure Functions?

#### Pure

```javascript
function add(a, b) {
  return a + b;
}
```

#### Impure

```javascript
let count = 0;

function increment() {
  count++;
  return count;
}
```

***

### Q8. Can a Function That Mutates an Array Be Pure?

```javascript
arr.push(10);
```

❌ No

Mutation creates side effects.

Use:

```javascript
return [...arr, 10];
```

✅ Pure

***

# Senior React Interview Answer

> A pure function always returns the same result for the same inputs and does not produce side effects. React encourages pure functions because they are easier to test, debug, optimise, and reason about. Pure functions work particularly well with React's rendering model, Redux reducers, `React.memo`, `useMemo`, and immutable state updates. In production React applications, keeping business logic pure leads to more maintainable and predictable code.

*****************

# **Pure Functions in JavaScript and React – Complete Interview Explanation**

Your notes cover the important concepts correctly. However, there are a few technical distinctions worth understanding for a senior React interview.

The most important distinction is:

**A pure function is not simply a function that does not modify an array or object. It must also produce the same result for the same inputs and have no observable side effects.**

Let's consolidate the concepts and explore practical examples.

## **1. What is a pure function?**

A pure function follows two main rules:

1. **Deterministic:** Given the same inputs, it always returns the same output.
2. **No side effects:** It does not modify external state or cause observable changes outside the function.

Example:

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20)); // 30
console.log(add(10, 20)); // 30
```

The result depends only on the arguments.

## **Pure function**

**Input: (10, 20)**

**add(10, 20)**

**Output: 30**

Same input always produces the same output, without external changes.

## **2. Pure function vs impure function**

### **Example A: Pure function**

```javascript
function calculateSalary(basicSalary, bonus) {
  return basicSalary + bonus;
}

console.log(calculateSalary(50000, 5000)); // 55000
console.log(calculateSalary(50000, 5000)); // 55000
```

### **Example B: Impure function – external variable**

```javascript
let salary = 50000;

function calculateSalary(bonus) {
  salary = salary + bonus;

  return salary;
}

console.log(calculateSalary(5000)); // 55000
console.log(calculateSalary(5000)); // 60000
```

Why is it impure?

- It reads an external variable.
- It modifies an external variable.
- The same argument produces different results depending on previous calls.

### **Comparison**

| Pure function                    | Impure function                     |
| -------------------------------- | ----------------------------------- |
| Same inputs produce same outputs | Output can depend on external state |
| No observable side effects       | Can produce side effects            |
| Does not mutate external data    | May mutate external data            |
| Easy to test independently       | May require mocks or setup          |
| Predictable                      | Can be harder to reason about       |

## **3. Array mutation: Important interview example**

### **Impure function**

```javascript
const users = ["Sudhir", "John"];

function addUser(user) {
  users.push(user);

  return users;
}

console.log(addUser("David"));
console.log(users);
```

Output:

```plaintext
["Sudhir", "John", "David"]
["Sudhir", "John", "David"]
```

The function modifies an external array.

### **Pure function**

```javascript
function addUser(users, user) {
  return [...users, user];
}

const originalUsers = ["Sudhir", "John"];

const updatedUsers = addUser(originalUsers, "David");

console.log(originalUsers);
// ["Sudhir", "John"]

console.log(updatedUsers);
// ["Sudhir", "John", "David"]
```

The function creates a new array without modifying the original.

**Important correction:** Mutation is not automatically impure in every possible situation. A function can mutate a locally created object without producing an externally observable side effect. What matters is whether the function changes something observable outside its own computation.

For example:

```javascript
function createUser(name) {
  const user = {};

  user.name = name;

  return user;
}
```

This function is pure. The local object is mutated during construction, but no external data is changed.

## **4. Important:&#x20;**`const`**&#x20;does not make objects immutable**

This is a common JavaScript interview trap.

```javascript
const user = {
  name: "Sudhir"
};

user.name = "John"; // Allowed

console.log(user);
```

Output:

```javascript
{
  name: "John"
}
```

`const` prevents reassignment of the variable binding. It does not prevent mutation of the object.

```javascript
const user = { name: "Sudhir" };

// Not allowed:
// user = { name: "John" };

// Allowed:
user.name = "John";
```

For immutable-style updates:

```javascript
const updatedUser = {
  ...user,
  name: "David"
};
```

Remember that spread syntax creates a shallow copy, not a deep copy.

## **5. Pure functions in React**

React expects components and rendering logic to behave like pure calculations.

Conceptually:

```plaintext
Props + State
      |
      v
Component Function
      |
      v
React Elements (UI)
```

Given the same props and state, a component should return the same UI and should not cause side effects during rendering.

### **Example: Pure React component**

```javascript
function UserCard({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}
```

Same props produce the same UI.

### **Example: Impure React component**

```javascript
let renderCount = 0;

function UserCard({ name }) {
  renderCount++;

  return <h2>{name}</h2>;
}
```

Why is this problematic?

- It modifies an external variable during rendering.
- React may render a component more than once.
- Concurrent rendering may restart or abandon render work.
- Strict Mode can expose unexpected side effects during development.

The `renderCount` variable therefore cannot reliably represent committed renders.

## **6. React state updates: Mutation vs immutability**

This is especially important for senior React developers.

### **Bad approach: Mutating state**

```javascript
function ProductList() {
  const [items, setItems] = useState([
    { id: 1, name: "Laptop" }
  ]);

  function addItem() {
    items.push({
      id: 2,
      name: "Mobile"
    });

    setItems(items);
  }

  return (
    <button onClick={addItem}>
      Add Product
    </button>
  );
}
```

Problems:

- Existing state is mutated.
- The same array reference is passed to `setItems`.
- React may bail out because the new state is `Object.is`-equal to the current state.
- Other code holding the original array reference sees unexpected changes.

### **Good approach: Immutable update**

```javascript
function ProductList() {
  const [items, setItems] = useState([
    { id: 1, name: "Laptop" }
  ]);

  function addItem() {
    setItems((previousItems) => [
      ...previousItems,
      {
        id: 2,
        name: "Mobile"
      }
    ]);
  }

  return (
    <button onClick={addItem}>
      Add Product
    </button>
  );
}
```

Benefits:

- Creates a new array.
- Preserves previous state.
- Makes state changes predictable.
- Works well with React's reference-based optimizations.

## **7. Pure functions in Redux reducers**

A Redux reducer is expected to be a pure function.

It receives:

- Previous state.
- An action.

It returns the next state.

### **Correct reducer**

```javascript
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        count: state.count + 1
      };

    case "DECREMENT":
      return {
        ...state,
        count: state.count - 1
      };

    default:
      return state;
  }
}
```

### **Incorrect reducer**

```javascript
function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      state.count++;

      return state;

    default:
      return state;
  }
}
```

The second reducer mutates the existing state.

**Senior-level nuance:** Redux Toolkit uses Immer internally, so you can write mutation-looking code inside its `createSlice` reducers:

```javascript
const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment(state) {
      state.count++;
    }
  }
});
```

This is safe because Immer tracks the changes and produces an immutable next state. It is not equivalent to directly mutating Redux state in a normal reducer.

## **8. Common JavaScript functions: Pure or impure?**

This is a frequently asked interview question.

| Function                     | Pure or impure?                                | Reason                                                    |
| ---------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| `Math.random()`              | Impure                                         | Depends on changing random state                          |
| `Date.now()`                 | Impure                                         | Depends on current time                                   |
| `JSON.parse()`               | Pure for a given valid input                   | Does not cause external side effects                      |
| `JSON.stringify()`           | Generally pure for ordinary data               | Serialization can invoke user-defined `toJSON` or getters |
| `Array.map()`                | Depends on callback                            | Callback may cause side effects                           |
| `Array.filter()`             | Depends on callback                            | Callback may cause side effects                           |
| `Array.reduce()`             | Depends on callback                            | Callback may mutate external state                        |
| `Array.push()`               | Impure when modifying shared array             | Mutates the array                                         |
| `Array.concat()`             | Pure for ordinary arrays and values            | Creates a new array                                       |
| `console.log()`              | Impure                                         | Produces an observable side effect                        |
| `fetch()`                    | Impure                                         | Performs network communication                            |
| `localStorage.setItem()`     | Impure                                         | Modifies browser storage                                  |
| `calculateTax(amount, rate)` | Pure if calculation has no hidden dependencies | Depends only on arguments                                 |

### **Important trick:&#x20;**`map()`**&#x20;is not automatically pure**

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((number) => number * 2);
```

This is a pure transformation.

But:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((number) => {
  console.log(number);

  return number * 2;
});
```

This callback produces a side effect through `console.log()`.

The array method itself does not guarantee purity. The callback matters.

## **9. Are API calls always impure?**

Yes, an ordinary network request is a side effect.

But you can separate pure business logic from impure operations.

```javascript
// Impure: communicates with an external system.
async function fetchProducts() {
  const response = await fetch("/api/products");

  return response.json();
}

// Pure: transforms the provided data.
function getExpensiveProducts(products) {
  return products.filter((product) => product.price > 10000);
}
```

This separation is valuable in real-world React applications:

```plaintext
API Service
    |
    v
Fetch Data (Impure)
    |
    v
Business Logic (Pure)
    |
    v
React Component
    |
    v
UI
```

This makes business logic easier to test without making actual network requests.

## **10. Pure functions and React memoization**

Pure functions are particularly useful for performance optimization.

Consider:

```javascript
function calculateTotal(items) {
  return items.reduce(
    (total, item) => total + item.price,
    0
  );
}
```

This is a pure calculation.

Inside React:

```javascript
function Cart({ items }) {
  const total = useMemo(() => {
    return calculateTotal(items);
  }, [items]);

  return <h2>Total: ₹{total}</h2>;
}
```

Why is this useful?

- `calculateTotal` has no external dependencies.
- It is easy to test independently.
- React can reuse the memoized result when dependencies are unchanged.

However, remember:

- Pure functions are not automatically memoized.
- `useMemo` is a performance optimization, not a guarantee.
- If `items` is mutated without changing its reference, the dependency comparison may not detect the change.

## **11. Senior-level interview questions**

**Q1. Can a function be pure if it modifies a local variable?**

Yes. Local mutation is acceptable if it does not produce an externally observable side effect and the function remains deterministic.

**Q2. Can a function be pure if it returns an object?**

Yes. Returning a newly created object is perfectly valid.

```javascript
function createUser(name) {
  return { name };
}
```

**Q3. Can a function that uses a global constant be pure?**

Yes, if the global value is immutable and does not change during execution.

```javascript
const TAX_RATE = 0.18;

function calculateTax(amount) {
  return amount * TAX_RATE;
}
```

**Q4. Is a function that reads&#x20;**`window.innerWidth`**&#x20;pure?**

No. Its output depends on external browser state.

**Q5. Is a function that updates React state pure?**

No. Calling a state setter schedules an external state update. Keep such operations in event handlers, effects, or other appropriate event-driven logic rather than during rendering.

**Q6. Why are pure React components important for concurrent rendering?**

React may render components more than once, restart work, or abandon an unfinished render. Pure rendering ensures these attempts do not produce unwanted side effects.

**Q7. Can an impure function be used in a React application?**

Absolutely. API calls, event handlers, effects, and storage operations are necessary. The important thing is to keep side effects outside rendering and separate them from pure business logic where practical.

**Q8. Does immutability guarantee better performance?**

No. Immutability makes change detection and reference comparisons easier, but copying very large structures can have costs. Structural sharing and appropriate state design help.

## **12. Practical coding interview exercises**

Try these without looking at the solutions.

**Exercise 1. Make this function pure without modifying the original array.**

const numbers = [1, 2, 3];\
\
function addNumber(number) {\
&#x20; numbers.push(number);\
&#x20; return numbers;\
}

**Hint**

Pass the array as an argument and return a new array.

Hide hint

**Exercise 2. Convert this impure function into a pure function.**

let taxRate = 0.18;\
\
function calculateTax(amount) {\
&#x20; return amount \* taxRate;\
}

**Hint**

Pass taxRate explicitly as an argument.

Hide hint

**Exercise 3. Is this function pure? Explain why or why not.**

function getUser(name) {\
&#x20; return {\
&#x20;   name: name,\
&#x20;   createdAt: Date.now()\
&#x20; };\
}

**Hint**

Consider whether the same input always produces the same output.

Hide hint

**Exercise 4. Fix the reducer so that it does not mutate state.**

function reducer(state, action) {\
&#x20; if (action.type === 'ADD') {\
&#x20;   state.items.push(action.payload);\
&#x20;   return state;\
&#x20; }\
&#x20; return state;\
}

**Hint**

Return a new object and a new items array.

Hide hint

**Exercise 5. Is this function pure even though it modifies a variable?**

function calculateTotal(items) {\
&#x20; let total = 0;\
\
&#x20; for (const item of items) {\
&#x20;   total += item.price;\
&#x20; }\
\
&#x20; return total;\
}

**Hint**

Is total visible outside the function? Does the function mutate items?

Hide hint

## **13. Best senior interview answer**

> A pure function is a deterministic function that returns the same output for the same inputs and does not produce observable side effects. It does not modify external state, perform network requests, manipulate the DOM, or depend on changing external values.
>
> In React, pure rendering and immutable state updates are important because React can render components multiple times, compare references, and schedule or restart rendering work. Pure functions are also commonly used in business logic, Redux reducers, selectors, and calculations. They make applications predictable, testable, maintainable, and easier to optimize.

**One important distinction to remember:** Pure functions are a programming principle; immutability is a useful technique that helps preserve that principle. They are related, but they are not the same thing.
