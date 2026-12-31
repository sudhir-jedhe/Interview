# **7. The Plus (**`+`**) Operator — Addition vs String Concatenation**

The `+` operator is special because it can perform two different operations:

1. Numeric addition.
2. String concatenation.

The operator first converts its operands to primitives.

Then it decides whether to concatenate strings or perform numeric addition.

### **Simplified algorithm**

**Evaluate **`x + y`

Convert both operands to primitives

ToPrimitive with default hint

Is either primitive a String?

**Yes**

String conversion

**Concatenation**

**No**

Numeric conversion

**Addition**

This is a simplified view. BigInt has special handling, and mixing BigInt with Number in arithmetic addition throws a TypeError.

### **A. Number + Number**

```js
console.log(10 + 20);
// 30
```

### **B. String + Number**

```js
console.log("10" + 20);
// "1020"
```

Because one primitive operand is a string, concatenation occurs.

### **C. Number + String**

```js
console.log(10 + "20");
// "1020"
```

Operand order does not change the fact that concatenation occurs.

### **D. Boolean + Number**

```js
console.log(true + 10);
// 11

console.log(false + 10);
// 10
```

Booleans convert to numbers.

### **E. Null + Number**

```js
console.log(null + 10);
// 10
```

`null` converts to zero.

### **F. Undefined + Number**

```js
console.log(undefined + 10);
// NaN
```

`undefined` converts to `NaN`.

### **G. Array + Number**

```js
console.log([] + 10);
// "10"

console.log([10] + 20);
// "1020"

console.log([1, 2] + 10);
// "1,210"
```

The arrays convert to strings first.

### **H. Object + Number**

```js
console.log({} + 10);
// "[object Object]10"
```

In this expression context, `{}` is an object literal. Its primitive conversion produces `"[object Object]"`.

