# React Example 4: Array Methods

### map()

```jsx
const users = [
  "Sudhir",
  "John",
  "Apoorva"
];

function App() {

  return (
    <ul>
      {users.map(user => (
        <li key={user}>
          {user}
        </li>
      ))}
    </ul>
  );
}
```

Because:

```javascript
map()
```

accepts a function.

It is a Higher-Order Function.

***

