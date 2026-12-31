# Accessible React Table with Keyboard Navigation

For **WCAG 2.1 AA compliance**, users should be able to:

✅ Navigate using keyboard only

✅ Understand table relationships via screen readers

✅ Sort and interact with table content

✅ Receive focus indicators

***

## Example: Accessible Employee Table

```jsx
import { useState } from "react";

export default function EmployeeTable() {
  const [employees] = useState([
    {
      id: 1,
      name: "Sudhir",
      role: "Project Lead"
    },
    {
      id: 2,
      name: "John",
      role: "Developer"
    }
  ]);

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
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {employees.map(employee => (
          <tr key={employee.id}>
            <td>{employee.name}</td>

            <td>{employee.role}</td>

            <td>
              <button
                onClick={() =>
                  alert(employee.name)
                }
              >
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

***

## Keyboard Navigation

Users can navigate naturally:

```text
TAB
 ↓
View Button Row 1

TAB
 ↓
View Button Row 2
```

Avoid:

```jsx
<td onClick={handleClick}>
```

because:

- Not keyboard accessible
- Not screen reader friendly

Instead:

```jsx
<td>
  <button>
    View
  </button>
</td>
```

***

