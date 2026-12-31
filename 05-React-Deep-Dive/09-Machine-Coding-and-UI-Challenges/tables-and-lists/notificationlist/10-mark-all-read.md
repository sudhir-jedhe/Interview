# Mark All Read

```js
const markAllRead = () => {
  setNotifications(prev =>
    prev.map(
      notification => ({
        ...notification,
        isRead: true,
      })
    )
  );
};
```

***

