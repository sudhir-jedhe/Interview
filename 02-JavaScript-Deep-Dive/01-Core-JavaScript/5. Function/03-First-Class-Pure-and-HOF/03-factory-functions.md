**What Are Factory Functions in JavaScript?**
A function that creates and returns other functions - like a function manufacturer, hence the term factory. These are often closures and have access to values in their parent scope.

Factory functions help when creating similar functions with small changes. For example, functions that perform similar operations but with different inputs, as shown below.

```js
function makeMultiplier(multiplier) {
    return function(x) {
        return x * multiplier;
    }
}

let double = makeMultiplier(2);
console.log(double(5)); // prints 10

let triple = makeMultiplier(3);
console.log(triple(5)); // prints 15

```

***********************

# **Factory Functions in JavaScript**

Your explanation is correct. A **factory function is a function that creates and returns another object or function**.

Factory functions are commonly used with closures to create reusable, configurable functions and objects without using the `new` keyword.

Let's understand this from a senior JavaScript interview perspective.

## **1. Basic example: Function factory**

```javascript
function makeMultiplier(multiplier) {
  return function (x) {
    return x * multiplier;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

### **Step-by-step execution**

**Step 1:** Call `makeMultiplier(2)`.

```javascript
const double = makeMultiplier(2);
```

The `multiplier` parameter receives `2`.

**Step 2:** The inner function is returned.

```javascript
return function (x) {
  return x * multiplier;
};
```

**Step 3:** The inner function remembers the outer variable `multiplier`.

This is called a **closure**.

**Step 4:** Call the returned function.

```javascript
double(5);
```

Calculation:

```javascript
5 * 2 = 10
```

The returned function still has access to `multiplier`, even after `makeMultiplier()` has finished executing.

## **2. Factory function vs normal function**

Normal function:

```javascript
function multiply(x, y) {
  return x * y;
}

console.log(multiply(5, 2)); // 10
console.log(multiply(5, 3)); // 15
```

Factory function:

```javascript
function createMultiplier(y) {
  return function (x) {
    return x * y;
  };
}

const multiplyByTwo = createMultiplier(2);
const multiplyByThree = createMultiplier(3);

console.log(multiplyByTwo(5));   // 10
console.log(multiplyByThree(5)); // 15
```

| Normal function                      | Factory function                       |
| ------------------------------------ | -------------------------------------- |
| Performs an operation                | Creates reusable functions or objects  |
| Usually receives all inputs per call | Can configure behavior during creation |
| Does not necessarily use closures    | Commonly uses closures                 |
| Returns a result                     | Can return a function or object        |

## **3. Real-world example: User role factory**

Imagine an application with different user roles:

- Admin
- Manager
- Customer

Each role has different permissions.

```javascript
function createUser(role) {
  return {
    role,

    canEdit() {
      return role === "admin" || role === "manager";
    },

    canDelete() {
      return role === "admin";
    },

    canView() {
      return true;
    }
  };
}

const admin = createUser("admin");
const manager = createUser("manager");
const customer = createUser("customer");

console.log(admin.canDelete());    // true
console.log(manager.canDelete());  // false
console.log(customer.canEdit());   // false
console.log(customer.canView());   // true
```

**Why use a factory function here?**

Instead of repeatedly creating similar user objects, we define one factory and configure each object with a different role.

## **4. Factory functions provide data privacy using closures**

One important advantage is that factory functions can create private variables.

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        return "Insufficient balance";
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);

console.log(account.getBalance()); // 1000

console.log(account.deposit(500)); // 1500

console.log(account.withdraw(200)); // 1300

console.log(account.balance); // undefined
```

Here:

- `balance` is a private variable.
- It cannot be accessed directly through `account.balance`.
- Returned methods can access it because of closures.
- Each account gets its own independent balance.

For example:

```javascript
const account1 = createBankAccount(1000);
const account2 = createBankAccount(500);

account1.deposit(200);

console.log(account1.getBalance()); // 1200
console.log(account2.getBalance()); // 500
```

Each factory invocation creates a separate closure.

## **5. Factory function vs constructor function vs class**

This is a frequently asked JavaScript interview question.

### **Factory function**

