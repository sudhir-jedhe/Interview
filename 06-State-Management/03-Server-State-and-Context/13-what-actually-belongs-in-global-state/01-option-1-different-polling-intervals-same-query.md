# Option 1: Different polling intervals, same query

### **Option 1: Different polling intervals, same query**

TanStack Query supports observer-level polling configuration.

```javascript
function DashboardHeader() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    staleTime: 60_000,
  });
}

function NotificationCount() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    refetchInterval: 5_000,
  });
}
```

Both observers share the same query cache.

The notification observer can trigger periodic refetches. When the shared query data updates, other subscribed components can receive the updated data too.

**Important:** A five-second polling interval means the shared query may refresh every five seconds, not that only the notification component receives fresh data.

Also, differing `staleTime` values affect individual observers' freshness decisions. They do not create independent copies of the cache.

