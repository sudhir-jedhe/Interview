# **11. Operator Precedence**

Operator precedence determines which operator is evaluated first when an expression contains multiple operators.

For example:

```js
console.log(10 + 5 * 2);
// 20
```

Multiplication has higher precedence than addition.

```js
console.log((10 + 5) * 2);
// 30
```

Parentheses override normal precedence.

### **Important operator precedence table**

Listed from higher precedence to lower precedence. This is a practical subset, not the complete ECMAScript table.

| Precedence | Operators                           | Description                     |
| ---------- | ----------------------------------- | ------------------------------- |
| 1          | `()`                                | Grouping                        |
| 2          | `.` `[]` `?.`                       | Member access                   |
| 3          | `new`                               | Object construction             |
| 4          | `++` `--`                           | Postfix increment/decrement     |
| 5          | `!` `~` `typeof` `void` `delete`    | Unary operators                 |
| 6          | `**`                                | Exponentiation                  |
| 7          | `*` `/` `%`                         | Multiplication/division         |
| 8          | `+` `-`                             | Addition/subtraction            |
| 9          | `<<` `>>` `>>>`                     | Bitwise shifts                  |
| 10         | `<` `>` `<=` `>=` `in` `instanceof` | Relational                      |
| 11         | `==` `!=` `===` `!==`               | Equality                        |
| 12         | `&`                                 | Bitwise AND                     |
| 13         | `^`                                 | Bitwise XOR                     |
| 14         | `\\|`                               | Bitwise OR                      |
| 15         | `&&`                                | Logical AND                     |
| 16         | `\\|\\|` `??`                       | Logical OR / nullish coalescing |
| 17         | `?:`                                | Conditional                     |
| 18         | `=` `+=` `-=` etc.                  | Assignment                      |
| 19         | `,`                                 | Comma                           |

### **Example 1: Arithmetic precedence**

```js
console.log(10 + 20 * 3);
// 70
```

Multiplication happens first:

```text
10 + 60;
// 70
```

### **Example 2: Logical precedence**

```js
console.log(true || false && false);
// true
```

`&&` has higher precedence than `||`.

```text
true || (false && false);
// true
```

### **Example 3: Comparison and logical operators**

```js
const age = 25;
const hasPermission = true;

console.log(age >= 18 && hasPermission);
// true
```

Comparison happens before logical AND.

### **Example 4: Exponentiation associativity**

Exponentiation is right-associative.

```js
console.log(2 ** 3 ** 2);
// 512
```

Evaluation:

```text
2 ** (3 ** 2);
// 2 ** 9
// 512
```

### **Example 5: Assignment associativity**

Assignment is right-associative.

```js
let a, b, c;

a = b = c = 10;

console.log(a, b, c);
// 10 10 10
```

### **Important syntax restriction: **`??`** with **`&&`** or **`||`

You cannot directly mix nullish coalescing with logical AND or OR without parentheses.

Incorrect:

```js
const result = null ?? false || true;
// SyntaxError
```

Correct:

```js
const result = (null ?? false) || true;

console.log(result);
// true
```

Or:

```js
const result = null ?? (false || true);

console.log(result);
// true
```

This is a grammar restriction, not merely a precedence issue.

