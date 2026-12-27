# **What is the&#x20;**`this`**&#x20;keyword in JavaScript?**

The `this` keyword refers to the **object that is executing the current function**. Its value depends on how a function is called, not simply where it is defined.

### **1. Global context**

```javascript
console.log(this);
```

- In a browser's classic script, `this` refers to the global `window` object.
- In an ES module, top-level `this` is `undefined`.
- In Node.js, top-level behavior differs depending on CommonJS or ES modules.

### **2. Inside an object method**

Here, `this` refers to the object that calls the method.

```javascript
const user = {
  name: "Sudhir",
  age: 30,

  getDetails() {
    console.log(this.name);
    console.log(this.age);
  }
};

user.getDetails();
```

Output:

```plaintext
Sudhir
30
```

### **3. Inside a regular function**

In a non-strict browser script, a standalone function call generally sets `this` to `window`.

In strict mode, it is `undefined`.

```javascript
"use strict";

function show() {
  console.log(this);
}

show(); // undefined
```

### **4. Inside an arrow function**

Arrow functions do not have their own `this`. They inherit `this` from their surrounding lexical scope.

```javascript
const user = {
  name: "Sudhir",

  show: function () {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  }
};

user.show();
```

Output:

```plaintext
Sudhir
```

### **5. Difference between regular and arrow functions**

```javascript
const user = {
  name: "Sudhir",

  regularFunction() {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  }
};

user.regularFunction(); // Sudhir
user.arrowFunction();   // undefined (in a typical browser environment)
```

Why?

- Regular function: `this` depends on the calling object.
- Arrow function: `this` comes from the surrounding lexical scope.

### **6. Using&#x20;**`call()`**,&#x20;**`apply()`**&#x20;and&#x20;**`bind()`

These methods allow you to explicitly control `this` for regular functions.

```javascript
const user1 = { name: "Sudhir" };
const user2 = { name: "Rahul" };

function greet(city) {
  console.log(`Hello ${this.name} from ${city}`);
}

greet.call(user1, "Pune");
greet.apply(user2, ["Mumbai"]);

const greetUser = greet.bind(user1);
greetUser("Pune");
```

Output:

```plaintext
Hello Sudhir from Pune
Hello Rahul from Mumbai
Hello Sudhir from Pune
```

| Method    | Purpose                                               |
| --------- | ----------------------------------------------------- |
| `call()`  | Calls function immediately with individual arguments  |
| `apply()` | Calls function immediately with arguments in an array |
| `bind()`  | Returns a new function with `this` bound              |

### **7.&#x20;**`this`**&#x20;inside a constructor function**

```javascript
function Employee(name) {
  this.name = name;
}

const emp = new Employee("Sudhir");

console.log(emp.name); // Sudhir
```

When called with `new`, `this` refers to the newly created object.

### **8. React interview scenario**

In React class components, `this` refers to the component instance.

```javascript
class User extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Sudhir"
    };

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this.state.name);
  }

  render() {
    return <button onClick={this.handleClick}>Click</button>;
  }
}
```

In functional components, you generally don't use `this` to access state or props.

## **Important interview question**

**What will be the output?**

```javascript
const user = {
  name: "Sudhir",

  getName() {
    return this.name;
  }
};

const getUserName = user.getName;

console.log(user.getName());
console.log(getUserName());
```

**Choose the correct output:**

Sudhir, Sudhir

Sudhir, undefined

undefined, undefined

Error, Error

Check answer

# **Complex example of&#x20;**`this`**&#x20;in JavaScript**

Let's understand `this` using a real-world **Employee Management System** scenario. This example combines:

1. Object method invocation
2. Nested functions
3. Arrow functions
4. `call()`, `apply()`, `bind()`
5. Constructor functions
6. Event handlers
7. Method borrowing

## **1. Real-world example**

```javascript
"use strict";

const employee = {
  name: "Sudhir",
  department: "Engineering",
  salary: 80000,

  getDetails() {
    console.log("Employee:", this.name);

    // Regular function
    function showDepartment() {
      console.log("Department:", this.department);
    }

    // Arrow function
    const showSalary = () => {
      console.log("Salary:", this.salary);
    };

    showDepartment();
    showSalary();
  }
};

employee.getDetails();
```

**What happens?**

Output:

```plaintext
Employee: Sudhir
Department: undefined
Salary: 80000
```

