# Delete Notification

```js
const deleteNotification =
  id => {
    setNotifications(prev =>
      prev.filter(
        notification =>
          notification.id !== id
      )
    );
  };
```

***

