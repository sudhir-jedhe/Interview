# What Happens After User Changes Input?

Assume user types:

```text
John
```

### JavaScript

```javascript
console.log(
  input.getAttribute("value")
);

console.log(input.value);
```

<details><summary>Show Output</summary>


```javascript
Sudhir

John
```


</details>

### Why?

The HTML attribute remains:

value="Sudhir"![Visualization](../../../../../Assets/images/extracted/03-what-happens-after-user-changes-input-862bac49-01.png)

But the DOM property changes:

```javascript
input.value === "John"
```

***

