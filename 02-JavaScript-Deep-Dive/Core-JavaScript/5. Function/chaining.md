***chaining.md***

To implement custom chaining in JavaScript, the key is to ensure that each method returns the same instance of the object (i.e., `this`). This allows you to chain method calls together, as demonstrated in the calculator example you provided. The structure of your `ComputeAmount` function is already well-suited for chaining, but I can explain and refine it further to ensure clarity and correctness.

Let's break down both examples and the key concepts behind them.

### 1. **Calculator Example**

In the first example, we implement a simple calculator class with methods for adding, subtracting, and returning the value.

#### Key Points

- **Class-based Approach**: We use a class (`Calculator`) to hold the accumulator (the running total of the calculations).
- **Chaining**: Each method (`add`, `sub`) returns the instance (`this`), so you can call them in a chain like `.add(5).sub(4)`.
- **Final Value**: The `.val()` method returns the final accumulated result.

#### Code

```javascript
class Calculator {
  constructor(initialValue) {
    this.accumulator = initialValue; // Initialize with the starting value
  }

  add(num) {
    this.accumulator += num; // Add the number to the accumulator
    return this; // Return the current instance to allow chaining
  }

  sub(num) {
    this.accumulator -= num; // Subtract the number from the accumulator
    return this; // Return the current instance to allow chaining
  }

  val() {
    return this.accumulator; // Return the final accumulated value
  }
}

function cal(initialValue) {
  return new Calculator(initialValue); // Start a new Calculator with the initial value
}

var result = cal(2).add(5).sub(4).val(); // Chaining the methods
console.log("Result is : ", result); // Output: 3 (2 + 5 - 4)
```

#### Explanation

- `cal(2)` creates a new `Calculator` instance with an initial value of `2`.
- `.add(5)` adds 5 to the accumulator (`2 + 5 = 7`).
- `.sub(4)` subtracts 4 from the accumulator (`7 - 4 = 3`).
- `.val()` returns the final value (`3`).

### 2. **ComputeAmount Example**

In the second example, we define an object with methods for adding amounts in different units (crore, lac, thousand, etc.). The design pattern is similar to the calculator but focuses on large number computations (crore, lac, thousand, etc.).

#### Key Points

- **Method Chaining**: Each method (`crore`, `lacs`, `thousand`, etc.) modifies the `store` and returns the object itself (`this`), allowing chaining.
- **Units Handling**: We multiply the value by powers of 10 (i.e., crore = `10^7`, lac = `10^5`, etc.).
- **Final Value**: The `.value()` method returns the total value after all operations.

#### Code

```javascript
const ComputeAmount = function () {
  this.store = 0; // Initialize the store with 0

  this.crore = function (val) {
    this.store += val * Math.pow(10, 7); // 1 crore = 10^7
    return this; // Return this instance for chaining
  };

  this.lacs = function (val) {
    this.store += val * Math.pow(10, 5); // 1 lac = 10^5
    return this; // Return this instance for chaining
  };

  this.thousand = function (val) {
    this.store += val * Math.pow(10, 3); // 1 thousand = 10^3
    return this; // Return this instance for chaining
  };

  this.hundred = function (val) {
    this.store += val * Math.pow(10, 2); // 1 hundred = 10^2
    return this; // Return this instance for chaining
  };

  this.ten = function (val) {
    this.store += val * 10; // 1 ten = 10
    return this; // Return this instance for chaining
  };

  this.unit = function (val) {
    this.store += val; // Add the unit value directly
    return this; // Return this instance for chaining
  };

  this.value = function () {
    return this.store; // Return the final accumulated value
  };
};

// Usage Example 1
const amount = new ComputeAmount().lacs(9).lacs(1).thousand(10).ten(1).unit(1).value();
console.log(amount === 1010011); // true

// Usage Example 2
const amount2 = new ComputeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();
console.log(amount2 === 143545000); // true
```

#### Explanation

- `ComputeAmount()` initializes `store` to `0`.
- `.crore(5)` adds `5 * 10^7` to `store`.
- `.lacs(15)` adds `15 * 10^5` to `store`.
- `.thousand(45)` adds `45 * 10^3` to `store`.
- The `.value()` method returns the total calculated value.

### Refactoring and Enhancements

In both examples, the design uses method chaining effectively by returning the object itself (`this`) after each method call. This allows multiple operations to be chained together in a concise manner.

You could make the code more extensible by adding more unit methods, validation, or supporting more complex operations.

For example, adding more units like `million`, `billion`, etc., or even other mathematical operations in the calculator (like `multiply`, `divide`, etc.), could make the system more robust and flexible.

### Conclusion

Both examples demonstrate how to implement method chaining in JavaScript using object-oriented principles (via classes or functions). The key to achieving chaining is returning the current instance of the object (`this`) after each method call, allowing multiple method calls to be chained together.

****************************

# `chaining.md`**&#x20;– Method Chaining in JavaScript**

Your notes explain two important examples of **method chaining**:

1. Calculator using a class.
2. Amount calculator using Indian number units (crore, lakh, thousand, etc.).

Let's understand the concept, execution flow, improvements, and senior-level interview questions.