**Why?**

- `getDetails()` is called using `employee`, so `this` refers to `employee`.
- `showDepartment()` is a standalone regular function. In strict mode, its `this` is `undefined`.
- `showSalary()` is an arrow function, so it inherits `this` from `getDetails()`, which is `employee`.

To fix the nested regular function, you can use an arrow function or capture `this` in a variable.

## **2. Complex example: call, apply and bind**

```javascript
"use strict";

const employee1 = {
  name: "Sudhir",
  role: "Frontend Developer"
};

const employee2 = {
  name: "Rahul",
  role: "Backend Developer"
};

const company = {
  companyName: "ABC Technologies",

  showEmployeeDetails(city, country) {
    console.log(`
      Employee: ${this.name}
      Role: ${this.role}
      Company: ${this.companyName}
      City: ${city}
      Country: ${country}
    `);
  }
};

// Method borrowing using call()
company.showEmployeeDetails.call(
  employee1,
  "Pune",
  "India"
);

// Method borrowing using apply()
company.showEmployeeDetails.apply(
  employee2,
  ["Mumbai", "India"]
);

// Method borrowing using bind()
const employeeDetails =
  company.showEmployeeDetails.bind(employee1, "Pune", "India");

employeeDetails();
```

**Important:** In this example, `company.showEmployeeDetails` is borrowed by another object. `call`, `apply` and `bind` explicitly determine the value of `this`.

One detail: `employee1` and `employee2` don't have a `companyName` property, so `this.companyName` will be `undefined` in these calls.

## **3. Complex example: method chaining with&#x20;**`this`

A common real-world use is building reusable APIs where each method returns `this`.

```javascript
const calculator = {
  result: 0,

  add(value) {
    this.result += value;
    return this;
  },

  subtract(value) {
    this.result -= value;
    return this;
  },

  multiply(value) {
    this.result *= value;
    return this;
  },

  display() {
    console.log("Result:", this.result);
    return this;
  }
};

calculator
  .add(100)
  .subtract(20)
  .multiply(2)
  .display();
```

Output:

```plaintext
Result: 160
```

**How does it work?**

- `this` refers to `calculator`.
- Each method updates `calculator.result`.
- `return this` returns the same calculator object.
- Therefore, we can call the next method immediately.

## **4. Complex example:&#x20;**`this`**&#x20;inside callbacks**

```javascript
"use strict";

const user = {
  name: "Sudhir",

  showName() {
    console.log(this.name);
  }
};

setTimeout(user.showName, 1000);
```

Output:

```plaintext
TypeError
```

Why? The method is passed as a callback. It is no longer invoked as `user.showName()`.

**Solutions:**

```javascript
// Solution 1: Arrow wrapper
setTimeout(() => user.showName(), 1000);

// Solution 2: bind()
setTimeout(user.showName.bind(user), 1000);
```

Both preserve the intended `this` value.

## **5. Interview challenge: Predict the output**

This example combines regular functions, arrow functions, method borrowing and `bind()`.

```javascript
"use strict";

const person = {
  name: "Sudhir",

  details: {
    name: "Rahul",

    regular() {
      console.log("1:", this.name);
    },

    arrow: () => {
      console.log("2:", this.name);
    }
  },

  getName() {
    return this.name;
  }
};

person.details.regular();
person.details.arrow();

const getName = person.getName;
console.log("3:", getName.call(person.details));

const boundName = person.getName.bind(person.details);
console.log("4:", boundName.call(person));
```

**What is the correct output?**

Rahul, Sudhir, Rahul, Rahul

Rahul, undefined, Rahul, Rahul

Rahul, undefined, undefined, Sudhir

Rahul, Rahul, Rahul, Sudhir

Check answer

## **Key interview rule to remember**

| Function invocation       | Value of `this`             |
| ------------------------- | --------------------------- |
| `obj.method()`            | `obj`                       |
| `method()` in strict mode | `undefined`                 |
| `method.call(obj)`        | `obj`                       |
| `method.apply(obj, args)` | `obj`                       |
| `method.bind(obj)`        | Permanently bound to `obj`  |
| Arrow function            | Inherits surrounding `this` |
| `new Constructor()`       | Newly created object        |

**Senior-level interview tip:** Never determine `this` just by looking at where a function is declared. First identify how the function is invoked. For arrow functions, check the surrounding lexical scope instead.
