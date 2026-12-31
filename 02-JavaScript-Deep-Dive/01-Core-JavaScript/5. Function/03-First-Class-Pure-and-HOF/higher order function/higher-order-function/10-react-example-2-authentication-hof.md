# React Example 2: Authentication HOF

```jsx
const withAuth =
  (Component) => {

    return function(props) {

      const isAuthenticated =
        true;

      if (!isAuthenticated) {

        return (
          <h2>
            Access Denied
          </h2>
        );
      }

      return (
        <Component
          {...props}
        />
      );
    };
  };
```

Usage:

```jsx
function Dashboard() {
  return <h1>Dashboard</h1>;
}

const SecureDashboard =
  withAuth(Dashboard);
```

This is a classic HOF pattern.

***

