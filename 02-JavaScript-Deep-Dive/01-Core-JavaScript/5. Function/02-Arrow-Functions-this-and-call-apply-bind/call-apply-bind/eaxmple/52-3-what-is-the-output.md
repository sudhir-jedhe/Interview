# 3. What is the output?

```javascript
let a = 10;

function test() {
    console.log(a);
    let a = 20;
}

test();
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

**Reason:** The inner `a` shadows the outer `a` but is in the TDZ until initialized.

---


</details>

# 4. What is the output?

```javascript
{
    console.log(a);
    let a = 10;
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

---


</details>

# 5. What is the output?

```javascript
{
    console.log(a);
    var a = 10;
}
```

<details><summary>Show Output</summary>


```text
undefined
```

---


</details>

# 6. What is the output?

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
```

<details><summary>Show Output</summary>


```text
3
3
3
```

---


</details>