## **1. What is method chaining?**

Method chaining is a JavaScript technique where we call multiple methods sequentially on the same object.

For example:

```javascript
cal(2)
  .add(5)
  .sub(4)
  .val();
```

Instead of writing:

```javascript
const calculator = cal(2);

calculator.add(5);
calculator.sub(4);

const result = calculator.val();
```

We can perform all operations in one chain.

**The main rule:** Each intermediate method must return the object (`this`) so that the next method can be called.

## **2. Calculator example**

### **Implementation**

```javascript
class Calculator {
  constructor(initialValue = 0) {
    this.accumulator = initialValue;
  }

  add(num) {
    this.accumulator += num;
    return this;
  }

  sub(num) {
    this.accumulator -= num;
    return this;
  }

  multiply(num) {
    this.accumulator *= num;
    return this;
  }

  divide(num) {
    if (num === 0) {
      throw new Error("Cannot divide by zero");
    }

    this.accumulator /= num;
    return this;
  }

  val() {
    return this.accumulator;
  }
}

function cal(initialValue) {
  return new Calculator(initialValue);
}

const result = cal(2)
  .add(5)
  .sub(4)
  .multiply(3)
  .divide(3)
  .val();

console.log(result); // 3
```

### **Step-by-step execution**

**Operation**\
**Accumulator**

cal(2)

## **2**

.add(5)

## **7**

.sub(4)

## **3**

.multiply(3)

## **9**

.divide(3)

## **3**

.val()

## **3**

### **Why does&#x20;**`return this`**&#x20;matter?**

Consider:

```javascript
add(num) {
  this.accumulator += num;
  return this;
}
```

When we execute:

```javascript
cal(2).add(5).sub(4);
```

The execution is conceptually equivalent to:

```javascript
const calculator = cal(2);

const result1 = calculator.add(5);
// result1 is calculator itself

const result2 = result1.sub(4);
// result2 is calculator itself
```

All methods operate on the same instance.

**Interview question:** What happens if we forget `return this`?

```javascript
add(num) {
  this.accumulator += num;
}
```

Then `.add(5)` returns `undefined`, so the next `.sub(4)` causes a TypeError.

## **3. ComputeAmount example – Indian number system**

This example converts units into numeric amounts.

| Unit     | Multiplier |
| -------- | ---------- |
| Crore    | 10,000,000 |
| Lakh     | 100,000    |
| Thousand | 1,000      |
| Hundred  | 100        |
| Ten      | 10         |
| Unit     | 1          |

### **Implementation**

```javascript
class ComputeAmount {
  constructor() {
    this.store = 0;
  }

  crore(value) {
    this.store += value * 10 ** 7;
    return this;
  }

  lacs(value) {
    this.store += value * 10 ** 5;
    return this;
  }

  thousand(value) {
    this.store += value * 10 ** 3;
    return this;
  }

  hundred(value) {
    this.store += value * 10 ** 2;
    return this;
  }

  ten(value) {
    this.store += value * 10;
    return this;
  }

  unit(value) {
    this.store += value;
    return this;
  }

  value() {
    return this.store;
  }
}
```

### **Example 1**

```javascript
const amount = new ComputeAmount()
  .lacs(9)
  .lacs(1)
  .thousand(10)
  .ten(1)
  .unit(1)
  .value();

console.log(amount); // 1010011
```

Calculation:

- 9 lakh = 900,000
- 1 lakh = 100,000
- 10 thousand = 10,000
- 1 ten = 10
- 1 unit = 1

Total = **1,010,011**

### **Example 2**

```javascript
const amount = new ComputeAmount()
  .lacs(15)
  .crore(5)
  .crore(2)
  .lacs(20)
  .thousand(45)
  .crore(7)
  .value();

console.log(amount); // 143545000
```

Calculation:

| Operation   | Amount          |
| ----------- | --------------- |
| 15 lakh     | 1,500,000       |
| 5 crore     | 50,000,000      |
| 2 crore     | 20,000,000      |
| 20 lakh     | 2,000,000       |
| 45 thousand | 45,000          |
| 7 crore     | 70,000,000      |
| **Total**   | **143,545,000** |

## **4. Important improvements for senior interviews**

Your original implementation works, but there are some improvements worth discussing.

### **A. Validate input**

Without validation, the following can produce unexpected results:

```javascript
new ComputeAmount().crore("abc").value();
// NaN
```

Improved version:

```javascript
function validateAmount(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Amount must be a finite number");
  }
}

class ComputeAmount {
  constructor() {
    this.store = 0;
  }

  addUnit(value, multiplier) {
    validateAmount(value);

    this.store += value * multiplier;

    return this;
  }

  crore(value) {
    return this.addUnit(value, 10 ** 7);
  }

  lacs(value) {
    return this.addUnit(value, 10 ** 5);
  }

  thousand(value) {
    return this.addUnit(value, 10 ** 3);
  }

  hundred(value) {
    return this.addUnit(value, 100);
  }

  ten(value) {
    return this.addUnit(value, 10);
  }

  unit(value) {
    return this.addUnit(value, 1);
  }

  value() {
    return this.store;
  }
}
```

