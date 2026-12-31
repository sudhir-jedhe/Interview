# Method 2: typeof operator

### **Method 2: **`typeof`** operator**

Useful when checking whether an identifier has an accessible binding.

```
let value;

console.log(typeof value); // "undefined"

if (typeof value === "undefined") {
  console.log("Value is undefined or identifier is unavailable");
}
```

For a genuinely undeclared identifier, `typeof` does not throw:

```
console.log(typeof unknownVariable); // "undefined"
```

But direct access throws:

```
console.log(unknownVariable); // ReferenceError
```

**Important exception:** `typeof` does not protect against accessing a lexical variable in its TDZ.

```
console.log(typeof userName); // ReferenceError

let userName = "Alice";
```

