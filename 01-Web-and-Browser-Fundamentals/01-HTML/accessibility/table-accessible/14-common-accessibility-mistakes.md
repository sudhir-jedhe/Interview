# Common Accessibility Mistakes

### ❌ Clickable `<td>`

```js
<td onClick={edit}>
```

Use:

```js
<td>
  <button onClick={edit}>Edit</button>
</td>
```

---

### ❌ Missing Caption

```js
<table>
```

Better:

```js
<table>
  <caption>Employee List</caption>
</table>
```

---

### ❌ Using Divs Instead of Table

```js
<div className="table">
```

Screen readers lose row/column relationships.

---
