# **JavaScript Closure vs&#x20;**`bind()`**&#x20;Method**

Both closures and `bind()` help preserve information for later function execution, but they solve different problems.

- **Closure:** Remembers variables from its outer lexical scope.
- **bind():** Creates a new function with a predefined `this` value and optionally pre-filled arguments.

## **1. Closure example**

A closure allows an inner function to access variables from its outer function, even after the outer function has finished executing.

```javascript
function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```

**What happens?**

1. `outer()` creates `count`.
2. `inner()` is returned.
3. `outer()` finishes execution.
4. `inner()` still remembers `count`.
5. Every call updates the same variable.

Key point

&#x20;Closure preserves access to the lexical environment.

## **2. bind() example**

The `bind()` method creates a new function with a permanently bound `this` value.

```javascript
const user = {
  name: "Sudhir",
};

function greet() {
  console.log(`Hello ${this.name}`);
}

const boundGreet = greet.bind(user);

boundGreet(); // Hello Sudhir
```

**What happens?**

1. `greet` is a normal function.
2. `bind(user)` creates a new function.
3. The new function uses `user` as its `this`.
4. Calling it prints the user's name.

## **3. Difference between closure and bind()**

| Feature               | Closure                            | bind()                      |
| --------------------- | ---------------------------------- | --------------------------- |
| Purpose               | Preserve access to outer variables | Fix `this` value            |
| Mechanism             | Lexical scope                      | Function method             |
| Creates new function? | Commonly returns an inner function | Yes                         |
| Remembers variables?  | Yes                                | Not through lexical closure |
| Fixes `this`?         | Not automatically                  | Yes                         |
| Partial application   | Can be implemented                 | Built in                    |
| Common use            | Private state                      | Event handlers, callbacks   |

## **4. Can bind() also pass arguments?**

Yes. This is called partial application.

```javascript
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5)); // 10
console.log(double(10)); // 20
```

Here:

- `null` is the `this` argument.
- `2` is the first pre-filled argument.
- The remaining argument is supplied when calling `double()`.

## **5. Can we achieve bind-like behavior using closures?**

Yes.

```javascript
function customBind(fn, context, ...fixedArgs) {
  return function (...laterArgs) {
    return fn.apply(context, [...fixedArgs, ...laterArgs]);
  };
}

const user = {
  name: "Sudhir",
};

function greet(message) {
  console.log(`${message}, ${this.name}`);
}

const customGreet = customBind(greet, user, "Hello");

customGreet(); // Hello, Sudhir
```

Here, the returned function uses a closure to remember:

- `fn`
- `context`
- `fixedArgs`

When invoked, it uses `apply()` to call the original function with the desired `this` and arguments.

Note: This is a simplified bind implementation. Native `bind()` also has constructor behavior and additional function semantics.

## **6. Important interview trick: Closure vs bind with&#x20;**`this`

Consider this example:

```javascript
const user = {
  name: "Sudhir",

  normal: function () {
    console.log(this.name);
  },

  arrow: () => {
    console.log(this.name);
  },
};

user.normal(); // Sudhir
user.arrow(); // Not "Sudhir"
```

Why?

- Normal functions get `this` from how they are called.
- Arrow functions inherit `this` lexically from their surrounding scope.
- `bind()` cannot change the `this` of an arrow function.

Example:

```javascript
const obj = { name: "React" };

const arrow = () => {
  console.log(this);
};

const boundArrow = arrow.bind(obj);

boundArrow(); // Still uses lexical this
```

## **7. Real-world React example**

Suppose we have a class component:

```javascript
class User extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };

    this.increment = this.increment.bind(this);
  }

  increment() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  render() {
    return <button onClick={this.increment}>{this.state.count}</button>;
  }
}
```

Why use `bind()`?

Because passing `this.increment` as a callback doesn't automatically preserve the class instance as `this`.

In modern functional components, we generally use hooks instead of class methods.

## **Interview quick test**

**Check your understanding**

**1. Which concept preserves variables from an outer lexical scope?**

bind()

Closure

call()

Correct — A closure retains access to its lexical environment.

**2. Can bind() change the this value of an arrow function?**

Yes

No

Incorrect — Arrow functions have lexical this, which bind cannot override.

**3. Does bind() return a new function?**

Yes

No

Correct — bind() creates and returns a new bound function.

Check answers

**Score: 2/3**

**Final interview answer:** Closure is a JavaScript mechanism that preserves access to variables from the lexical scope. `bind()` is a function method that creates a new function with a fixed `this` value and optionally pre-filled arguments. Closure is about scope; bind is about function invocation context.
