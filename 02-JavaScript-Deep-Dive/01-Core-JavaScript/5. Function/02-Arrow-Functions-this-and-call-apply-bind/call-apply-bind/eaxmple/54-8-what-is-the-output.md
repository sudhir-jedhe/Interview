# 8. What is the output?

```javascript
const obj = {
    name: "John"
};

obj.name = "Alice";

console.log(obj.name);
```

> **Output:**

```text
Alice
```

`const` prevents reassignment of the variable, not mutation of the object.

---

# 9. What is the output?

```javascript
const obj = {
    name: "John"
};

obj = {};
```

> **Output:**

```text
TypeError
```

You cannot reassign a `const` variable.

---

# 10. What is the output?

```javascript
{
    var x = 10;
}

console.log(x);
```

> **Output:**

```text
10
```

---

# 11. What is the output?

```javascript
{
    let x = 10;
}

console.log(x);
```

> **Output:**

```text
ReferenceError
```

---

# 12. What is the output?

```javascript
var a = 10;

{
    let a = 20;
}

console.log(a);
```

> **Output:**

```text
10
```

---

