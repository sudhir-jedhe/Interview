# **3. Symbol.toPrimitive — Custom Primitive Conversion**

`Symbol.toPrimitive` is a well-known symbol that allows developers to customize how an object converts to a primitive.

It takes one argument: the conversion hint.

```ts
const employee = {
  name: "John",
  salary: 50000,

  [Symbol.toPrimitive](hint) {
    console.log("Hint:", hint);

    if (hint === "string") {
      return this.name;
    }

    if (hint === "number") {
      return this.salary;
    }

    if (hint === "default") {
      return this.name;
    }
  }
};

console.log(String(employee));
// Hint: string
// John

console.log(Number(employee));
// Hint: number
// 50000

console.log(employee + "");
// Hint: default
// John
```

### **Where are the hints used?**

| Operation                     | Hint                 |
| ----------------------------- | -------------------- |
| `String(object)`              | `"string"`           |
| `Number(object)`              | `"number"`           |
| `object + value`              | `"default"`          |
| `object == primitive`         | `"default"`          |
| Numeric relational comparison | Generally `"number"` |

Note that relational comparison has additional rules, particularly when both primitive results are strings.

### **What happens if Symbol.toPrimitive returns an object?**

```js
const employee = {
  [Symbol.toPrimitive]() {
    return {};
  }
};

console.log(String(employee));
// TypeError
```

The method must return a primitive, not another object.

**Interview takeaway:** `Symbol.toPrimitive` takes precedence over the ordinary `valueOf()` and `toString()` conversion mechanism.

