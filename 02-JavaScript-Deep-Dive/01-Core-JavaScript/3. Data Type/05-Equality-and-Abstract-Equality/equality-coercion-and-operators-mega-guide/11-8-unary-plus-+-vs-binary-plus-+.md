# **8. Unary Plus (**`+`**) vs Binary Plus (**`+`**)**

The same symbol has different meanings depending on how it is used.

| Operator    | Purpose                   | Example                  |
| ----------- | ------------------------- | ------------------------ |
| Unary plus  | Numeric conversion        | `+"100"` → 100           |
| Binary plus | Addition or concatenation | `"100" + 10` → `"10010"` |

```js
console.log(+"100");
// 100

console.log(+"hello");
// NaN

console.log(+true);
// 1

console.log(+null);
// 0

console.log(+"");
// 0
```

This is a popular JavaScript interview topic.

