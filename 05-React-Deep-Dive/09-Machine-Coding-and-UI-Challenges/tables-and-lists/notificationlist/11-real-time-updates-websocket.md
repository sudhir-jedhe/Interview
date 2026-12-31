# Real-Time Updates (WebSocket)

```js
socket.on(
  "notification",
  newNotification => {
    setNotifications(
      prev => [
        newNotification,
        ...prev,
      ]
    );
  }
);
```

***

