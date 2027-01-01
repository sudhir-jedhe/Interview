# Unread Count

```js
const unreadCount = notifications.filter(
  (notification) => !notification.isRead,
).length;
```

```js
<h2>Notifications ({unreadCount})</h2>
```

---
