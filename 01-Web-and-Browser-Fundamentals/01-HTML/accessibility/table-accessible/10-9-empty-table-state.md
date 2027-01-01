# 9. Empty Table State

```js
<tbody>
  {employees.length === 0 ? (
    <tr>
      <td colSpan="3">No employees found</td>
    </tr>
  ) : (
    rows
  )}
</tbody>
```

Avoid empty tables.

---
