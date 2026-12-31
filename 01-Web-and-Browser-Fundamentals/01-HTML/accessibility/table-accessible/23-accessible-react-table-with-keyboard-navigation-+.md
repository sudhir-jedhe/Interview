# Accessible React Table with Keyboard Navigation + Sortable Columns + ARIA

This example demonstrates:

✅ WCAG-compliant table

✅ Keyboard navigation

✅ Sortable columns

✅ `aria-sort`

✅ Focus management after sorting

✅ Screen-reader support

***

## Complete React Example

```jsx
import React, {
  useState,
  useMemo,
  useRef,
  useEffect
} from "react";

const initialEmployees = [
  {
    id: 1,
    name: "Sudhir",
    role: "Project Lead",
    location: "Pune"
  },
  {
    id: 2,
    name: "John",
    role: "Developer",
    location: "London"
  },
  {
    id: 3,
    name: "Mike",
    role: "Architect",
    location: "New York"
  }
];

export default function EmployeeTable() {
  const [sortColumn, setSortColumn] =
    useState("name");

  const [sortDirection, setSortDirection] =
    useState("ascending");

  const sortButtonRef = useRef(null);

  const sortedEmployees = useMemo(() => {
    return [...initialEmployees].sort(
      (a, b) => {
        const valueA =
          a[sortColumn];
        const valueB =
          b[sortColumn];

        if (
          sortDirection === "ascending"
        ) {
          return valueA.localeCompare(
            valueB
          );
        }

        return valueB.localeCompare(
          valueA
        );
      }
    );
  }, [
    sortColumn,
    sortDirection
  ]);

  const handleSort = column => {
    if (
      column === sortColumn
    ) {
      setSortDirection(prev =>
        prev === "ascending"
          ? "descending"
          : "ascending"
      );
    } else {
      setSortColumn(column);
      setSortDirection(
        "ascending"
      );
    }
  };

  useEffect(() => {
    if (
      sortButtonRef.current
    ) {
      sortButtonRef.current.focus();
    }
  }, [
    sortColumn,
    sortDirection
  ]);

  const getAriaSort =
    column => {
      if (
        column !== sortColumn
      ) {
        return "none";
      }

      return sortDirection;
    };

  return (
    <div>
      <table>
        <caption>
          Employee Directory
        </caption>

        <thead>
          <tr>
            <th
              scope="col"
              aria-sort={getAriaSort(
                "name"
              )}
            >
              <button
                ref={
                  sortColumn ===
                  "name"
                    ? sortButtonRef
                    : null
                }
                onClick={() =>
                  handleSort(
                    "name"
                  )
                }
                aria-label={`Sort by name ${sortDirection}`}
              >
                Name
              </button>
            </th>

            <th
              scope="col"
              aria-sort={getAriaSort(
                "role"
              )}
            >
              <button
                ref={
                  sortColumn ===
                  "role"
                    ? sortButtonRef
                    : null
                }
                onClick={() =>
                  handleSort(
                    "role"
                  )
                }
                aria-label={`Sort by role ${sortDirection}`}
              >
                Role
              </button>
            </th>

            <th scope="col">
              Location
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedEmployees.map(
            employee => (
              <tr
                key={
                  employee.id
                }
              >
                <td>
                  {
                    employee.name
                  }
                </td>

                <td>
                  {
                    employee.role
                  }
                </td>

                <td>
                  {
                    employee.location
                  }
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      <div aria-live="polite">
        Sorted by{" "}
        {sortColumn}
        {" "}
        (
        {sortDirection}
        )
      </div>
    </div>
  );
}
```

***

