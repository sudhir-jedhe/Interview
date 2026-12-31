# Common React Table Accessibility Mistakes

## ❌ Using Divs Instead of Tables

```jsx
<div className="table">
```

Problem:

```text
Screen readers cannot infer
row/column relationships.
```

***

## ❌ Missing Caption

Bad:

```jsx
<table>
```

Good:

```jsx
<table>
  <caption>
    Employee Directory
  </caption>
</table>
```

***

## ❌ Missing Header Scope

Bad:

```jsx
<th>Name</th>
```

Good:

```jsx
<th scope="col">
  Name
</th>
```

***

## ❌ Clickable Table Cells

Bad:

```jsx
<td onClick={editUser}>
```

Not keyboard accessible.

Good:

```jsx
<td>
  <button
    onClick={editUser}
  >
    Edit
  </button>
</td>
```

***

## ❌ Missing Sort Information

Bad:

```jsx
<th>
  Name
</th>
```

Good:

```jsx
<th
  aria-sort="ascending"
>
  Name
</th>
```

***

## ❌ No Loading Announcement

Bad:

```jsx
Loading...
```

Good:

```jsx
<div aria-live="polite">
  Loading employees...
</div>
```

Screen readers announce updates.

***

## ❌ No Empty State

Bad:

```jsx
<tbody></tbody>
```

Good:

```jsx
<tbody>
  <tr>
    <td colSpan="3">
      No records found
    </td>
  </tr>
</tbody>
```

***

## ❌ Focus Gets Lost After Pagination

After page change:

```jsx
Next Page
```

focus should move predictably:

```jsx
tableRef.current.focus();
```

or to the first row/button.

***

