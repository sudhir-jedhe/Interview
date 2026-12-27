To combine **infinite currying** (calling a function repeatedly with parentheses like `calc(2)(3)`) with **method chaining** (calling named methods like `.add()`, `.sub()`, `.mul()`), you create an object or function that exposes chainable methods and continuously returns itself or a clone of itself until an extraction trigger (like `.value()` or `valueOf`) is called.

Here are the two best ways to implement this pattern:

---

### Approach 1: Callable Function with Method Properties (Hybrid Currying + Chaining)

This pattern allows you to **mix arbitrary calls**: you can invoke it directly via parentheses `calc(2)(3)` or via explicit methods `.add(4).sub(1).mul(2)` in any order.

```javascript
function compute(initialValue = 0) {
  let currentVal = initialValue;

  // The callable function for parenthetical currying: compute(1)(2)(3)
  function inner(...args) {
    if (args.length > 0) {
      currentVal += args.reduce((acc, n) => acc + n, 0);
    }
    return inner;
  }

  // Method chaining attachments
  inner.add = function (...args) {
    currentVal += args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.sub = function (...args) {
    currentVal -= args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.mul = function (...args) {
    currentVal *= args.reduce((acc, n) => acc * n, 1);
    return inner;
  };

  inner.div = function (...args) {
    for (const n of args) {
      currentVal /= n;
    }
    return inner;
  };

  // Explicit value extraction
  inner.value = function () {
    return currentVal;
  };

  // Implicit value conversion (for string/math coercion)
  inner.valueOf = function () {
    return currentVal;
  };

  inner.toString = function () {
    return String(currentVal);
  };

  return inner;
}

// 1. Pure Parenthetical Currying
console.log(compute(10)(5)(2).value()); // 17

// 2. Pure Method Chaining
console.log(compute(10).add(5).sub(3).mul(2).value()); // 24

// 3. Mixed Invocation (Infinite currying interspersed with methods)
console.log(compute(5)(5).mul(2).sub(4)(10).value()); // ( (5 + 5) * 2 - 4 ) + 10 = 26

// 4. Automatic Value Coercion via valueOf
console.log(+compute(2).add(8).mul(4)); // 40
console.log(compute(10)(5) == 15);      // true

```

---

### Approach 2: Immutable / Pure Object-Oriented Builder

If you want **immutability** (so each chain step returns a *new* instance without mutating the parent step), use a class-based or closure-based builder:

```javascript
class Calculator {
  constructor(val = 0) {
    this._val = val;
  }

  add(...nums) {
    const sum = nums.reduce((acc, n) => acc + n, 0);
    return new Calculator(this._val + sum);
  }

  sub(...nums) {
    const sum = nums.reduce((acc, n) => acc + n, 0);
    return new Calculator(this._val - sum);
  }

  mul(...nums) {
    const prod = nums.reduce((acc, n) => acc * n, 1);
    return new Calculator(this._val * prod);
  }

  div(...nums) {
    const res = nums.reduce((acc, n) => acc / n, this._val);
    return new Calculator(res);
  }

  value() {
    return this._val;
  }

  valueOf() {
    return this._val;
  }
}

const calc = (init = 0) => new Calculator(init);

// Intermediate states are reusable without side effects
const base = calc(10).add(5); // 15

console.log(base.mul(2).value()); // 30
console.log(base.sub(5).value()); // 10
console.log(base.value());        // 15 (base remains unmutated)

```

---

### Key Interview Takeaways

1. **Returning `this` vs Returning `inner`:** In JavaScript, functions are first-class objects. Attaching properties/methods directly to a function reference (`inner.add = ...`) allows the returned reference to be **both callable with `()` and indexable with `.**`.
2. **Termination:** Infinite currying has no fixed arity (`fn.length`), so it requires an explicit termination mechanism:

* **Explicit method:** `.value()` or `()` with no arguments.
* **Implicit coercion:** Overriding `valueOf` or `Symbol.toPrimitive` so JavaScript converts it to a primitive when used with `+`, `==`, or template strings.

