***when to use.md***

In JavaScript, `call()`, `apply()`, and `bind()` are methods that allow you to control the context (`this`) in which a function is executed. These methods are very useful in certain scenarios when you need to call or invoke a function with a specific context or pass arguments to a function. Here’s when and how to use each of them.

### 1. **`call()`**

**Definition**:

- `call()` allows you to invoke a function with a specified `this` value and arguments provided individually.
- The syntax is `function.call(thisArg, arg1, arg2, ...)`.

**When to use**:

- Use `call()` when you want to call a function and immediately invoke it with a specific `this` value.
- It’s useful when you need to pass parameters to a function directly and want to control the `this` context.

**Example**:

```javascript
function greet(name) {
  console.log(`Hello, ${name}. My name is ${this.name}`);
}

const person = { name: 'John' };
greet.call(person, 'Alice');  // Output: Hello, Alice. My name is John
```

**Use case scenario**:

- You have a generic function, but you want to change the `this` context when calling the function without invoking it right away.
- You need to invoke a function with specific arguments and a specific context.

---

### 2. **`apply()`**

**Definition**:

- `apply()` is similar to `call()`, but instead of passing arguments one by one, you pass them as an array (or array-like object).
- The syntax is `function.apply(thisArg, [arg1, arg2, ...])`.

**When to use**:

- Use `apply()` when you want to pass arguments as an array or an array-like object.
- It’s especially useful if you have an unknown number of arguments or when you're dealing with a function that accepts a variable number of arguments (variadic functions).

**Example**:

```javascript
function greet(age, job) {
  console.log(`Hello, ${this.name}. I am ${age} years old and work as a ${job}`);
}

const person = { name: 'John' };
greet.apply(person, [25, 'developer']);  // Output: Hello, John. I am 25 years old and work as a developer
```

**Use case scenario**:

- When you need to invoke a function with an array of parameters and you want to set the `this` context dynamically.
- When you have an array of arguments and you need to call a function that requires multiple parameters.

---

### 3. **`bind()`**

**Definition**:

- `bind()` creates a new function that, when called, has its `this` value set to a specific value, and prepends the given arguments.
- The syntax is `const boundFunction = function.bind(thisArg, arg1, arg2, ...)`.
- Unlike `call()` and `apply()`, `bind()` does not invoke the function immediately. It returns a new function with the bound context.

**When to use**:

- Use `bind()` when you want to create a function with a permanently bound `this` value and pass specific arguments. It is useful when you want to create a reusable function with a specific `this` context.
- It is particularly helpful when you are dealing with event handlers or callback functions where the `this` context may otherwise be lost.

**Example**:

```javascript
function greet(age, job) {
  console.log(`Hello, ${this.name}. I am ${age} years old and work as a ${job}`);
}

const person = { name: 'John' };
const boundGreet = greet.bind(person, 30);  // Bind the `this` to `person` and pass `30` as the first argument.

boundGreet('developer');  // Output: Hello, John. I am 30 years old and work as a developer
```

**Use case scenario**:

- When passing a function as a callback but need to bind a specific `this` context to it (e.g., in event listeners or promises).
- When you want to reuse a function with different arguments but keep the same `this` context.

---

### **Key Differences**

| Method    | When to Use                                                                          | How Arguments are Passed           | Invocation Behavior                                                                         |
| --------- | ------------------------------------------------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| `call()`  | Immediately invoke the function with a specific `this` and arguments.                | Arguments are passed individually. | Invokes the function immediately.                                                           |
| `apply()` | Similar to `call()`, but when arguments are passed as an array or array-like object. | Arguments are passed as an array.  | Invokes the function immediately.                                                           |
| `bind()`  | Create a new function with a specific `this` context and prepends arguments.         | Arguments are passed individually. | Does not invoke the function immediately; returns a new function that can be invoked later. |

---

### **Example Comparisons**

#### 1. **Calling with specific context and arguments**

```javascript
function showInfo(age, job) {
  console.log(`Name: ${this.name}, Age: ${age}, Job: ${job}`);
}

const person = { name: 'Alice' };

// Using call
showInfo.call(person, 30, 'Engineer');  // Output: Name: Alice, Age: 30, Job: Engineer

// Using apply
showInfo.apply(person, [30, 'Engineer']);  // Output: Name: Alice, Age: 30, Job: Engineer

// Using bind (returns a new function)
const boundShowInfo = showInfo.bind(person, 30);
boundShowInfo('Engineer');  // Output: Name: Alice, Age: 30, Job: Engineer
```

