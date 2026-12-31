# **4. ToNumber — Conversion to Number**

`ToNumber` is an ECMAScript abstract operation that converts supported values into numbers.

Developers commonly trigger numeric conversion through:

* `Number(value)`
* Unary plus (`+value`)
* Arithmetic operators such as `-`, `*`, `/`
* Numeric comparisons and other operations requiring numeric conversion

### **A. String to Number**

```js
console.log(Number("100"));
// 100

console.log(Number("10.5"));
// 10.5

console.log(Number(""));
// 0

console.log(Number("   "));
// 0

console.log(Number("hello"));
// NaN

console.log(Number("10abc"));
// NaN
```

### **B. Boolean to Number**

```js
console.log(Number(true));
// 1

console.log(Number(false));
// 0
```

### **C. Null and Undefined**

```js
console.log(Number(null));
// 0

console.log(Number(undefined));
// NaN
```

### **D. Array to Number**

Arrays are first converted to primitives.

```js
console.log(Number([]));
// 0

console.log(Number([10]));
// 10

console.log(Number([10, 20]));
// NaN

console.log(Number(["100"]));
// 100
```

Explanation:

| Array     | Primitive conversion | Numeric result |
| --------- | -------------------- | -------------- |
| `[]`      | `""`                 | 0              |
| `[10]`    | `"10"`               | 10             |
| `[10,20]` | `"10,20"`            | NaN            |
| `["100"]` | `"100"`              | 100            |

### **E. Object to Number**

```js
console.log(Number({}));
// NaN

console.log(Number({
  valueOf() {
    return 100;
  }
}));
// 100
```

### **F. BigInt and Symbol**

```js
console.log(Number(100n));
// 100

console.log(Number(Symbol("id")));
// TypeError
```

Important distinction:

* `Number(100n)` explicitly converts BigInt to Number.
* Unary plus does not accept BigInt.

```js
console.log(+100n);
// TypeError
```

Converting a large BigInt to Number can lose precision.

