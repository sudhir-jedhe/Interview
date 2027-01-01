# Accessibility Best Practice Summary

### Use `<fieldset>` + `<legend>` For

✅ Radio button groups

✅ Checkbox groups

✅ Related address/contact fields

✅ Survey questions

---

### Use ARIA Grouping Only When Necessary

```js
role = "group";
aria - labelledby;
```

Use when HTML structure doesn't allow `fieldset`.

---

### Use `<optgroup>` For

✅ Categorised dropdowns

✅ Large select lists

---