#### 2. **Use in Event Handlers**

```javascript
const button = document.querySelector('button');
const person = { name: 'John' };

function showAlert() {
  console.log(`Hello, ${this.name}`);
}

// Without bind, `this` inside showAlert will be undefined or refer to the button element.
button.addEventListener('click', showAlert);

// With bind, bind `this` to `person`
const boundShowAlert = showAlert.bind(person);
button.addEventListener('click', boundShowAlert);  // Output: Hello, John (on button click)
```

### **When to use `call`, `apply`, or `bind` in practice**

- **Use `call()`** when you need to immediately invoke a function with a specific `this` context and multiple arguments. It’s often used in cases like borrowing methods from other objects or invoking functions on an object temporarily.
- **Use `apply()`** when the arguments you want to pass to a function are in an array or array-like structure. It’s helpful when you don't know the exact number of arguments and want to pass them as an array.
- **Use `bind()`** when you want to create a new function with a fixed `this` context, especially useful for event listeners, callbacks, and methods that will be executed later.

Each of these methods plays an important role in managing the context (`this`) and is widely used in scenarios like event handling, working with classes, and function borrowing.

**********************************

# **When to Use&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`**&#x20;in JavaScript**

Your notes are correct in their basic explanation. Let's make them more practical and senior-interview focused by connecting each method to real-world JavaScript and React scenarios.

First, remember this simple decision rule:

## **Which method should I use?**

call()

**Execute now + individual arguments**

Use when you already know the arguments and want immediate invocation.

apply()

**Execute now + array-like arguments**

Use when your arguments are already collected in an array-like structure.

bind()

**Execute later + fixed context**

Use when you need to create a reusable callback with a fixed context or pre-filled arguments.

## **1. When to use&#x20;**`call()`

Use `call()` when you need to invoke a function immediately with a particular `this` value.

### **Scenario 1: Function borrowing**

Imagine a banking application where multiple customer objects need the same account summary logic.

```
const customer1 = {
  name: "Alex",
  balance: 50000
};

const customer2 = {
  name: "John",
  balance: 75000
};

function getAccountSummary(currency) {
  return `${this.name}: ${currency}${this.balance}`;
}

console.log(getAccountSummary.call(customer1, "₹"));
// Alex: ₹50000

console.log(getAccountSummary.call(customer2, "₹"));
// John: ₹75000
```

**Why use&#x20;**`call()`**?**

- Reuse one generic function.
- Avoid duplicating the same method across objects.
- Supply the object context at invocation time.

This is called function borrowing.

### **Scenario 2: Reusing a parent method**

```
const employee = {
  name: "Alex",

  getDetails() {
    return `Employee: ${this.name}`;
  }
};

const manager = {
  name: "John"
};

console.log(employee.getDetails.call(manager));
// Employee: John
```

### **Scenario 3: Invoking a function with a dynamic receiver**

```
function updateStatus(status) {
  this.status = status;
}

const order = {
  id: 101
};

updateStatus.call(order, "Approved");

console.log(order.status);
// Approved
```

**Practical decision:** Choose `call()` when the function should execute immediately and you have individual arguments.

## **2. When to use&#x20;**`apply()`

Use `apply()` when your function arguments are already stored in an array or array-like object.

### **Scenario 1: Finding maximum transaction amount**

```
const transactions = [1200, 4500, 800, 9000, 3000];

const maximum = Math.max.apply(null, transactions);

console.log(maximum);
// 9000
```

Modern alternative:

```
const maximum = Math.max(...transactions);
```

### **Scenario 2: Dynamic arguments**

Suppose an API provides transaction values dynamically.

```
function calculateTotal(a, b, c) {
  return a + b + c;
}

const apiResponse = [1000, 2000, 3000];

console.log(calculateTotal.apply(null, apiResponse));
// 6000
```

### **Scenario 3: Array-like arguments**