Now the common calculation logic is centralized in `addUnit()`.

### **B. Understand mutable vs immutable chaining**

Your examples use mutable chaining.

```javascript
add(num) {
  this.accumulator += num;
  return this;
}
```

This modifies the existing object.

An immutable alternative creates a new object:

```javascript
class ImmutableCalculator {
  constructor(value = 0) {
    this.value = value;
  }

  add(num) {
    return new ImmutableCalculator(this.value + num);
  }

  sub(num) {
    return new ImmutableCalculator(this.value - num);
  }

  val() {
    return this.value;
  }
}

const result = new ImmutableCalculator(2)
  .add(5)
  .sub(4)
  .val();

console.log(result); // 3
```

| Mutable chaining                  | Immutable chaining                  |
| --------------------------------- | ----------------------------------- |
| Modifies same instance            | Creates new instance                |
| Returns `this`                    | Returns new object                  |
| Less object allocation            | More object allocation              |
| Shared references observe changes | Previous instances remain unchanged |

**Senior interview point:** Neither approach is universally better. Choose based on whether shared mutation or immutable value semantics are appropriate.

## **5. Other types of chaining in JavaScript**

Method chaining is not limited to custom classes.

### **A. Array chaining**

```javascript
const result = [1, 2, 3, 4, 5]
  .filter(num => num % 2 === 0)
  .map(num => num * 10)
  .reduce((total, num) => total + num, 0);

console.log(result); // 60
```

### **B. Promise chaining**

```javascript
fetch("/api/products")
  .then(response => response.json())
  .then(data => data.filter(product => product.active))
  .then(products => console.log(products))
  .catch(error => console.error(error));
```

Each `.then()` returns a new Promise, enabling the next method call.

### **C. jQuery-style chaining**

```javascript
$("#myElement")
  .addClass("active")
  .css("color", "blue")
  .hide();
```

Methods return a jQuery collection, allowing further operations.

### **D. Query builder chaining**

```javascript
const query = new QueryBuilder()
  .select("name", "email")
  .from("users")
  .where("active", true)
  .orderBy("name")
  .build();
```

This is a common real-world use case for designing fluent APIs.

## **6. Senior-level interview questions and answers**

**Q1. What is the difference between method chaining and function composition?**

- Method chaining calls methods sequentially on returned objects.
- Function composition combines functions so that one function's output becomes another function's input.

```javascript
// Method chaining
const result = calculator.add(5).sub(2);

// Function composition
const double = x => x * 2;
const increment = x => x + 1;

const result2 = double(increment(5)); // 12
```

**Q2. Can we chain methods if a method returns&#x20;**`undefined`**?**

No, not directly. The next method cannot be accessed on `undefined`.

**Q3. Can static methods participate in instance method chaining?**

Not directly through the returned instance. Static methods belong to the class itself, not its instances. However, a static method can return an instance to begin a chain.

**Q4. What is fluent API design?**

Fluent API design is an approach where methods return objects that allow readable, expressive chained operations.

**Q5. Can asynchronous methods support chaining?**

Yes. Promise-returning methods can be chained with `.then()` or with custom async APIs.

**Q6. What is the difference between&#x20;**`return this`**&#x20;and&#x20;**`return new Calculator()`**?**

`return this` returns the same instance, while `return new Calculator()` creates and returns a new instance.

**Q7. Can arrow functions be used for methods that return&#x20;**`this`**?**

Yes, but be careful: arrow functions do not have their own `this`. They capture `this` from the surrounding lexical scope.

**Q8. Why might immutable chaining be useful in React?**

It avoids mutating shared objects and makes state updates easier to reason about. React relies heavily on immutable state-update patterns and reference comparisons.

## **7. Practice challenges**

**Coding practice checklist**

0/5 completed

**1. Create a calculator supporting add, subtract, multiply, divide, and reset using method chaining.**

Every operation should return the same instance. reset() should restore the initial value.

**2. Implement a StringBuilder class with append(), prepend(), and value().**

Each modification method should return this.

**3. Create a QueryBuilder supporting select(), where(), orderBy(), and build().**

Store query configuration and return this from intermediate methods.

**4. Implement an immutable calculator that supports add() and multiply().**

Return a new calculator instance from every operation.

**5. Create a chainable API that supports asynchronous operations.**

Use Promise-returning methods and consider how the next operation receives the previous result.

**Key takeaway:** Method chaining is primarily about designing methods that return a useful object or value for the next operation. Returning `this` is the common pattern for mutable fluent APIs, but Promise chaining and immutable chaining use different return values.

# **5 JavaScript Method Chaining Coding Challenges – Solutions**

These exercises cover mutable chaining, immutable chaining, fluent API design, classes, and asynchronous Promise chaining.

## **1. Calculator with add, subtract, multiply, divide, and reset**

**Requirement:**

- Support `add()`, `subtract()`, `multiply()`, `divide()`.
- Support `reset()`.
- Every operation returns the same instance.
- `reset()` restores the original initial value.

### **Solution**

