# Boolean Attributes

### HTML

&lt;input&nbsp; type="checkbox"&nbsp; checked/&gt;![Visualization](../../../../../Assets/images/extracted/06-boolean-attributes-4d81dd11-01.png)

### JavaScript

```javascript
const checkbox =
  document.querySelector(
    "input"
  );

console.log(
  checkbox.getAttribute(
    "checked"
  )
);

console.log(
  checkbox.checked
);
```

<details><summary>Show Output</summary>


```javascript
""

true
```

***


</details>

### After User Unchecks

```javascript
console.log(
  checkbox.getAttribute(
    "checked"
  )
);

console.log(
  checkbox.checked
);
```

Output:

```javascript
""

false
```

Attribute stays the same.

Property reflects current state.

***

