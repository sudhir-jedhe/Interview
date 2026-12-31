# Attribute Example

&lt;div id="box"&gt;&lt;/div&gt;![Visualization](../../../../../Assets/images/extracted/04-attribute-example-04aaf95d-01.png)

```javascript
const box =
  document.getElementById("box");

box.setAttribute(
  "data-role",
  "admin"
);

console.log(
  box.getAttribute(
    "data-role"
  )
);
```

Output:

```javascript
admin
```

***

