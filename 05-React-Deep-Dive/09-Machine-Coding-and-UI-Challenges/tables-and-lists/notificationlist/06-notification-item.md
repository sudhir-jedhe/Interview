# Notification Item

```tsx
function NotificationItem({
  notification,
  onRead,
}) {
  return (
    <div
      className={`item ${
        notification.isRead
          ? ""
          : "unread"
      }`}
    >
      <h4>
        {
          notification.title
        }
      </h4>

      <p>
        {
          notification.message
        }
      </p>

      <small>
        {
          notification.createdAt
        }
      </small>

      {!notification.isRead && (
        <button
          onClick={() =>
            onRead(
              notification.id
            )
          }
        >
          Mark Read
        </button>
      )}
    </div>
  );
}
```

***

