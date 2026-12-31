# **5. ToString — Conversion to String**

`ToString` converts a value into its string representation.

Common ways to trigger it:

* `String(value)`
* Template literals
* String concatenation using `+`
* Certain string operations

### **A. Number to String**

```js
console.log(String(100));
// "100"

console.log(String(10.5));
// "10.5"

console.log(String(NaN));
// "NaN"

console.log(String(Infinity));
// "Infinity"
```

### **B. Boolean to String**

```js
console.log(String(true));
// "true"

console.log(String(false));
// "false"
```

### **C. Null and Undefined**

```js
console.log(String(null));
// "null"

console.log(String(undefined));
// "undefined"
```

### **D. Array to String**

Arrays normally convert to strings using their `toString()` method, which delegates to joining their elements with commas.

```js
console.log(String([]));
// ""

console.log(String([1, 2, 3]));
// "1,2,3"

console.log(String(["John", "Mike"]));
// "John,Mike"
```

### **E. Object to String**

```js
console.log(String({}));
// "[object Object]"

console.log(String({
  name: "John"
}));
// "[object Object]"
```

### **F. Symbol conversion**

```js
console.log(String(Symbol("id")));
// "Symbol(id)"

console.log(Symbol("id") + "");
// TypeError
```

This is an important exception: explicit `String(symbol)` works, but implicit string coercion through concatenation throws.

