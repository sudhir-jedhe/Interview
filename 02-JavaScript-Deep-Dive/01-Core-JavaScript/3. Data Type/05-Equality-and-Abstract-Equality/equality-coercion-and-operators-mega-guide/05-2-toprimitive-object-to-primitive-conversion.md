# **2. ToPrimitive — Object to Primitive Conversion**

`ToPrimitive` is an abstract operation that converts an object into a primitive value.

JavaScript has seven primitive types:

1. String
2. Number
3. BigInt
4. Boolean
5. Undefined
6. Symbol
7. Null

Objects, arrays, and functions are non-primitive values.

### **Example 1: Array conversion**

```js
const numbers = [1, 2, 3];

console.log(numbers.toString());
// "1,2,3"

console.log(numbers + "");
// "1,2,3"
```

When the array participates in string concatenation, JavaScript converts it into a primitive string.

### **Example 2: Object conversion**

```js
const user = {
  name: "John"
};

console.log(user.toString());
// "[object Object]"

console.log(user + "");
// "[object Object]"
```

### **How does ToPrimitive work?**

For an ordinary object, JavaScript uses the following process:

1. Check whether the object has a `Symbol.toPrimitive` method.
2. If available, call it with a conversion hint.
3. Otherwise, use the ordinary primitive conversion algorithm.
4. Depending on the hint, try `valueOf()` and `toString()` in the appropriate order.
5. The conversion must produce a primitive value. Returning another object causes a `TypeError`.

There are three conversion hints:

| Hint        | Typical use                                                |
| ----------- | ---------------------------------------------------------- |
| `"string"`  | String conversion                                          |
| `"number"`  | Numeric conversion                                         |
| `"default"` | Operations that do not specify string or number preference |

### **Example 3: Default **`valueOf()`** and **`toString()`

```js
const user = {
  name: "John",

  valueOf() {
    console.log("valueOf called");
    return this;
  },

  toString() {
    console.log("toString called");
    return "John";
  }
};

console.log(user + 10);
```

Output:

```text
valueOf called
toString called
John10
```

Why?

* The `+` operator requests primitive conversion with the default hint.
* Ordinary objects generally try `valueOf()` first for this hint.
* Here, `valueOf()` returns an object, not a primitive.
* JavaScript then calls `toString()`.
* `toString()` returns `"John"`.
* The `+` operator performs string concatenation.

### **Important: Conversion order depends on the hint**

```js
const user = {
  valueOf() {
    console.log("valueOf");
    return 100;
  },

  toString() {
    console.log("toString");
    return "John";
  }
};

console.log(String(user));
```

Output:

```text
toString
John
```

For a string hint, ordinary conversion tries `toString()` before `valueOf()`.

