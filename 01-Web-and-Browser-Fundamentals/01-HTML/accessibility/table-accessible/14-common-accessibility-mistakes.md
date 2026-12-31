# Common Accessibility Mistakes

### ❌ Clickable `<td>`

```jsx
<td onClick={edit}>
```

Use:

```jsx
<td>
  <button
    onClick={edit}
  >
    Edit
  </button>
</td>
```

***

### ❌ Missing Caption

```jsx
<table>
```

Better:

```jsx
<table>
  <caption>
    Employee List
  </caption>
</table>
```

***

### ❌ Using Divs Instead of Table

```jsx
<div className="table">
```

Screen readers lose row/column relationships.

***

