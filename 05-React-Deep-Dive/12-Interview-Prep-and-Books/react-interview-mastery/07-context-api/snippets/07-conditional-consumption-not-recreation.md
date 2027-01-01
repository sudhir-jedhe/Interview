# Snippet: Consuming context conditionally based on a prop, not re-creating the context itself

```js
function Avatar({ useCurrentUser }) {
  const { user } = useAuth();
  const displayUser = useCurrentUser ? user : null;
  return (
    <img src={displayUser?.avatarUrl ?? "/default-avatar.png"} alt="avatar" />
  );
}
```