```javascript
class Calculator {
  constructor(initialValue = 0) {
    this.initialValue = initialValue;
    this.result = initialValue;
  }

  add(value) {
    this.result += value;
    return this;
  }

  subtract(value) {
    this.result -= value;
    return this;
  }

  multiply(value) {
    this.result *= value;
    return this;
  }

  divide(value) {
    if (value === 0) {
      throw new Error("Cannot divide by zero");
    }

    this.result /= value;
    return this;
  }

  reset() {
    this.result = this.initialValue;
    return this;
  }

  value() {
    return this.result;
  }
}

// Usage
const calculator = new Calculator(10);

const result = calculator
  .add(5)
  .multiply(2)
  .subtract(10)
  .divide(2)
  .value();

console.log(result); // 10

console.log(calculator.reset().value()); // 10
```

### **Dry run**

| Operation    | Calculation           | Result |
| ------------ | --------------------- | ------ |
| Initial      | 10                    | 10     |
| add(5)       | 10 + 5                | 15     |
| multiply(2)  | 15 × 2                | 30     |
| subtract(10) | 30 - 10               | 20     |
| divide(2)    | 20 / 2                | 10     |
| reset()      | Restore initial value | 10     |

### **Interview concept**

Why return `this`?

Because all operations modify the same object and return its reference, allowing the next method to execute on that object.

## **2. StringBuilder with append(), prepend(), and value()**

**Requirement:**

- `append()` adds text to the end.
- `prepend()` adds text to the beginning.
- `value()` returns the final string.
- Modification methods return `this`.

### **Solution**

```javascript
class StringBuilder {
  constructor(initialValue = "") {
    this.text = String(initialValue);
  }

  append(value) {
    this.text += value;
    return this;
  }

  prepend(value) {
    this.text = value + this.text;
    return this;
  }

  value() {
    return this.text;
  }
}

// Usage
const result = new StringBuilder("World")
  .prepend("Hello ")
  .append("!")
  .append(" Welcome")
  .value();

console.log(result);
// Hello World! Welcome
```

### **Dry run**

| Operation          | Current string       |
| ------------------ | -------------------- |
| Initial            | World                |
| prepend("Hello ")  | Hello World          |
| append("!")        | Hello World!         |
| append(" Welcome") | Hello World! Welcome |

### **Additional interview question**

What happens if we call `value()` in the middle of a chain?

```javascript
const builder = new StringBuilder("Hello");

console.log(builder.append(" World").value());
// Hello World

console.log(builder.append(" Again").value());
// Hello World Again
```

`value()` returns a string, not the builder instance. Therefore, it terminates that particular chain.

## **3. QueryBuilder with select(), where(), orderBy(), and build()**

**Real-world scenario:** Suppose we need to dynamically construct SQL queries based on user-selected filters.

**Requirement:**

- `select()` defines selected columns.
- `where()` adds filtering conditions.
- `orderBy()` defines sorting.
- `build()` generates the SQL query.
- Intermediate methods return `this`.

### **Solution**

```javascript
class QueryBuilder {
  constructor() {
    this.columns = [];
    this.table = "";
    this.conditions = [];
    this.sorting = [];
  }

  select(...columns) {
    this.columns = columns;
    return this;
  }

  from(table) {
    this.table = table;
    return this;
  }

  where(column, operator, value) {
    this.conditions.push({
      column,
      operator,
      value
    });

    return this;
  }

  orderBy(column, direction = "ASC") {
    const normalizedDirection = direction.toUpperCase();

    if (!["ASC", "DESC"].includes(normalizedDirection)) {
      throw new Error("Invalid sorting direction");
    }

    this.sorting.push({
      column,
      direction: normalizedDirection
    });

    return this;
  }

  build() {
    if (!this.table) {
      throw new Error("Table name is required");
    }

    const columns = this.columns.length
      ? this.columns.join(", ")
      : "*";

    let query = `SELECT ${columns} FROM ${this.table}`;

    if (this.conditions.length) {
      const whereConditions = this.conditions.map(
        condition =>
          `${condition.column} ${condition.operator} ?`
      );

      query += ` WHERE ${whereConditions.join(" AND ")}`;
    }

    if (this.sorting.length) {
      const orderConditions = this.sorting.map(
        item => `${item.column} ${item.direction}`
      );

      query += ` ORDER BY ${orderConditions.join(", ")}`;
    }

    return {
      query,
      params: this.conditions.map(condition => condition.value)
    };
  }
}

// Usage
const result = new QueryBuilder()
  .select("name", "email")
  .from("users")
  .where("age", ">", 25)
  .where("status", "=", "active")
  .orderBy("name", "ASC")
  .build();

console.log(result);
```

Output:

```javascript
{
  query: "SELECT name, email FROM users WHERE age > ? AND status = ? ORDER BY name ASC",
  params: [25, "active"]
}
```

### **How chaining works**

1

**select()**

Stores selected columns

2

**from()**

Stores table name

3

**where()**

Stores filtering conditions

4

**orderBy()**

Stores sorting configuration

5

**build()**

Generates SQL and parameter values

**Important security point:** This is an educational query builder. Parameterized values help prevent SQL injection, but table names, column names, and operators also need validation or allowlisting. Never execute arbitrary user-supplied identifiers directly.