```
function displayUser(name, role) {
  console.log(`${name} works as ${role}`);
}

const userData = {
  0: "Alex",
  1: "Developer",
  length: 2
};

displayUser.apply(null, userData);

// Alex works as Developer
```

`apply()` accepts array-like objects, not only actual arrays.

**Practical decision:** Choose `apply()` when you already have an array-like argument list and need immediate invocation.

Note: In modern JavaScript, spread syntax is usually simpler for iterable arrays. `apply()` remains useful when working with APIs that explicitly accept array-like argument lists.

## **3. When to use&#x20;**`bind()`

Use `bind()` when you want to create a new function that remembers a particular `this` value and can be executed later.

### **Scenario 1: Event handlers**

Imagine a button click handler that needs to access an object's properties.

```
const buttonHandler = {
  name: "Save Button",

  handleClick() {
    console.log(`Clicked: ${this.name}`);
  }
};

const button = document.querySelector("button");

// Bind the object context
button.addEventListener(
  "click",
  buttonHandler.handleClick.bind(buttonHandler)
);
```

When the button is clicked:

```
Clicked: Save Button
```

**Important correction to your original notes:** Without `bind()`, a regular function passed to `addEventListener()` normally receives the DOM element as `this`, not `undefined`.

For example:

```
function handleClick() {
  console.log(this);
}

button.addEventListener("click", handleClick);

// this refers to the button element
```

### **Scenario 2: Passing methods as callbacks**

```
const user = {
  name: "Alex",

  showName() {
    console.log(this.name);
  }
};

setTimeout(user.showName, 1000);
// Usually undefined in this example

setTimeout(user.showName.bind(user), 1000);
// Alex
```

Why?

The first example passes a detached function reference. The second passes a new function with `user` bound as its context.

### **Scenario 3: Partial application**

Suppose you have a reusable tax calculator.

```
function calculateTax(rate, amount) {
  return amount * rate / 100;
}

const calculateGST = calculateTax.bind(null, 18);

console.log(calculateGST(1000));
// 180

console.log(calculateGST(5000));
// 900
```

Here:

- `rate = 18` is pre-filled.
- `amount` is supplied later.
- The resulting function can be reused.

### **Scenario 4: React class components**

In legacy React class components, `bind()` is commonly used to preserve the component instance as `this`.

```
class PaymentForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      amount: 1000
    };

    this.handlePayment = this.handlePayment.bind(this);
  }

  handlePayment() {
    console.log(this.state.amount);
  }

  render() {
    return (
      <button onClick={this.handlePayment}>
        Pay Now
      </button>
    );
  }
}
```

Without binding, the method may lose its component-instance context when used as a callback.

Modern alternative: class-field arrow functions.

```
class PaymentForm extends React.Component {
  state = {
    amount: 1000
  };

  handlePayment = () => {
    console.log(this.state.amount);
  };

  render() {
    return (
      <button onClick={this.handlePayment}>
        Pay Now
      </button>
    );
  }
}
```

Modern functional components generally don't need `this` or `bind()`.

## **4. Real-world comparison: Same problem, three solutions**

Consider a generic function that displays employee information.

```
function showEmployee(department, location) {
  console.log(
    `${this.name} works in ${department}, ${location}`
  );
}

const employee = {
  name: "Alex"
};
```

**Using&#x20;**`call()`

```
showEmployee.call(employee, "IT", "Pune");
```

Executes immediately with individual arguments.

**Using&#x20;**`apply()`

```
showEmployee.apply(employee, ["IT", "Pune"]);
```

Executes immediately with an argument array.

**Using&#x20;**`bind()`

```
const showAlex = showEmployee.bind(employee, "IT");

showAlex("Pune");
```

Creates a reusable function for later execution.

All three produce:

```
Alex works in IT, Pune
```

## **5. Important enterprise and interview scenarios**

| Scenario                                   | Recommended approach          | Reason                                     |
| ------------------------------------------ | ----------------------------- | ------------------------------------------ |
| Borrow another object's method             | `call()`                      | Immediate invocation with another receiver |
| Pass an array of arguments                 | `apply()` or spread           | Convenient argument forwarding             |
| Reusable callback with fixed context       | `bind()`                      | Preserves the receiver                     |
| React class event handler                  | `bind()` or arrow class field | Preserves component `this`                 |
| Partial application                        | `bind()`                      | Pre-fills arguments                        |
| Modern functional React component          | Usually none                  | Uses closures and hooks                    |
| Invoke a function with dynamic context     | `call()`                      | Receiver selected at runtime               |
| Invoke a function later with fixed context | `bind()`                      | Creates a reusable callback                |

