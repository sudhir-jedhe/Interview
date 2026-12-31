# Explain hoisting with output-based questions

## **39. Explain hoisting with output-based questions**

**Question 1:**

```javascript
console.log(a);

var a = 10;
```

Output:

```plaintext
undefined
```

`var` declarations are initialized to `undefined` during execution-context setup.

**Question 2:**

```javascript
console.log(a);

let a = 10;
```

Output:

```plaintext
ReferenceError
```

The binding exists but cannot be accessed before initialization. This period is called the temporal dead zone.

**Question 3:**

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Output:

```plaintext
Hello
```

Function declarations are initialized before normal statement execution.

**Question 4:**

```javascript
sayHello();

var sayHello = function () {
  console.log("Hello");
};
```

Output:

```plaintext
TypeError: sayHello is not a function
```

The variable is initially `undefined`. The assignment happens later.