```javascript
function createEmployee(name, salary) {
  return {
    name,
    salary,

    getDetails() {
      return `${this.name}: ${this.salary}`;
    }
  };
}

const emp1 = createEmployee("John", 50000);
```

### **Constructor function**

```javascript
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

Employee.prototype.getDetails = function () {
  return `${this.name}: ${this.salary}`;
};

const emp2 = new Employee("John", 50000);
```

### **ES6 class**

```javascript
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  getDetails() {
    return `${this.name}: ${this.salary}`;
  }
}

const emp3 = new Employee("John", 50000);
```

### **Comparison**

| Feature                 | Factory                | Constructor       | Class             |
| ----------------------- | ---------------------- | ----------------- | ----------------- |
| Uses `new`              | No                     | Yes               | Yes               |
| Returns object          | Usually                | Implicitly        | Implicitly        |
| Closures for privacy    | Yes                    | Possible          | Possible          |
| Prototype-based methods | Optional               | Common            | Yes               |
| Inheritance             | Composition/prototypes | Prototype chain   | `extends`         |
| Flexible return types   | Yes                    | Yes, with caveats | Yes, with caveats |

**Important:** Factory functions do not automatically use prototypes. Each returned object may have its own methods, unless you explicitly share methods through a prototype.

## **6. Advanced example: Configurable API request factory**

This is a practical example for frontend development.

