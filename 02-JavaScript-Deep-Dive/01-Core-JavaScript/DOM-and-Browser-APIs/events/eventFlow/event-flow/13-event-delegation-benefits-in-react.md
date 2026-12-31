# Event Delegation Benefits in React

React uses a delegated event system internally rather than attaching native listeners directly to every element. This helps React handle events efficiently across large component trees.

## Why Event Delegation?

Imagine rendering 1,000 list items.

### ❌ Without Event Delegation

```jsx
{users.map(user => (
  <button
    key={user.id}
    onClick={() =>
      console.log(user.name)
    }
  >
    {user.name}
  </button>
))}
```

Conceptually:

```text
1000 Buttons
1000 Event Handlers
```

***

### ✅ With Event Delegation

Attach one handler to the parent.

```jsx
function UserList() {
  const users = [
    { id: 1, name: "Sudhir" },
    { id: 2, name: "John" }
  ];

  const handleClick = (e) => {
    const item =
      e.target.closest("[data-id]");

    if (!item) return;

    console.log(
      item.dataset.id
    );
  };

  return (
    <div onClick={handleClick}>
      {users.map(user => (
        <button
          key={user.id}
          data-id={user.id}
        >
          {user.name}
        </button>
      ))}
    </div>
  );
}
```

Benefits:

```text
✅ Lower memory usage
✅ Better performance
✅ Works with dynamically added items
✅ Easier maintenance
✅ Fewer event listeners
```

***

