# [] == ![]

In JavaScript, the expression **`[] == ![]`** evaluates to **`true`**.

Here is the step-by-step coercion process according to the ECMAScript specification:

1. **Evaluate the logical NOT (`![]`):**

* An empty array `[]` is an object, which is always **truthy**.
* Applying the logical NOT operator `![]` converts it to boolean **`false`**.
* The expression becomes:

```javascript
[] == false

```

1. **Coerce the boolean to a number:**

* When comparing any value to a boolean using loose equality (`==`), the boolean is converted to a number via `ToNumber()`.
* `Number(false)` is **`0`**.
* The expression becomes:

```javascript
[] == 0

```

1. **Coerce the object (array) to a primitive:**

* When comparing an object to a number, the object is converted to a primitive using `ToPrimitive()`.
* The array calls its default `.toString()` method: `[].toString()` results in the empty string **`""`**.
* The expression becomes:

```javascript
"" == 0

```

1. **Coerce the string to a number:**

* When comparing a string to a number, the string is converted to a number via `ToNumber()`.
* `Number("")` results in **`0`**.
* The expression becomes:

```javascript
0 == 0

```

1. **Final comparison:**

* `0 == 0` evaluates to **`true`**.

function f() {
  return
  {
    name:'Sudhir'
  }
}

f()
