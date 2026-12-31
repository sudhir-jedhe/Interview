# 1. Use Semantic HTML Table Elements

✅ Good

```jsx
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Role</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>Sudhir</td>
      <td>Project Lead</td>
    </tr>
  </tbody>
</table>
```

❌ Bad

```jsx
<div className="table">
  <div className="row">
    <div>Name</div>
    <div>Role</div>
  </div>
</div>
```

Screen readers recognise:

tabletheadtbodytrthtd![Visualization](../../../../Assets/images/extracted/02-1-use-semantic-html-table-elements-8fb6511d-01.png)

automatically.

***

