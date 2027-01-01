# Option 2: Split queries by data responsibility

### **Option 2: Split queries by data responsibility**

Often this is the better architecture.

Instead of repeatedly fetching the entire dashboard just to update notification counts:

```plaintext
Dashboard
  ├── Account Summary API
  ├── Transactions API
  ├── Notifications API
  └── Profile API
```

Example:

```javascript
function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    staleTime: 60_000,
  });
}

function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
    refetchInterval: 5_000,
  });
}
```

Now the notification count can update independently.

