# Snippet: Ternary conditional rendering — two mutually exclusive branches

```js
function AuthGate({ isLoggedIn }) {
  return isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>;
}
```
