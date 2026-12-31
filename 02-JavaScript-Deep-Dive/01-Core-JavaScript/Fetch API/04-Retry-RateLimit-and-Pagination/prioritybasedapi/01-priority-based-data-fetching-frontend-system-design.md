# Priority-Based Data Fetching (Frontend System Design)

This is a common **Senior React / Frontend Architect** design question.

## Problem

A dashboard loads multiple APIs:

```text
1. User Profile API          Critical
2. Permissions API           Critical
3. Notifications API         High
4. Dashboard Widgets API     Medium
5. Recommendations API       Low
6. Analytics API             Low
```

If all requests execute simultaneously:

```js
Promise.all([
  fetchUser(),
  fetchPermissions(),
  fetchNotifications(),
  fetchWidgets(),
  fetchRecommendations(),
  fetchAnalytics()
]);
```

the browser may spend resources fetching low-priority data while critical UI data is still loading.

***