## **4. Immutable calculator supporting add() and multiply()**

**Requirement:**

- Do not modify the current instance.
- Every operation returns a new calculator instance.
- Previous instances remain unchanged.

### **Solution**

```javascript
class ImmutableCalculator {
  constructor(value = 0) {
    this.result = value;
  }

  add(value) {
    return new ImmutableCalculator(
      this.result + value
    );
  }

  multiply(value) {
    return new ImmutableCalculator(
      this.result * value
    );
  }

  value() {
    return this.result;
  }
}

// Usage
const calculator1 = new ImmutableCalculator(10);

const calculator2 = calculator1.add(5);

const calculator3 = calculator2.multiply(2);

console.log(calculator1.value()); // 10
console.log(calculator2.value()); // 15
console.log(calculator3.value()); // 30
```

### **Understanding object identity**

```javascript
console.log(calculator1 === calculator2); // false
console.log(calculator2 === calculator3); // false
```

Each operation creates a new object.

**Immutable execution flow**

**calculator1**

# **10**

**calculator2**

# **15**

**calculator3**

# **30**

Each calculator is a separate instance. Earlier values remain unchanged.

### **Mutable vs immutable chaining**

| Feature                | Mutable            | Immutable                |
| ---------------------- | ------------------ | ------------------------ |
| Returns                | `this`             | New instance             |
| Changes current object | Yes                | No                       |
| Object allocation      | Usually lower      | New object per operation |
| Previous values        | Overwritten        | Preserved                |
| Useful in              | Stateful utilities | Value-oriented APIs      |

**React connection:** Immutable updates make state changes easier to detect because React can compare object references using `Object.is`.

## **5. Create a chainable API supporting asynchronous operations**

**Requirement:**

Create a chainable API where:

- Each method performs an asynchronous operation.
- The next method receives the previous method's result.
- Errors propagate through the chain.
- The final result can be accessed using a Promise.

**Real-world scenario:** An e-commerce checkout process:

1. Fetch customer details.
2. Calculate order total.
3. Apply discount.
4. Process payment.

### **Solution: Promise-based chain**

```javascript
class AsyncPipeline {
  constructor(initialValue) {
    this.promise = Promise.resolve(initialValue);
  }

  then(callback) {
    this.promise = this.promise.then(callback);
    return this;
  }

  catch(callback) {
    this.promise = this.promise.catch(callback);
    return this;
  }

  finally(callback) {
    this.promise = this.promise.finally(callback);
    return this;
  }

  execute() {
    return this.promise;
  }
}

// Usage
const result = new AsyncPipeline(100)
  .then(async amount => {
    console.log("Initial amount:", amount);

    return amount + 50;
  })
  .then(async amount => {
    console.log("After adding:", amount);

    return amount * 2;
  })
  .then(async amount => {
    console.log("After multiplication:", amount);

    return amount - 100;
  })
  .execute();

result.then(finalValue => {
  console.log("Final result:", finalValue);
});
```

Output:

```plaintext
Initial amount: 100
After adding: 150
After multiplication: 300
Final result: 200
```

### **How it works**

The key statement is:

```javascript
this.promise = this.promise.then(callback);
```

Let's understand:

1. `Promise.resolve(initialValue)` creates the initial Promise.
2. `.then(callback)` processes the previous result.
3. The returned Promise becomes the pipeline's new Promise.
4. The next `.then()` receives the previous callback's resolved value.
5. `.execute()` returns the final Promise.

### **Dry run**

| Step    | Operation            | Value |
| ------- | -------------------- | ----- |
| Initial | Promise.resolve(100) | 100   |
| Step 1  | Add 50               | 150   |
| Step 2  | Multiply by 2        | 300   |
| Step 3  | Subtract 100         | 200   |
| Final   | execute()            | 200   |

### **Error handling**

If any asynchronous operation rejects, the remaining `.then()` success handlers are skipped until a `.catch()` handles the error.

```javascript
new AsyncPipeline(100)
  .then(async amount => {
    return amount + 50;
  })
  .then(async amount => {
    throw new Error("Payment failed");
  })
  .then(async amount => {
    console.log("This will not execute");
    return amount;
  })
  .catch(error => {
    console.error(error.message);
    return 0;
  })
  .then(amount => {
    console.log("Recovered result:", amount);
    return amount;
  })
  .execute();
```

Output:

```plaintext
Payment failed
Recovered result: 0
```

**Senior interview point:** This is a fluent Promise pipeline, not a native Promise subclass. The custom class maintains a Promise internally and returns itself from intermediate methods.

One important design consideration: this pipeline is mutable. Calling `.then()` changes the stored Promise on the same instance. It is designed for sequential chaining, not for independently branching and reusing the same pipeline.

## **Final comparison of all five challenges**

| Challenge            | Chaining approach | Return value               |
| -------------------- | ----------------- | -------------------------- |
| Calculator           | Mutable           | `this`                     |
| StringBuilder        | Mutable           | `this`                     |
| QueryBuilder         | Mutable           | `this`                     |
| Immutable Calculator | Immutable         | New instance               |
| Async Pipeline       | Promise-based     | `this`, then final Promise |

