# Example

### HTML

&lt;input&nbsp; id="username"&nbsp; value="Sudhir"/&gt;![Visualization](../../../../../Assets/images/extracted/02-example-e15e216c-01.png)

### JavaScript

```javascript
const input =
  document.getElementById(
    "username"
  );

console.log(
  input.getAttribute("value")
);

console.log(input.value);
```

<details><summary>Show Output</summary>


```javascript
Sudhir
Sudhir
```

Initially both are the same.

***


</details>

