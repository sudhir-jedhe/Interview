# Unread Count

```tsx
const unreadCount =
  notifications.filter(
    notification =>
      !notification.isRead
  ).length;
```

```tsx
<h2>
  Notifications (
  {unreadCount})
</h2>
```

***

