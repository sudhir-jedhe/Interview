# Why This Happens

```js
function f() {
  return
  {
    name:'Sudhir'
  }
}

f()
```

The output of calling `f()` is **`undefined`**.

### Why This Happens

JavaScript features **Automatic Semicolon Insertion (ASI)**. When the JavaScript engine encounters a newline immediately after a `return` statement, it automatically places a semicolon there.

The engine parses your function like this:

```javascript
function f() {
  return; // Semicolon inserted automatically here
  {
    name: 'Sudhir' // Treated as an unreachable block with an unused label, never executed
  }
}

```

Because the `return;` executes with nothing directly following it on the same line, the function immediately terminates and returns `undefined`.

---

### How to Fix It

Keep the opening curly brace `{` on the **same line** as the `return` statement, or wrap the expression in parentheses:

```javascript
// Option 1: Brace on the same line
function f() {
  return {
    name: 'Sudhir'
  };
}

// Option 2: Using parentheses
function f() {
  return (
    {
      name: 'Sudhir'
    }
  );
}

console.log(f()); // { name: 'Sudhir' }

```

***************

Your explanation is **correct**. This is a classic JavaScript interview question about **Automatic Semicolon Insertion (ASI)**.

Let's understand one additional important detail.

## **1. Why does JavaScript return **`undefined`**?**

Your code:

```javascript
function f() {
  return
  {
    name: 'Sudhir'
  };
}

console.log(f());
```

JavaScript interprets it as:

```javascript
function f() {
  return;

  {
    name: 'Sudhir';
  }
}
```

Because of ASI, JavaScript inserts a semicolon immediately after `return`.

Therefore:

1. `return;` terminates the function.
2. The function returns `undefined`.
3. The following block is unreachable.

## **2. Important interview concept: Object vs Block**

Consider these examples:

**Example 1: Object returned successfully**

```javascript
function getUser() {
  return {
    name: 'Sudhir'
  };
}

console.log(getUser());
// { name: 'Sudhir' }
```

**Example 2: Block with a label**

```javascript
function getUser() {
  return;
  {
    name: 'Sudhir';
  }
}
```

Here, `{}` is parsed as a block statement, not an object literal.

Interestingly, `name:` is interpreted as a JavaScript label, not an object property.

## **3. Other important ASI interview examples**

**Example 1: Return with an expression on the next line**

```javascript
function calculate() {
  return
  100 + 200;
}

console.log(calculate()); // undefined
```

**Example 2: Return with parentheses**

```javascript
function calculate() {
  return (
    100 + 200
  );
}

console.log(calculate()); // 300
```

**Example 3: Post-increment operator**

```javascript
let a = 10;

a
++;

console.log(a); // 11
```

This is parsed as:

```javascript
a++;
```

ASI does not insert a semicolon here because the expression can continue across the newline.

## **4. Senior React interview connection**

This issue can also occur when returning JSX.

Incorrect:

```javascript
function User() {
  return
  (
    <h1>Welcome</h1>
  );
}
```

Correct:

```javascript
function User() {
  return (
    <h1>Welcome</h1>
  );
}
```

The incorrect version returns `undefined`, so React receives no JSX from that component.

## **5. Interview takeaway**

**Question:** Why should we avoid placing a newline immediately after `return`?

**Answer:** JavaScript's Automatic Semicolon Insertion can insert a semicolon after `return` when a line terminator follows it. This causes the function to return `undefined` instead of the intended expression.

**Remember:** Always keep the returned expression on the same line as `return`, or use parentheses immediately after it.