## **Test your understanding**

**Method chaining quiz**

5/5 answered

**1. Why does the mutable calculator return this?**

To create a new object

To continue chaining on the same object

To return the numeric result

**Correct**

Returning this gives the next method access to the same calculator instance.

**2. What does the immutable calculator return from add()?**

The same instance

A new calculator instance

Undefined

**Correct answer: A new calculator instance**

Immutable chaining creates a new instance and leaves the original unchanged.

**3. What does Promise.then() return?**

The original Promise

A new Promise

The callback result directly

**Correct answer: A new Promise**

then() returns a new Promise that adopts the callback's returned value or Promise.

**4. Why use SQL placeholders for values?**

To improve method chaining

To parameterize values and reduce SQL injection risk

To sort records

**Correct**

Parameterized queries keep data separate from SQL syntax.

**5. What happens if an async pipeline step rejects and no catch handles it?**

The next success callback executes normally

The chain remains rejected

The Promise resolves to undefined

**Correct answer: The chain remains rejected**

A rejection propagates through success handlers until a rejection handler catches it.

Submit answers

# **2/5 correct**

Retry quiz

**Interview tip:** Be prepared to explain not only how chaining works, but also object identity, mutation, immutability, Promise propagation, and error handling. These distinctions help demonstrate senior-level JavaScript understanding.

# **Senior JavaScript Interview: Method Chaining, Object Identity, Mutation, Immutability, Promises and Error Handling**

These concepts are closely connected. Understanding them helps you design reusable JavaScript APIs and explain how JavaScript behaves internally during method chaining.

Let's understand each concept with practical examples.

## **1. How does method chaining work?**

Method chaining allows us to call multiple methods sequentially on the same object or on objects returned by previous methods.

Example:

```javascript
class Calculator {
  constructor(value) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this;
  }

  subtract(num) {
    this.value -= num;
    return this;
  }

  multiply(num) {
    this.value *= num;
    return this;
  }

  result() {
    return this.value;
  }
}

const result = new Calculator(10)
  .add(5)
  .subtract(3)
  .multiply(2)
  .result();

console.log(result); // 24
```

### **How JavaScript executes it**

```javascript
const calculator = new Calculator(10);

calculator.add(5);
calculator.subtract(3);
calculator.multiply(2);

const result = calculator.result();
```

Why does chaining work?

Because each intermediate method returns `this`, which represents the current object.

The next method is therefore called on the same object.

**Interview answer:** Method chaining works by returning an object or another chainable value from each method, allowing subsequent method calls on that returned value.

## **2. What is object identity?**

Object identity means whether two variables refer to the exact same object in memory.

JavaScript compares objects by reference, not by their contents.

### **Example 1: Same object identity**

```javascript
const user1 = {
  name: "John"
};

const user2 = user1;

console.log(user1 === user2); // true
```

Both variables refer to the same object.

**Object reference**

**user1**

**user2**

Same object

### **Example 2: Different object identity**

```javascript
const user1 = {
  name: "John"
};

const user2 = {
  name: "John"
};

console.log(user1 === user2); // false
```

Although both objects have identical properties, they are different objects.

### **Object identity in method chaining**

```javascript
class Calculator {
  constructor(value) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this;
  }
}

const calculator = new Calculator(10);

const result = calculator.add(5);

console.log(calculator === result); // true
```

Why is the result `true`?

Because `add()` returns the same object using `return this`.

**Senior interview point:** React uses reference comparisons such as `Object.is()` in state updates, Hook dependency comparisons, and default `React.memo` prop comparisons. Object identity therefore matters for rendering optimizations.

## **3. What is mutation in JavaScript?**

Mutation means modifying an existing object's properties or values without creating a new object.

### **Example**

```javascript
const user = {
  name: "John",
  age: 25
};

user.age = 30;

console.log(user);
// { name: "John", age: 30 }
```

We modified the existing object.

Notice that `const` does not prevent mutation. It only prevents reassignment of the variable.

### **Mutation in method chaining**

```javascript
class Calculator {
  constructor(value) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this;
  }
}

const calculator = new Calculator(10);

calculator.add(5);

console.log(calculator.value); // 15
```

The original calculator object has changed.

### **Important: Multiple references see the mutation**

```javascript
const calculator1 = new Calculator(10);

const calculator2 = calculator1;

calculator1.add(5);

console.log(calculator1.value); // 15
console.log(calculator2.value); // 15
```

Why?

Both variables reference the same object.

**Real-world scenario:** Imagine two React components share a reference to the same user object. If one component mutates that object directly, the other component can observe the changed data even though its own state setter was never called.

This can make applications difficult to debug.

## **4. What is immutability in JavaScript?**

Immutability means not modifying an existing value. Instead, create a new value containing the required changes.

### **Mutable example**

```javascript
const user = {
  name: "John",
  age: 25
};

user.age = 30;

console.log(user.age); // 30
```

### **Immutable example**

```javascript
const user1 = {
  name: "John",
  age: 25
};

const user2 = {
  ...user1,
  age: 30
};

console.log(user1.age); // 25
console.log(user2.age); // 30

console.log(user1 === user2); // false
```