```javascript
function createApiClient(baseURL, token) {
  return {
    async get(endpoint) {
      const response = await fetch(`${baseURL}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    },

    async post(endpoint, data) {
      const response = await fetch(`${baseURL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    }
  };
}

const api = createApiClient(
  "https://example.com/api",
  "my-token"
);

// api.get("/users");
// api.post("/users", { name: "John" });
```

The factory creates an API client that remembers its `baseURL` and `token`.

In a real application, use secure token handling and avoid hardcoding credentials.

## **7. Important interview questions**

**Test your understanding**

6/6 revealed

**1. Why do factory functions use closures?**

Hide answer

Closures allow returned functions to access variables from the factory's outer scope even after the factory has completed execution.

**2. Can a factory function return an object instead of a function?**

Hide answer

Yes. It can return objects, functions, arrays, primitives or other values. The defining idea is creating and returning a configured value.

**3. Do factory functions require the new keyword?**

Hide answer

No. They are called like normal functions. This avoids constructor-related confusion around this and new.

**4. Are factory functions better than classes?**

Hide answer

Neither is universally better. Factories are useful for encapsulation and composition. Classes are useful when shared prototype methods and class-based inheritance are appropriate.

**5. Does every factory function create a closure?**

Hide answer

No. A factory can return an object without using an inner function that captures outer variables. Closures are common, but not mandatory.

**6. What happens if two factory instances are created?**

Hide answer

Each invocation gets its own local variables and closure environment, so their private state is independent.

## **8. Coding challenges for practice**

Try implementing these without looking at the solutions:

1. **Counter factory:** Create `createCounter()` with `increment()`, `decrement()`, `reset()` and `getValue()` methods.
2. **Multiplier factory:** Create `createMultiplier(n)` that returns a function to multiply any number by `n`.
3. **Bank account factory:** Implement deposit, withdraw and balance methods with private balance.
4. **Logger factory:** Create `createLogger(level)` that returns `info()`, `warn()` and `error()` methods.
5. **Rate limiter factory:** Create `createRateLimiter(limit)` that allows a function to execute only a specified number of times.

**Senior interview takeaway:** Factory functions combine closures, encapsulation, reusable behavior and object composition. They are especially useful when you need multiple independent instances with configurable behavior and private state.

******************

# **5 JavaScript Factory Function Coding Challenges – Solutions**

All five examples use **factory functions and closures**. Each factory creates an independent instance with its own private state.

## **1. Counter factory**

**Requirement:** Create `createCounter()` with:

- `increment()`
- `decrement()`
- `reset()`
- `getValue()`

### **Solution**

```javascript
function createCounter() {
  let count = 0; // Private variable

  return {
    increment() {
      count++;
      return count;
    },

    decrement() {
      count--;
      return count;
    },

    reset() {
      count = 0;
      return count;
    },

    getValue() {
      return count;
    }
  };
}
```

### **Example**

```javascript
const counter1 = createCounter();

console.log(counter1.getValue()); // 0
console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2
console.log(counter1.decrement()); // 1
console.log(counter1.reset());     // 0

const counter2 = createCounter();

console.log(counter2.getValue()); // 0
console.log(counter1.getValue()); // 0
```

**How it works:**

- `count` is stored in the closure.
- Returned methods can access and modify `count`.
- `count` cannot be directly accessed outside the factory.
- Every factory call creates an independent counter.

Interview concept

 Closure + private state + encapsulation.

## **2. Multiplier factory**

**Requirement:** Create `createMultiplier(n)` that returns a function to multiply any number by `n`.

### **Solution**

```javascript
function createMultiplier(n) {
  return function (number) {
    return number * n;
  };
}
```

### **Example**

```javascript
const double = createMultiplier(2);
const triple = createMultiplier(3);
const tenTimes = createMultiplier(10);

console.log(double(5));    // 10
console.log(triple(5));    // 15
console.log(tenTimes(5));  // 50
```

### **Arrow function version**

```javascript
const createMultiplier = n => number => number * n;
```

### **How it works**

When you execute:

```javascript
const double = createMultiplier(2);
```

The returned function remembers `n = 2`.

Even after `createMultiplier()` finishes execution, the inner function can still access `n`.

**Real-world applications:**

- Discount calculations.
- Tax calculations.
- Currency conversion factors.
- Unit conversions.
- Configurable mathematical operations.

Interview concept

 Closures + function factory.

## **3. Bank account factory**

**Requirement:** Implement deposit, withdraw and balance methods with private balance.

### **Solution**

```javascript
function createBankAccount(initialBalance = 0) {
  if (initialBalance < 0) {
    throw new Error("Initial balance cannot be negative");
  }

  let balance = initialBalance;

  return {
    deposit(amount) {
      if (amount <= 0) {
        throw new Error("Deposit must be greater than zero");
      }

      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount <= 0) {
        throw new Error("Withdrawal must be greater than zero");
      }

      if (amount > balance) {
        throw new Error("Insufficient balance");
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}
```

### **Example**

```javascript
const account = createBankAccount(1000);

console.log(account.getBalance());
// 1000

console.log(account.deposit(500));
// 1500

console.log(account.withdraw(200));
// 1300

console.log(account.getBalance());
// 1300

console.log(account.balance);
// undefined
```

### **Multiple independent accounts**

```javascript
const account1 = createBankAccount(1000);
const account2 = createBankAccount(500);

account1.deposit(200);

console.log(account1.getBalance()); // 1200
console.log(account2.getBalance()); // 500
```

**Why is this useful?**

The balance is private. External code cannot directly overwrite it:

```javascript
account.balance = 100000;

console.log(account.getBalance()); // 1300
```

The assignment creates a separate public property; it does not change the private closure variable.

Interview concept

 Data privacy + closure + validation + encapsulation.

## **4. Logger factory**

**Requirement:** Create `createLogger(level)` that returns `info()`, `warn()` and `error()` methods.

We'll use the `level` argument to control which messages are displayed.

### **Solution**

```javascript
function createLogger(level = "info") {
  const levels = {
    info: 1,
    warn: 2,
    error: 3
  };

  if (!Object.hasOwn(levels, level)) {
    throw new Error("Invalid logging level");
  }

  function shouldLog(messageLevel) {
    return levels[messageLevel] >= levels[level];
  }

  return {
    info(message) {
      if (shouldLog("info")) {
        console.log(`[INFO]: ${message}`);
      }
    },

    warn(message) {
      if (shouldLog("warn")) {
        console.warn(`[WARN]: ${message}`);
      }
    },

    error(message) {
      if (shouldLog("error")) {
        console.error(`[ERROR]: ${message}`);
      }
    }
  };
}
```

### **Example**

```javascript
const logger = createLogger("warn");

logger.info("Application started");
logger.warn("Memory usage is high");
logger.error("Database connection failed");
```

<details><summary>Show Output</summary>


```plaintext
[WARN]: Memory usage is high
[ERROR]: Database connection failed
```

Why is the info message not displayed?

Because the configured level is `warn`, so only warning and error messages are allowed.


</details>

### **Different configurations**

```javascript
const infoLogger = createLogger("info");
const warnLogger = createLogger("warn");
const errorLogger = createLogger("error");

infoLogger.info("Started");   // Displayed
warnLogger.info("Started");   // Ignored
errorLogger.warn("Warning");  // Ignored
```

Interview concept

 Closures + configuration + reusable behavior.

## **5. Rate limiter factory**

**Requirement:** Create `createRateLimiter(limit)` that allows a function to execute only a specified number of times.

### **Solution**

```javascript
function createRateLimiter(limit) {
  if (!Number.isInteger(limit) || limit < 0) {
    throw new Error("Limit must be a non-negative integer");
  }

  let count = 0;

  return function (callback, ...args) {
    if (count >= limit) {
      console.log("Execution limit reached");
      return undefined;
    }

    count++;

    return callback(...args);
  };
}
```

### **Example**

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
  return `Hello ${name}`;
}

const limitedGreet = createRateLimiter(3);

limitedGreet(greet, "John");
limitedGreet(greet, "Peter");
limitedGreet(greet, "David");
limitedGreet(greet, "Sudhir");
```

<details><summary>Show Output</summary>


```plaintext
Hello John
Hello Peter
Hello David
Execution limit reached
```


</details>

### **How it works**

1. `limit` is configured when creating the rate limiter.
2. `count` is maintained privately using a closure.
3. Each successful execution increments `count`.
4. Once `count` reaches `limit`, further executions are blocked.

### **Advanced version: Reset the rate limiter**

```javascript
function createRateLimiter(limit) {
  if (!Number.isInteger(limit) || limit < 0) {
    throw new Error("Invalid limit");
  }

  let count = 0;

  return {
    execute(callback, ...args) {
      if (count >= limit) {
        return {
          success: false,
          message: "Execution limit reached"
        };
      }

      count++;

      return {
        success: true,
        result: callback(...args)
      };
    },

    reset() {
      count = 0;
    },

    getCount() {
      return count;
    },

    remaining() {
      return limit - count;
    }
  };
}
```

### **Example**

```javascript
const limiter = createRateLimiter(2);

const greet = name => `Hello ${name}`;

console.log(limiter.execute(greet, "John"));
// { success: true, result: "Hello John" }

console.log(limiter.execute(greet, "Peter"));
// { success: true, result: "Hello Peter" }

console.log(limiter.execute(greet, "David"));
// { success: false, message: "Execution limit reached" }

console.log(limiter.remaining());
// 0

limiter.reset();

console.log(limiter.remaining());
// 2
```

**Real-world applications:**

- Restricting button clicks.
- Limiting repeated operations.
- Preventing duplicate submissions.
- Controlling expensive function execution.

Note: This is a lifetime execution limit, not a time-based API rate limiter. A time-based limiter would need timestamps and a time window.

## **6. Comparison of all five factory functions**

| Factory               | Private variable | Purpose                |
| --------------------- | ---------------- | ---------------------- |
| `createCounter()`     | `count`          | Maintain counter state |
| `createMultiplier(n)` | `n`              | Reusable calculation   |
| `createBankAccount()` | `balance`        | Protect account data   |
| `createLogger(level)` | `level`          | Configurable logging   |
| `createRateLimiter()` | `count`, `limit` | Restrict execution     |

## **7. Test your senior interview understanding**

Try these three questions:

**1. What happens if you create two counters using createCounter()?**

Both share the same count

Each has an independent count

The second counter resets the first

**Correct!**

Every invocation creates a new lexical environment and its own private count variable.

**2. Why can the multiplier function access n after createMultiplier() has returned?**

Because n is global

Because of closures

Because of hoisting

**Correct!**

The returned function retains access to its outer lexical environment through a closure.

**3. What is the main difference between a time-based rate limiter and our execution limiter?**

A time-based limiter resets or replenishes allowance over time

They are exactly the same

An execution limiter uses setTimeout automatically

**Correct!**

Our implementation blocks after a fixed total number of executions. A time-based limiter tracks when executions occur.

3 of 3 answered

Reset quiz

**Senior developer takeaway:** The most important thing to understand in all five examples is that the returned functions retain access to the variables of their factory function. This is the practical power of closures in JavaScript.