## **6. Common mistakes to avoid**

### **Mistake 1: Thinking&#x20;**`bind()`**&#x20;executes immediately**

```
function greet() {
  console.log("Hello");
}

const result = greet.bind(null);

console.log(result);
// Function

result();
// Hello
```

### **Mistake 2: Thinking&#x20;**`call()`**&#x20;changes the original function**

```
function greet() {
  console.log(this.name);
}

const user = { name: "Alex" };

greet.call(user);
greet.call({ name: "John" });
```

The function itself is not permanently modified.

### **Mistake 3: Thinking&#x20;**`bind()`**&#x20;always overrides&#x20;**`this`

```
function greet() {
  console.log(this.name);
}

const user1 = { name: "Alex" };
const user2 = { name: "John" };

const boundGreet = greet.bind(user1);

boundGreet.call(user2);
// Alex
```

For normal invocation, the original bound `this` wins over a later `call()` or `apply()`.

But remember the constructor exception:

```
function User(name) {
  this.name = name;
}

const BoundUser = User.bind(user1);

const user = new BoundUser("John");

console.log(user.name);
// John
```

When invoked with `new`, the bound `thisArg` is ignored.

### **Mistake 4: Confusing partial application with currying**

```
// Partial application using bind()
function add(a, b, c) {
  return a + b + c;
}

const addTen = add.bind(null, 10);

console.log(addTen(20, 30));
// 60
```

```
// Currying
const addCurried = a => b => c => a + b + c;

console.log(addCurried(10)(20)(30));
// 60
```

These are related but different techniques.

## **7. Senior React interview question: Do you still need&#x20;**`bind()`**&#x20;in modern React?**

**Question:** In modern React functional components, do we need `call()`, `apply()`, or `bind()`?

**Answer:**

Generally, no. Functional components use closures, props, and hooks instead of class-instance `this`.

```
function Employee({ employee }) {
  const handleClick = () => {
    console.log(employee.name);
  };

  return (
    <button onClick={handleClick}>
      View Employee
    </button>
  );
}
```

However, these methods remain useful in JavaScript utilities, legacy class components, callback APIs, function borrowing, and partial application.

## **8. Quick interview questions**

1. Why would you use `call()` instead of `bind()`?
2. Can `apply()` accept an array-like object?
3. Does `bind()` execute the function immediately?
4. Can you change a bound function's `this` using another `call()`?
5. What happens when a bound constructor is invoked with `new`?
6. Can `call()`, `apply()`, or `bind()` override an arrow function's `this`?
7. What is the difference between partial application and currying?
8. What does `this` refer to inside a regular DOM event handler?

**Interview-ready answer:**

> I use `call()` when I want to invoke a function immediately with a specific context and individual arguments. I use `apply()` when the arguments are already available as an array or array-like object. I use `bind()` when I need a reusable function with a fixed context or pre-filled arguments, particularly for callbacks and legacy React class components. In modern React functional components, closures generally eliminate the need for explicit `this` binding.

**Recommended next topic:** JavaScript function borrowing, method borrowing, partial application, currying, and their practical differences in React and enterprise applications.

# **JavaScript Interview Answers:&#x20;**`call()`**,&#x20;**`apply()`**,&#x20;**`bind()`**, and&#x20;**`this`

## **1. Why would you use&#x20;**`call()`**&#x20;instead of&#x20;**`bind()`**?**

**Answer:** Use `call()` when you want to execute a function immediately with a specific `this` context. Use `bind()` when you want to create a new function that can be executed later with a predefined `this`.

```
function greet() {
  console.log(`Hello, ${this.name}`);
}

const user = { name: "Alex" };

// call(): Executes immediately
greet.call(user);
// Hello, Alex

// bind(): Returns a new function
const boundGreet = greet.bind(user);

// Executes later
boundGreet();
// Hello, Alex
```

**Real-world scenario:**

