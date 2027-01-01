# Common Accessibility Mistakes

### ❌ Missing Label

```js
<select>
```

### ✅ Correct

```js
<label htmlFor="country">
  Country
</label>

<select id="country">
```

---

### ❌ Using Placeholder Only

```js
<select placeholder="Country">
```

`placeholder` is not a label.

---

### ❌ Building Custom Dropdowns Unnecessarily

```js
<div onClick={openDropdown}>
```

Custom dropdowns require significant keyboard and ARIA work.

---

### ✅ Prefer Native Select

```js
<select>
```

whenever possible.

---
