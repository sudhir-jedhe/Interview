# Why are variables hoisted differently with var, let, and const?

## **12. Why are variables hoisted differently with var, let, and const?**

Because they have different declaration and initialization rules.

| Feature                        | var         | let   | const |
| ------------------------------ | ----------- | ----- | ----- |
| Scope                          | Function    | Block | Block |
| Hoisted                        | Yes         | Yes   | Yes   |
| Initialized before declaration | `undefined` | No    | No    |
| Reassignment                   | Yes         | Yes   | No    |
| Redeclaration in same scope    | Yes         | No    | No    |

Example:

```javascript
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 20;

console.log(c); // ReferenceError
const c = 30;
```

`let` and `const` are registered during environment creation but cannot be accessed before initialization.

