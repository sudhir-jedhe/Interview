# **5. Container vs Presentational Components**

This is a classic React component design pattern.

It separates:

- **Container components:** Data, state, business logic and behavior.
- **Presentational components:** UI rendering and visual presentation.

## **5.1 Presentational Component**

A presentational component receives data through props and displays it.

```jsx
function EmployeeList({ employees, onSelect }) {
  return (
    <ul>
      {employees.map(employee => (
        <li key={employee.id}>
          {employee.name}

          <button onClick={() => onSelect(employee)}>
            View
          </button>
        </li>
      ))}
    </ul>
  );
}
```

Responsibilities:

- Render UI.
- Receive props.
- Raise events through callbacks.
- Avoid owning unrelated data-fetching logic.

## **5.2 Container Component**

A container handles data and passes it to the presentational component.

```jsx
import { useEffect, useState } from "react";

function EmployeeContainer() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        const response = await fetch("/api/employees", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch employees");
        }

        const data = await response.json();
        setEmployees(data);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEmployees().catch(error => {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    });

    return () => controller.abort();
  }, []);

  function handleSelect(employee) {
    console.log("Selected:", employee);
  }

  if (loading) {
    return <p>Loading employees...</p>;
  }

  return (
    <EmployeeList
      employees={employees}
      onSelect={handleSelect}
    />
  );
}
```

## **5.3 Architecture**

[React 컴포넌트 설계 원칙과 패턴으로 품질 높이기 - React, 알고 쓰자 9일차 | PromleeBlog](https://images.openai.com/static-rsc-4/0klfnB4mWqUXipPA-ux5uQr0z194CHtytnEw8kFu5AGpD9bfnu15kaUxFKDkzoE6AhOHfq0pWijv4Ogt85w0xNO3Iuvb1h7CGtKwIsT4FFJ1YSy9itVv3vtsVVaSDE8X0GZjx_SvjLoAXJetEJOsIQOIbl3YZKjlbb0k0Opi66U?purpose=inline)

[promleeblog.com](https://www.promleeblog.com/blog/post/250-9-react-design-principle?utm_source=chatgpt.com)

```text
EmployeeContainer
       |
       | Data + Callbacks
       v
EmployeeList
       |
       v
      UI
       |
       | User interaction
       v
   Callback
       |
       v
EmployeeContainer
```

## **5.4 Comparison**

| Container                     | Presentational                      |
| ----------------------------- | ----------------------------------- |
| Handles data and state        | Focuses on rendering                |
| Coordinates business behavior | Displays information                |
| Can fetch API data            | Usually receives data through props |
| Owns application interactions | Notifies parent through callbacks   |
| More orchestration logic      | More UI logic                       |

### **Is this pattern still necessary in modern React?**

Not as a strict rule.

Modern React encourages composition and custom hooks. A component can handle data and render UI without requiring a separate container component.

For example:

```jsx
function EmployeeListContainer() {
  const { employees, loading } = useEmployees();

  if (loading) return <p>Loading...</p>;

  return <EmployeeList employees={employees} />;
}
```

Here, the custom hook separates data logic while the container remains small.

**Senior interview answer:** I use this separation when it improves reuse and testability, but I do not create a container for every component. Custom hooks and composition often provide a cleaner modern alternative.

