# **7. Higher-Order Components (HOC)**

A Higher-Order Component is a function that takes a component and returns an enhanced component.

A common signature:

```js
const EnhancedComponent = withFeature(Component);
```

HOCs are useful for sharing cross-cutting component behavior.

Examples:

- Authentication checks.
- Permissions.
- Logging.
- Feature flags.
- Data injection.
- Error handling.

## **7.1 Basic HOC Example**

```jsx
function withLoading(WrappedComponent) {
  return function EnhancedComponent({
    loading,
    ...props
  }) {
    if (loading) {
      return <p>Loading...</p>;
    }

    return <WrappedComponent {...props} />;
  };
}
```

Usage:

```js
function EmployeeList({ employees }) {
  return (
    <ul>
      {employees.map(employee => (
        <li key={employee.id}>
          {employee.name}
        </li>
      ))}
    </ul>
  );
}

const EmployeeListWithLoading =
  withLoading(EmployeeList);
```

```jsx
function App() {
  return (
    <EmployeeListWithLoading
      loading={false}
      employees={[
        { id: 1, name: "John" },
        { id: 2, name: "David" }
      ]}
    />
  );
}
```

## **7.2 Authentication HOC Example**

```jsx
function withAuthorization(WrappedComponent) {
  return function AuthorizedComponent(props) {
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <p>Please login</p>;
    }

    return <WrappedComponent {...props} />;
  };
}
```

Usage:

```js
const ProtectedDashboard =
  withAuthorization(Dashboard);
```

**Security note:** This is a UI-level access check only. The backend must independently authenticate users and authorize every protected operation.

## **7.3 HOC Best Practices**

- Pass unrelated props through.
- Use descriptive display names.
- Avoid creating HOCs during component rendering.
- Avoid mutating the wrapped component.
- Preserve refs when needed with `forwardRef`.
- Consider static properties and hoisting when appropriate.

### **HOC vs Custom Hook**

| HOC                                            | Custom Hook                      |
| ---------------------------------------------- | -------------------------------- |
| Accepts a component                            | Shares logic between components  |
| Returns an enhanced component                  | Returns values and functions     |
| Can wrap rendering behavior                    | Used inside function components  |
| May create wrapper nesting                     | Avoids wrapper nesting           |
| Useful for cross-cutting component composition | Often simpler for stateful logic |

