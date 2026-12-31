# 3. What is the output?

```javascript
let a = 10;

function test() {
    console.log(a);
    let a = 20;
}

test();
```

> **Output:**

```text
ReferenceError
```

**Reason:** The inner `a` shadows the outer `a` but is in the TDZ until initialized.

---

# 4. What is the output?

```javascript
{
    console.log(a);
    let a = 10;
}
```

> **Output:**

```text
ReferenceError
```

---

# 5. What is the output?

```javascript
{
    console.log(a);
    var a = 10;
}
```

> **Output:**

```text
undefined
```

---

# 6. What is the output?

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
```

> **Output:**

```text
3
3
3
```

---

