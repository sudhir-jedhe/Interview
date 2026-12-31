# 8. What is the output?

```javascript
const obj = {
    name: "John"
};

obj.name = "Alice";

console.log(obj.name);
```

<details><summary>Show Output</summary>


```text
Alice
```

`const` prevents reassignment of the variable, not mutation of the object.

---


</details>

# 9. What is the output?

```javascript
const obj = {
    name: "John"
};

obj = {};
```

<details><summary>Show Output</summary>


```text
TypeError
```

You cannot reassign a `const` variable.

---


</details>

# 10. What is the output?

```javascript
{
    var x = 10;
}

console.log(x);
```

<details><summary>Show Output</summary>


```text
10
```

---


</details>

# 11. What is the output?

```javascript
{
    let x = 10;
}

console.log(x);
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

---


</details>

# 12. What is the output?

```javascript
var a = 10;

{
    let a = 20;
}

console.log(a);
```

<details><summary>Show Output</summary>


```text
10
```

---


</details>

