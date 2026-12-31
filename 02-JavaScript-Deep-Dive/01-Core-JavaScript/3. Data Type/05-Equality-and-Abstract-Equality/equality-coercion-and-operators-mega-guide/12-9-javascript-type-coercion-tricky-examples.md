# **9. JavaScript Type Coercion Tricky Examples**

Let's evaluate some frequently asked interview expressions.

| Expression      | Output              | Reason                             |
| --------------- | ------------------- | ---------------------------------- |
| `1 + "2"`       | `"12"`              | String concatenation               |
| `"2" + 1`       | `"21"`              | String concatenation               |
| `1 + 2 + "3"`   | `"33"`              | Addition first, then concatenation |
| `"1" + 2 + 3`   | `"123"`             | Concatenation from left to right   |
| `1 - "2"`       | `-1`                | Numeric conversion                 |
| `"10" * "2"`    | `20`                | Numeric conversion                 |
| `true + true`   | `2`                 | Boolean to number                  |
| `null + 1`      | `1`                 | Null to zero                       |
| `undefined + 1` | `NaN`               | Undefined to NaN                   |
| `[] + []`       | `""`                | Both arrays become empty strings   |
| `[] + {}`       | `"[object Object]"` | String concatenation               |
| `[1] + [2]`     | `"12"`              | Array string conversion            |

### **Example 1: **`1 + 2 + "3"`

```
console.log(1 + 2 + "3");
// "33"
```

Evaluation is left to right:

```
1 + 2       // 3
3 + "3"     // "33"
```

### **Example 2: **`"1" + 2 + 3`

```
console.log("1" + 2 + 3);
// "123"
```

Evaluation:

```
"1" + 2       // "12"
"12" + 3      // "123"
```

### **Example 3: **`[] + []`

```
console.log([] + []);
// ""
```

Both arrays become empty strings.

```
"" + "";
// ""
```

### **Example 4: **`[] + {}`

```
console.log([] + {});
// "[object Object]"
```

Conversion:

```
[].toString();
// ""

({}).toString();
// "[object Object]"

"" + "[object Object]";
// "[object Object]"
```

