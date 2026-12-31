# 5. Real React Examples

## React.memo

```jsx
const UserCard =
  React.memo(
    function UserCard({
      user
    }) {
      return (
        <div>
          {user.name}
        </div>
      );
    }
  );
```

`React.memo()` is a Higher-Order Function because it takes a component and returns an enhanced component.

***

## Redux Middleware

The training material contains a middleware example:

```javascript
const myLogger =
  store =>
    next =>
      action => {

        console.log(action);

        next(action);
      };
```

This is a classic Higher-Order Function and currying pattern.

***