- `call()`: Borrow a method to calculate another employee's details immediately.
- `bind()`: Create a reusable event handler or callback that retains an object's context.

## **2. Can&#x20;**`apply()`**&#x20;accept an array-like object?**

Yes

**Answer:** Yes. `apply()` accepts an array or an array-like object containing indexed properties and a `length` property. It does not require the object to be iterable.

```
function display(name, role) {
  console.log(`${name} works as ${role}`);
}

const employee = {
  0: "Alex",
  1: "Developer",
  length: 2
};

display.apply(null, employee);

// Alex works as Developer
```

An array-like object can also be:

```
const values = {
  0: 10,
  1: 20,
  length: 2
};

function add(a, b) {
  return a + b;
}

console.log(add.apply(null, values));
// 30
```

**Interview distinction:**

- `apply()` accepts array-like objects.
- Spread syntax (`...`) requires an iterable.
- `Array.from()` can convert array-like objects into arrays.

## **3. Does&#x20;**`bind()`**&#x20;execute the function immediately?**

No

**Answer:** `bind()` does not execute the original function immediately. It returns a new function with a predefined `this` value and optionally pre-filled arguments.

```
function greet(name) {
  console.log(`Hello ${name}, I am ${this.name}`);
}

const user = { name: "Alex" };

const boundGreet = greet.bind(user, "John");

console.log(typeof boundGreet);
// function

boundGreet();
// Hello John, I am Alex
```

**Remember:**

| Method    | Execution                                |
| --------- | ---------------------------------------- |
| `call()`  | Immediately                              |
| `apply()` | Immediately                              |
| `bind()`  | Later, when returned function is invoked |

## **4. Can you change a bound function's&#x20;**`this`**&#x20;using another&#x20;**`call()`**?**

No

**Answer:** No. Once a regular function is bound using `bind()`, subsequent `call()` or `apply()` invocations cannot override its bound `this` value.

```
function greet() {
  console.log(this.name);
}

const user1 = { name: "Alex" };
const user2 = { name: "John" };

const boundGreet = greet.bind(user1);

boundGreet();
// Alex

boundGreet.call(user2);
// Alex

boundGreet.apply(user2);
// Alex
```

**Why?**

The bound function retains its original `thisArg` for normal function invocation.

However, constructor invocation using `new` is an important exception, covered in the next question.

## **5. What happens when a bound constructor is invoked with&#x20;**`new`**?**

**Answer:** When a bound function is invoked with `new`, the bound `thisArg` is ignored. JavaScript creates a new instance, and that instance becomes `this` inside the constructor. Pre-filled arguments are still passed.

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const company = {
  name: "ABC"
};

const BoundEmployee = Employee.bind(company, "Alex");