The original object remains unchanged.

### **Immutable method chaining**

```javascript
class ImmutableCalculator {
  constructor(value) {
    this.value = value;
  }

  add(num) {
    return new ImmutableCalculator(
      this.value + num
    );
  }

  multiply(num) {
    return new ImmutableCalculator(
      this.value * num
    );
  }

  result() {
    return this.value;
  }
}

const calculator1 = new ImmutableCalculator(10);

const calculator2 = calculator1.add(5);

const calculator3 = calculator2.multiply(2);

console.log(calculator1.result()); // 10
console.log(calculator2.result()); // 15
console.log(calculator3.result()); // 30
```

### **Object identity comparison**

```javascript
console.log(calculator1 === calculator2); // false
console.log(calculator2 === calculator3); // false
```

Each operation creates a new instance.

### **Mutable vs immutable**

| Feature           | Mutable                                  | Immutable              |
| ----------------- | ---------------------------------------- | ---------------------- |
| Existing object   | Modified                                 | Unchanged              |
| Object identity   | Same                                     | New identity           |
| Method return     | Usually `this`                           | Usually new object     |
| Memory allocation | Usually lower                            | Usually higher         |
| Debugging         | Shared changes can be difficult to track | Easier to reason about |
| React state       | Avoid direct mutation                    | Preferred approach     |

### **React example: Why immutability matters**

Incorrect:

```javascript
const [user, setUser] = useState({
  name: "John",
  age: 25
});

function updateAge() {
  user.age = 30;

  setUser(user);
}
```

The problem is that `user` retains the same object reference.

React can skip the state update because the new state is `Object.is`-equal to the previous state.

Correct:

```javascript
const [user, setUser] = useState({
  name: "John",
  age: 25
});

function updateAge() {
  setUser(previousUser => ({
    ...previousUser,
    age: 30
  }));
}
```

Now a new object is created, allowing React to detect the changed state.

**Senior interview point:** Immutability is especially important in React because reference equality is used in several rendering and optimization decisions. It is a programming discipline, not a requirement that every JavaScript object must be immutable.

## **5. What is Promise propagation?**

Promise propagation describes how resolved values and rejected errors move through a Promise chain.

Let's understand both.

### **A. Successful Promise propagation**

```javascript
Promise.resolve(10)
  .then(value => {
    console.log(value); // 10

    return value + 5;
  })
  .then(value => {
    console.log(value); // 15

    return value * 2;
  })
  .then(value => {
    console.log(value); // 30
  });
```

### **Execution flow**

**Promise.resolve(10)**

Value passed forward

**10**

**First then()**

Value passed forward

**15**

**Second then()**

Value passed forward

**30**

**Final then()**

Value passed forward

**undefined (no explicit return)**

Each `.then()` returns a new Promise.

The value returned by one callback becomes the resolved value for the next `.then()`.

### **B. Returning another Promise**

```javascript
Promise.resolve(10)
  .then(value => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(value + 5);
      }, 1000);
    });
  })
  .then(value => {
    console.log(value); // 15
  });
```

The next `.then()` waits for the returned Promise to settle.

This is called Promise adoption or assimilation.

### **C. Rejection propagation**

```javascript
Promise.resolve(10)
  .then(value => {
    console.log("Step 1:", value);

    throw new Error("Something went wrong");
  })
  .then(value => {
    console.log("Step 2:", value);
  })
  .catch(error => {
    console.log("Error:", error.message);
  });
```

Output:

```plaintext
Step 1: 10
Error: Something went wrong
```

The second success handler is skipped because the previous Promise was rejected.

**Interview answer:** Promise propagation means a returned value or Promise flows to the next `.then()`, while an unhandled rejection flows through the chain until a rejection handler handles it.

## **6. What is error handling in method chaining?**

Error handling ensures that failures in one operation do not cause unexpected behavior throughout the application.

There are two important patterns.

### **A. Synchronous method chaining errors**

Consider a calculator that divides by zero.

```javascript
class Calculator {
  constructor(value) {
    this.value = value;
  }

  divide(num) {
    if (num === 0) {
      throw new Error("Cannot divide by zero");
    }

    this.value /= num;
    return this;
  }

  add(num) {
    this.value += num;
    return this;
  }

  result() {
    return this.value;
  }
}

try {
  const result = new Calculator(100)
    .divide(0)
    .add(10)
    .result();

  console.log(result);
} catch (error) {
  console.error(error.message);
}
```

Output:

```plaintext
Cannot divide by zero
```

The error interrupts normal synchronous execution. The subsequent `.add()` and `.result()` calls do not execute.

### **B. Asynchronous method chaining errors**

```javascript
Promise.resolve(100)
  .then(value => {
    return value / 2;
  })
  .then(value => {
    throw new Error("Payment failed");
  })
  .then(value => {
    console.log("Success:", value);
  })
  .catch(error => {
    console.error(error.message);
  });
```

Output:

```plaintext
Payment failed
```

The `.catch()` handles the rejection.

### **C. Recovering from errors**

A `.catch()` can return a fallback value.

