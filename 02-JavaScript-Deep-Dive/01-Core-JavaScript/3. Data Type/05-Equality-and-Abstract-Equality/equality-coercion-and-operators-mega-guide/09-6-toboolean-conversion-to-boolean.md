# **6. ToBoolean — Conversion to Boolean**

`ToBoolean` converts a value into either `true` or `false`.

JavaScript uses truthy and falsy rules.

### **Eight standard falsy values**

| Value       | Result |
| ----------- | ------ |
| `false`     | false  |
| `0`         | false  |
| `-0`        | false  |
| `0n`        | false  |
| `""`        | false  |
| `null`      | false  |
| `undefined` | false  |
| `NaN`       | false  |

All other standard JavaScript values are truthy.

### **Example**

```js
console.log(Boolean(0));
// false

console.log(Boolean(1));
// true

console.log(Boolean(""));
// false

console.log(Boolean("hello"));
// true

console.log(Boolean(null));
// false

console.log(Boolean(undefined));
// false

console.log(Boolean([]));
// true

console.log(Boolean({}));
// true
```

### **Important interview trap**

Empty arrays and empty objects are truthy.

```js
if ([]) {
  console.log("Array is truthy");
}

if ({}) {
  console.log("Object is truthy");
}
```

Both messages are printed.

### **Implicit ToBoolean conversion**

```js
const userName = "";

if (userName) {
  console.log("Name available");
} else {
  console.log("Name missing");
}

// Name missing
```

The `if` condition implicitly applies boolean conversion.

