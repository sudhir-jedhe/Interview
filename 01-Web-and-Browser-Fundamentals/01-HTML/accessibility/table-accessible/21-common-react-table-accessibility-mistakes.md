# Common React Table Accessibility Mistakes

## ❌ Using Divs Instead of Tables

```js
<div className="table">
```

Problem:

```text
Screen readers cannot infer
row/column relationships.
```

---

## ❌ Missing Caption

Bad:

```js
<table>
```

Good:

```js
<table>
  <caption>Employee Directory</caption>
</table>
```

---

## ❌ Missing Header Scope

Bad:

```js
<th>Name</th>
```

Good:

```js
<th scope="col">Name</th>
```

---

## ❌ Clickable Table Cells

Bad:

```js
<td onClick={editUser}>
```

Not keyboard accessible.

Good:

```js
<td>
  <button onClick={editUser}>Edit</button>
</td>
```

---

## ❌ Missing Sort Information

Bad:

```js
<th>Name</th>
```

Good:

```js
<th aria-sort="ascending">Name</th>
```

---

## ❌ No Loading Announcement

Bad:

```js
Loading...
```

Good:

```js
<div aria-live="polite">Loading employees...</div>
```

Screen readers announce updates.

---

## ❌ No Empty State

Bad:

```js
<tbody></tbody>
```

Good:

```js
<tbody>
  <tr>
    <td colSpan="3">No records found</td>
  </tr>
</tbody>
```

---

## ❌ Focus Gets Lost After Pagination

After page change:

```js
Next Page
```

focus should move predictably:

```js
tableRef.current.focus();
```

or to the first row/button.

---
