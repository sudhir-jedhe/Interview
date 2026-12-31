# Notifications List

```tsx
function NotificationsList() {
  const [
    notifications,
    setNotifications,
  ] = useState([]);

  const markAsRead = id => {
    setNotifications(prev =>
      prev.map(
        notification =>
          notification.id === id
            ? {
                ...notification,
                isRead: true,
              }
            : notification
      )
    );
  };

  return (
    <div>
      {notifications.map(
        notification => (
          <NotificationItem
            key={
              notification.id
            }
            notification={
              notification
            }
            onRead={
              markAsRead
            }
          />
        )
      )}
    </div>
  );
}
```

***

