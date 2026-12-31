# React Hook Example

```tsx
function usePriorityFetch() {
  const [data, setData] = useState({});

  const fetchData = async () => {
    const [user, permissions] =
      await Promise.all([
        fetchUser(),
        fetchPermissions(),
      ]);

    setData(prev => ({
      ...prev,
      user,
      permissions
    }));

    const notifications =
      await fetchNotifications();

    setData(prev => ({
      ...prev,
      notifications
    }));

    fetchAnalytics().then(
      analytics =>
        setData(prev => ({
          ...prev,
          analytics
        }))
    );
  };

  return { data, fetchData };
}
```

***