const employee = new BoundEmployee("Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer

console.log(company.name);
// ABC

console.log(employee instanceof Employee);
// true
```

**Execution explanation:**

1. `Employee.bind(company, "Alex")` creates a bound function.
2. `"Alex"` is pre-filled as the first argument.
3. `new BoundEmployee("Developer")` creates a new instance.
4. The bound `company` context is ignored.
5. The constructor receives `"Alex"` and `"Developer"`.

**Interview takeaway:** `new` takes precedence over the bound `thisArg`, but bound arguments are preserved.

## **6. Can&#x20;**`call()`**,&#x20;**`apply()`**, or&#x20;**`bind()`**&#x20;override an arrow function's&#x20;**`this`**?**

No

**Answer:** No. Arrow functions do not have their own `this` binding. They inherit `this` lexically from their surrounding environment. Therefore, `call()`, `apply()`, and `bind()` cannot override their `this`.

```
const user = {
  name: "Alex"
};

const arrow = () => {
  console.log(this.name);
};

arrow.call(user);
arrow.apply(user);
arrow.bind(user)();
```

All three use the arrow's original lexical `this`, not `user`.

However, arguments can still be passed:

```
const add = (a, b) => a + b;

console.log(add.call(null, 10, 20));
// 30

console.log(add.apply(null, [10, 20]));
// 30

const addTen = add.bind(null, 10);

console.log(addTen(20));
// 30
```

**Interview takeaway:** Arrow functions ignore explicit `this` binding, but still support argument passing and partial application.

## **7. What is the difference between partial application and currying?**

**Answer:** Both techniques transform how functions receive arguments, but they work differently.

### **A. Partial application**

Partial application means pre-filling some arguments of an existing function to create a new function that accepts the remaining arguments.

```
function calculate(a, b, c) {
  return a + b + c;
}

const calculateWithTen = calculate.bind(null, 10);

console.log(calculateWithTen(20, 30));
// 60
```

Here:

- `a = 10` is pre-filled.
- `b` and `c` are supplied later.

### **B. Currying**

Currying transforms a function that accepts multiple arguments into a sequence of functions, each accepting one argument.

```
function calculate(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(calculate(10)(20)(30));
// 60
```

### **Comparison**

| Feature               | Partial application            | Currying                         |
| --------------------- | ------------------------------ | -------------------------------- |
| Meaning               | Pre-fill some arguments        | Transform into chained functions |
| Function structure    | Can remain multi-argument      | Returns functions successively   |
| Argument passing      | Remaining arguments together   | Arguments supplied one at a time |
| Common implementation | `bind()`                       | Nested functions or closures     |
| Main purpose          | Reusable specialized functions | Function composition and reuse   |

**Enterprise example:**

```
function calculateDiscount(discount, price) {
  return price - (price * discount / 100);
}

// Partial application
const calculateFestivalDiscount =
  calculateDiscount.bind(null, 20);

console.log(calculateFestivalDiscount(1000));
// 800
```

Currying version:

```
const calculateDiscountCurried =
  discount => price => price - (price * discount / 100);

const festivalDiscount = calculateDiscountCurried(20);

console.log(festivalDiscount(1000));
// 800
```

**Interview takeaway:** Partial application fixes some arguments; currying transforms a multi-argument function into a sequence of single-argument functions.

## **8. What does&#x20;**`this`**&#x20;refer to inside a regular DOM event handler?**

**Answer:** When a regular function is registered as a DOM event listener, `this` refers to the DOM element on which the listener is registered (the event's `currentTarget`).

```
const button = document.querySelector("#saveButton");

button.addEventListener("click", function (event) {
  console.log(this);
  console.log(event.currentTarget);
  console.log(this === event.currentTarget);
});
```

Output:

```
<button id="saveButton">Save</button>
<button id="saveButton">Save</button>
true
```

### **Important distinction:&#x20;**`target`**&#x20;vs&#x20;**`currentTarget`

```
button.addEventListener("click", function (event) {
  console.log(this);
  console.log(event.target);
  console.log(event.currentTarget);
});
```

| Property              | Meaning                                              |
| --------------------- | ---------------------------------------------------- |
| `this`                | Listener's current target for a regular DOM listener |
| `event.target`        | Actual element where the event originated            |
| `event.currentTarget` | Element whose listener is currently executing        |

For example, if a button contains an icon and the user clicks the icon:

- `event.target` may be the icon.
- `event.currentTarget` is the button.
- `this` is the button for a regular listener function.

### **What if you use an arrow function?**

```
button.addEventListener("click", (event) => {
  console.log(this);
  console.log(event.currentTarget);
});
```

The arrow function does not receive the button as its `this`. It uses lexical `this` from its surrounding environment.

Use `event.currentTarget` when you need the element inside an arrow callback.

## **Final interview revision**

| Question                                        | One-line answer                                              |
| ----------------------------------------------- | ------------------------------------------------------------ |
| Why `call()` instead of `bind()`?               | Immediate execution instead of creating a reusable function. |
| Can `apply()` accept array-like objects?        | Yes, it accepts array-like argument lists.                   |
| Does `bind()` execute immediately?              | No, it returns a new function.                               |
| Can another `call()` override bound `this`?     | No, not during normal invocation.                            |
| What happens with `new` on a bound constructor? | Bound `thisArg` is ignored; bound arguments remain.          |
| Can explicit binding override arrow `this`?     | No, arrow `this` is lexical.                                 |
| Partial application vs currying?                | Pre-fill arguments vs transform into chained functions.      |
| DOM regular event handler `this`?               | The listener's `currentTarget` element.                      |

**Senior-level tip:** In interviews, don't just define these methods. Explain the invocation behavior, demonstrate a real example, and mention edge cases such as strict mode, arrow functions, and constructor invocation.