```javascript
Promise.resolve(100)
  .then(value => {
    throw new Error("API failed");
  })
  .catch(error => {
    console.log(error.message);

    return 0;
  })
  .then(value => {
    console.log("Final value:", value);
  });
```

Output:

```plaintext
API failed
Final value: 0
```

After returning `0`, the chain becomes fulfilled again, so the next `.then()` executes.

### **Important difference**

| Synchronous errors                            | Promise errors                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------- |
| Usually handled with `try/catch`              | Handled with `.catch()` or `try/catch` around `await`                               |
| `throw` interrupts current execution          | Rejection propagates through Promise chain                                          |
| Subsequent synchronous statements are skipped | Subsequent success handlers are skipped                                             |
| Can be caught by surrounding `try/catch`      | Must be awaited or have a rejection handler to be caught by surrounding `try/catch` |

## **7. Putting everything together: Real-world checkout example**

Let's combine method chaining, object identity, immutability, Promise propagation, and error handling.

**Scenario:** An e-commerce checkout system.

The checkout process:

1. Start with order amount.
2. Apply discount.
3. Calculate tax.
4. Process payment asynchronously.
5. Return the payment result.

```javascript
class Checkout {
  constructor(amount) {
    this.amount = amount;
  }

  discount(percent) {
    return new Checkout(
      this.amount - this.amount * percent / 100
    );
  }

  addTax(percent) {
    return new Checkout(
      this.amount + this.amount * percent / 100
    );
  }

  async pay() {
    if (this.amount <= 0) {
      throw new Error("Invalid payment amount");
    }

    // Simulate payment processing
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({
          status: "success",
          amount: this.amount
        });
      }, 1000);
    });
  }
}

const checkout = new Checkout(1000);

checkout
  .discount(10)
  .addTax(18)
  .pay()
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error(error.message);
  });
```

Output:

```javascript
{
  status: "success",
  amount: 1062
}
```

### **What concepts are demonstrated?**

| Concept             | Implementation                                   |
| ------------------- | ------------------------------------------------ |
| Method chaining     | `.discount().addTax().pay()`                     |
| Immutability        | Each calculation creates a new Checkout instance |
| Object identity     | Each calculation returns a different instance    |
| Promise propagation | `.pay()` returns a Promise                       |
| Error handling      | `.catch()` handles payment errors                |

Notice that the first two methods return `Checkout` objects, but `pay()` returns a Promise. Therefore, after calling `.pay()`, we use Promise methods rather than calling another Checkout method directly.

This is an important distinction in designing fluent APIs.

## **8. Senior interview questions – Quick revision**

| Interview question                                                  | Expected answer                                                       |
| ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Why does `return this` enable chaining?                             | Returns the same object reference.                                    |
| How do you check object identity?                                   | `===` or `Object.is()`.                                               |
| Does `const` prevent object mutation?                               | No, it prevents reassignment of the binding.                          |
| Why is immutability important in React?                             | Helps reference-based change detection and predictable state updates. |
| Does `.then()` return the original Promise?                         | No, it returns a new Promise.                                         |
| What happens if a `.then()` callback throws?                        | The returned Promise becomes rejected.                                |
| What happens after `.catch()` returns a value?                      | The next Promise becomes fulfilled with that value.                   |
| Can a synchronous `try/catch` catch an unawaited Promise rejection? | No.                                                                   |
| Can method chaining return different object types?                  | Yes, but each next method must exist on the returned value.           |
| What is a fluent API?                                               | An API designed for readable chained method calls.                    |

## **9. Test your understanding**

**Senior JavaScript knowledge check**

7/7 answered

**1. Two variables reference the same object. What does user1 === user2 return?**

true

false

undefined

**Correct answer: true**

Object equality checks reference identity.

**2. What happens when a mutable chained method returns this?**

A new object is created

The same instance is returned

A Promise is returned

**Correct**

this refers to the current object.

**3. Why can direct React state mutation cause problems?**

It always throws an error

The reference stays the same, so React may skip the update

It creates too many objects

**Correct**

React can bail out when the next state is Object.is-equal to the current state.

**4. What does a Promise .then() return?**

The original Promise

A new Promise

Always a number

**Correct answer: A new Promise**

Each then() call returns a new Promise.

**5. What happens when a Promise rejection is not caught?**

It automatically becomes fulfilled

It propagates through the Promise chain

The next success handler always executes

**Correct answer: It propagates through the Promise chain**

A rejection propagates until a rejection handler handles it.

**6. An immutable calculator's add() returns a new instance. What happens to the original instance?**

It is modified

It remains unchanged

It becomes undefined

**Correct**

Immutable operations preserve the original object.

**7. Can a synchronous try/catch catch a rejected Promise that is not awaited?**

Yes, always

No

Only in React

**Correct answer: No**

A rejection is asynchronous; use await inside try/catch or attach catch().

Submit answers

# **3/7 correct**

Try again

**My recommendation for senior interviews:** Focus especially on the difference between object identity and object contents, why immutable updates matter in React, and how Promise rejection travels through a chain. These concepts frequently appear together in real-world debugging and coding rounds.
