# Event Delegation Example (Table Rows)

```jsx
function UserTable() {

  const users = [
    { id: 1, name: "Sudhir" },
    { id: 2, name: "John" }
  ];

  const handleTableClick =
    (e) => {

      const row =
        e.target.closest("tr");

      if (!row) return;

      console.log(
        "Selected:",
        row.dataset.userid
      );
    };

  return (
    <table onClick={handleTableClick}>
      <tbody>
        {users.map(user => (
          <tr
            key={user.id}
            data-userid={user.id}
          >
            <td>{user.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

***

