# 10. Accessible Data Table Component

```jsx
function EmployeeTable({ employees }) {
  return (
    <table>
      <caption>
        Employee Directory
      </caption>

      <thead>
        <tr>
          <th scope="col">
            Name
          </th>

          <th scope="col">
            Role
          </th>

          <th scope="col">
            Location
          </th>
        </tr>
      </thead>

      <tbody>
        {employees.map(employee => (
          <tr key={employee.id}>
            <td>
              {employee.name}
            </td>

            <td>
              {employee.role}
            </td>

            <td>
              {employee.location}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

***

