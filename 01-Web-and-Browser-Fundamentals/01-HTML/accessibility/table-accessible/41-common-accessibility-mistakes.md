# Common Accessibility Mistakes

### ❌ Missing Label

```jsx
<select>
```

### ✅ Correct

```jsx
<label htmlFor="country">
  Country
</label>

<select id="country">
```

***

### ❌ Using Placeholder Only

```jsx
<select placeholder="Country">
```

`placeholder` is not a label.

***

### ❌ Building Custom Dropdowns Unnecessarily

```jsx
<div onClick={openDropdown}>
```

Custom dropdowns require significant keyboard and ARIA work.

***

### ✅ Prefer Native Select

```jsx
<select>
```

whenever possible.

***

