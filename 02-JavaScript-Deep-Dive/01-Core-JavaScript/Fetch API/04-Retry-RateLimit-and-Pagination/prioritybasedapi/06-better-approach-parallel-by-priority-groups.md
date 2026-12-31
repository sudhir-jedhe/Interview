# Better Approach: Parallel by Priority Groups

Instead of sequential requests:

```text
Profile
↓
Permissions
↓
Notifications
```

Group priorities:

```ts
const groups = {
  high: [...],
  medium: [...],
  low: [...]
};
```

Execute:

```ts
await Promise.all(high);

await Promise.all(medium);

await Promise.all(low);
```

Example:

```ts
async function fetchDashboard() {
  await Promise.all([
    fetchUser(),
    fetchPermissions(),
  ]);

  await Promise.all([
    fetchNotifications(),
  ]);

  await Promise.all([
    fetchWidgets(),
    fetchAnalytics(),
  ]);
}
```

***