1. **Variadic Inputs:** Using `...args` and `reduce` inside each chained method ensures operations can accept any number of arguments per call (e.g., `.add(1, 2, 3)`).

***************

# **Infinite Currying + Method Chaining in JavaScript**

This is a common senior JavaScript interview problem because it combines several important concepts:

1. Infinite currying.
2. Function objects and first-class functions.
3. Method chaining.
4. Closures and lexical scope.
5. Returning `this` versus returning a function reference.
6. JavaScript type coercion (`valueOf`, `toString`, `Symbol.toPrimitive`).
7. Mutable versus immutable implementations.

Your two approaches demonstrate different design patterns. However, there is one important distinction:

* **Approach 1** supports both repeated function calls and named method chaining using the same callable function.
* **Approach 2** supports immutable method chaining, but it does not support `calc(2)(3)` because the returned `Calculator` instance is not callable.

Let's understand both approaches.

## **1. Understanding infinite currying**

Currying transforms a function that accepts multiple arguments into a sequence of function calls, each accepting arguments.

Normal function:

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add(2, 3, 4)); // 9
```

Curried function:

```javascript
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(2)(3)(4)); // 9
```

Infinite currying removes the fixed number of arguments.

```javascript
function add(a) {
  let sum = a;

  function inner(b) {
    sum += b;
    return inner;
  }

  return inner;
}
```

Usage:

```javascript
console.log(add(2)(3)(4)(5));
```

This does not directly produce the number `14`. It returns a function.

We need a termination mechanism:

```javascript
function add(a) {
  let sum = a;

  function inner(b) {
    if (b === undefined) {
      return sum;
    }

    sum += b;
    return inner;
  }

  return inner;
}

console.log(add(2)(3)(4)(5)()); // 14
```

The empty function call `()` terminates the chain.

## **2. Understanding method chaining**

Method chaining means returning an object from a method so that another method can be called on it.

```javascript
const calculator = {
  value: 10,

  add(num) {
    this.value += num;
    return this;
  },

  sub(num) {
    this.value -= num;
    return this;
  },

  mul(num) {
    this.value *= num;
    return this;
  }
};

