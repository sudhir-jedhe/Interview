# Before vs After `:has()`

### Before

```javascript
const checkbox =
  document.querySelector(
    "input"
  );

checkbox.addEventListener(
  "change",
  () => {
    checkbox.parentElement
      .classList
      .toggle("active");
  }
);
```

Required JavaScript ❌

***

### Now

```css
.parent:has(
  input:checked
)
```

Pure CSS ✅

***