console.log(
  calculator.add(5).sub(3).mul(2).value
);
```

Output:

```plaintext
24
```

The important statement is:

```javascript
return this;
```

It returns the current object, allowing the next method to execute on the same object.

## **3. Approach 1 – Callable function with method properties**

Supports both patterns

This is the most interesting implementation because JavaScript functions are also objects.

That means we can:

* Call a function using parentheses.
* Attach properties to that function.
* Attach methods to that function.
* Return the same function reference after every operation.

### **Code**

```javascript
function compute(initialValue = 0) {
  let currentVal = initialValue;

  function inner(...args) {
    if (args.length > 0) {
      currentVal += args.reduce((acc, n) => acc + n, 0);
    }

    return inner;
  }

  inner.add = function (...args) {
    currentVal += args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.sub = function (...args) {
    currentVal -= args.reduce((acc, n) => acc + n, 0);
    return inner;
  };

  inner.mul = function (...args) {
    currentVal *= args.reduce((acc, n) => acc * n, 1);
    return inner;
  };

  inner.div = function (...args) {
    for (const n of args) {
      currentVal /= n;
    }

    return inner;
  };

  inner.value = function () {
    return currentVal;
  };

  inner.valueOf = function () {
    return currentVal;
  };

  inner.toString = function () {
    return String(currentVal);
  };

  return inner;
}
```

### **Architecture**

**inner – Callable Function**

Holds currentVal in its closure

**Function calls**

inner(2)

inner(3)

inner(4)

**Attached methods**

inner.add()

inner.sub()

inner.mul()

**Shared currentVal**

# **10**

Updated by every operation

**Value extraction**

inner.value() / valueOf() / toString()

### **A. Understanding the closure**

```javascript
function compute(initialValue = 0) {
  let currentVal = initialValue;

  function inner(...args) {
    currentVal += args.reduce((acc, n) => acc + n, 0);
    return inner;
  }

  return inner;
}
```

Here, `currentVal` is a local variable of `compute()`.

The inner function can access and modify it because of a closure.

For example:

```javascript
const result = compute(10);

result(5);
result(3);

console.log(result.value());
```

Conceptually:

| Operation     | `currentVal` |
| ------------- | ------------ |
| Initial value | 10           |
| `result(5)`   | 15           |
| `result(3)`   | 18           |

Each invocation modifies the same variable.

### **B. Why return&#x20;**`inner`**&#x20;instead of&#x20;**`this`**?**

```javascript
function inner(...args) {
  currentVal += args.reduce((acc, n) => acc + n, 0);
  return inner;
}
```

The function returns itself.

This enables:

```javascript
compute(2)(3)(4)(5);
```

The execution is equivalent to:

```javascript
const result = compute(2);

result(3);
result(4);
result(5);
```

Every call returns the same function reference.

The distinction:

| `return inner`                        | `return this`                            |
| ------------------------------------- | ---------------------------------------- |
| Returns the named inner function      | Returns the current `this` value         |
| Useful for callable function chaining | Commonly used for object method chaining |
| Does not depend on invocation context | Depends on how the function is called    |

### **C. Why attach methods to a function?**

```javascript
inner.add = function (...args) {
  currentVal += args.reduce((acc, n) => acc + n, 0);
  return inner;
};
```

In JavaScript, functions are objects.

For example:

```javascript
function greet() {
  console.log("Hello");
}

greet.message = "Welcome";

greet.showMessage = function () {
  console.log(this.message);
};

greet();
greet.showMessage();
```

Output:

```plaintext
Hello
Welcome
```

Therefore, we can attach `add`, `sub`, `mul`, and `div` directly to `inner`.

The returned value is both callable and has methods.

### **D. Understanding mixed invocation**

```javascript
compute(5)(5).mul(2).sub(4)(10).value();
```

Execution:

| Step | Operation    | Current value |
| ---- | ------------ | ------------- |
| 1    | `compute(5)` | 5             |
| 2    | `(5)`        | 10            |
| 3    | `.mul(2)`    | 20            |
| 4    | `.sub(4)`    | 16            |
| 5    | `(10)`       | 26            |
| 6    | `.value()`   | 26            |

Output:

```plaintext
26
```

The same function reference is returned after every operation, so both calling styles can be mixed.

## **4. Understanding&#x20;**`value()`**,&#x20;**`valueOf()`**, and&#x20;**`toString()`

These three methods have different purposes.

### **A. Explicit extraction using&#x20;**`value()`

```javascript
inner.value = function () {
  return currentVal;
};
```

Usage:

```javascript
console.log(compute(10).add(5).value());
```

Output:

```plaintext
15
```

This is explicit extraction. The caller deliberately requests the calculated value.

### **B. Implicit numeric conversion using&#x20;**`valueOf()`

```javascript
inner.valueOf = function () {
  return currentVal;
};
```

Usage:

```javascript
console.log(+compute(2).add(8).mul(4));
```

Output:

```plaintext
40
```

Why?

The unary `+` operator attempts to convert the function object into a primitive number.

JavaScript invokes its primitive-conversion process, which can call `valueOf()`.

The returned value is:

```javascript
40
```

### **C. String conversion using&#x20;**`toString()`

```javascript
inner.toString = function () {
  return String(currentVal);
};
```

Usage:

```javascript
console.log(String(compute(10).add(5)));
```

Output:

```plaintext
15
```

This provides a string representation of the current value.

### **D. Modern alternative:&#x20;**`Symbol.toPrimitive`

JavaScript also provides `Symbol.toPrimitive`, which gives explicit control over primitive conversion.

```javascript
inner[Symbol.toPrimitive] = function (hint) {
  if (hint === "string") {
    return String(currentVal);
  }

  return currentVal;
};
```

Now:

```javascript
const result = compute(10).add(5);

console.log(+result);       // 15
console.log(`${result}`);   // "15"
console.log(result + 5);    // 20
```

`Symbol.toPrimitive` takes precedence over `valueOf()` and `toString()` during ordinary primitive conversion.

**Important interview point:** `valueOf()` and `toString()` are not universally called in the same order. The conversion hint and the operator determine the conversion process.

## **5. Approach 2 – Immutable method chaining**

Immutable approach

The second approach follows a different design philosophy.

Instead of modifying the existing calculator, every operation creates and returns a new calculator instance.

### **Code**

```javascript
class Calculator {
  constructor(val = 0) {
    this._val = val;
  }

  add(...nums) {
    const sum = nums.reduce((acc, n) => acc + n, 0);

    return new Calculator(this._val + sum);
  }

  sub(...nums) {
    const sum = nums.reduce((acc, n) => acc + n, 0);

    return new Calculator(this._val - sum);
  }

  mul(...nums) {
    const product = nums.reduce((acc, n) => acc * n, 1);

    return new Calculator(this._val * product);
  }

  div(...nums) {
    const result = nums.reduce(
      (acc, n) => acc / n,
      this._val
    );

    return new Calculator(result);
  }

  value() {
    return this._val;
  }

  valueOf() {
    return this._val;
  }
}

const calc = (initialValue = 0) =>
  new Calculator(initialValue);
```

### **A. Understanding immutability**

```javascript
const base = calc(10).add(5);
```

The execution is:

1. `calc(10)` creates a Calculator instance with value `10`.
2. `.add(5)` calculates `15`.
3. `.add()` returns a new Calculator instance containing `15`.
4. The original instance remains unchanged.

Now:

```javascript
const result1 = base.mul(2);
const result2 = base.sub(5);

console.log(base.value());    // 15
console.log(result1.value()); // 30
console.log(result2.value()); // 10
```

**Immutable calculation flow**

**base**

# **15**

Original instance remains unchanged

**base.mul(2)**

# **30**

New instance

**base.sub(5)**

# **10**

New instance

### **B. Why is this approach useful?**

It allows you to reuse intermediate calculation states without worrying that another operation will modify them.

This is useful in:

* Functional programming.
* State management.
* Configuration builders.
* Query builders.
* Financial calculation engines.

**Important limitation:** This class supports method chaining but not infinite function-call currying.

```javascript
calc(2).add(3).value(); // 5
```

But:

```javascript
calc(2)(3);
```

throws a `TypeError` because a Calculator instance is not callable.

Also, the class does not override `toString()`. Therefore, string interpolation of a Calculator instance will normally produce `"[object Object]"`. You can add `Symbol.toPrimitive` if implicit string conversion is required.

## **6. Mutable vs immutable approach**

| Feature                      | Approach 1                     | Approach 2                    |
| ---------------------------- | ------------------------------ | ----------------------------- |
| Design                       | Mutable                        | Immutable                     |
| Implementation               | Function with attached methods | Class                         |
| Infinite currying            | Yes                            | No                            |
| Method chaining              | Yes                            | Yes                           |
| Mixed calls and methods      | Yes                            | No                            |
| State update                 | Modifies `currentVal`          | Creates new instance          |
| Closure                      | Yes                            | Not required for stored state |
| Reusable intermediate states | Requires care                  | Naturally supported           |
| Value extraction             | `.value()`                     | `.value()`                    |

## **7. Important improvements to Approach 1**

There are a few edge cases worth addressing.

**Empty calls:** In your implementation, `compute(5)()` simply returns the same function without terminating the chain. This is fine because you use `.value()` for extraction. If you want `compute(5)(2)()` to terminate, you can add a no-argument check.

**Division by zero:** JavaScript returns `Infinity` or `-Infinity` for nonzero numbers divided by zero. Decide whether your calculator should allow this or throw an error.

**Mutable aliases:** Because Approach 1 returns the same function reference, saved references share the same state.

```javascript
const first = compute(10);
const second = first.add(5);

console.log(first.value());  // 15
console.log(second.value()); // 15
```

Both variables refer to the same callable function.

## **8. Improved hybrid implementation**

Here is a slightly cleaner version with explicit extraction and primitive conversion.

```javascript
function compute(initialValue = 0) {
  let currentValue = initialValue;

  function inner(...args) {
    currentValue += args.reduce((sum, n) => sum + n, 0);
    return inner;
  }

  inner.add = (...args) => {
    currentValue += args.reduce((sum, n) => sum + n, 0);
    return inner;
  };

  inner.sub = (...args) => {
    currentValue -= args.reduce((sum, n) => sum + n, 0);
    return inner;
  };

  inner.mul = (...args) => {
    currentValue *= args.reduce((product, n) => product * n, 1);
    return inner;
  };

  inner.div = (...args) => {
    for (const n of args) {
      if (n === 0) {
        throw new Error("Division by zero");
      }

      currentValue /= n;
    }

    return inner;
  };

  inner.value = () => currentValue;

  inner[Symbol.toPrimitive] = (hint) => {
    return hint === "string"
      ? String(currentValue)
      : currentValue;
  };

  return inner;
}
```

Test:

```javascript
console.log(compute(10)(5)(2).value());
// 17

console.log(compute(10).add(5).sub(3).mul(2).value());
// 24

console.log(compute(5)(5).mul(2).sub(4)(10).value());
// 26

console.log(+compute(2).add(8).mul(4));
// 40

console.log(`${compute(10).add(5)}`);
// "15"
```

## **9. Senior JavaScript interview questions**

**Q1. Can a JavaScript function have properties and methods?**

Yes. Functions are objects, so properties and methods can be attached to them.

**Q2. What is the difference between currying and method chaining?**

Currying transforms function arguments into sequential function calls. Method chaining returns an object or function that exposes additional methods.

**Q3. Why does Approach 1 return&#x20;**`inner`**?**

To allow the same function to be called repeatedly and to access its attached methods.

**Q4. Why does Approach 2 return&#x20;**`new Calculator()`**&#x20;instead of&#x20;**`this`**?**

To avoid modifying the existing instance and preserve immutability.

**Q5. What is the difference between&#x20;**`valueOf()`**&#x20;and&#x20;**`toString()`**?**

`valueOf()` provides a primitive representation, often useful for numeric operations. `toString()` provides a string representation.

**Q6. What is&#x20;**`Symbol.toPrimitive`**?**

It is a well-known symbol that lets an object define how it converts into a primitive value for numeric, string, or default conversion.

**Q7. Is Approach 1 truly currying?**

More precisely, it is an infinite-argument accumulation pattern or variadic chaining. Traditional currying transforms a multi-parameter function into nested single-parameter functions. This implementation accepts multiple arguments per call and accumulates them.

**Q8. Which approach would you choose for a reusable calculator?**

For a calculator where intermediate states should be reusable, I would choose the immutable approach. If the requirement explicitly asks for both `compute(2)(3)` and `.add(4).sub(1)`, I would use the callable-function approach.

## **10. Quick revision**

| Concept              | Remember                            |
| -------------------- | ----------------------------------- |
| Infinite currying    | Repeated function calls             |
| Method chaining      | Repeated method calls               |
| Closure              | Preserves access to `currentVal`    |
| `return inner`       | Returns the callable function       |
| `return this`        | Returns the current object          |
| Function properties  | Functions can have attached methods |
| `value()`            | Explicitly extracts the result      |
| `valueOf()`          | Supports primitive conversion       |
| `toString()`         | Supports string conversion          |
| `Symbol.toPrimitive` | Controls primitive conversion       |
| Mutable              | Updates the existing state          |
| Immutable            | Returns a new instance              |

**Most important senior interview takeaway:** The key to combining infinite currying and method chaining is understanding that a JavaScript function is also an object. By attaching methods to a callable function and returning the same function reference, you can support both `compute(2)(3)` and `compute(2).add(3)` using one shared closure.
