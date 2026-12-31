# 1. React Example Using `closest()` for Event Delegation

Event delegation allows one click handler to manage all child elements.

### Example: User List

```jsx
function UserList() {
  const users = [
    { id: 1, name: "Sudhir" },
    { id: 2, name: "John" },
    { id: 3, name: "David" }
  ];

  const handleClick = (event) => {
    const userCard =
      event.target.closest(".user-card");

    if (!userCard) return;

    console.log(
      "User ID:",
      userCard.dataset.id
    );
  };

  return (
    <div onClick={handleClick}>
      {users.map(user => (
        <div
          key={user.id}
          className="user-card"
          data-id={user.id}
        >
          <h3>{user.name}</h3>
          <button>Edit</button>
        </div>
      ))}
    </div>
  );
}
```

***

### DOM Traversal Flow

```text
Button Click
    ↓
event.target
    ↓
closest(".user-card")
    ↓
Parent Card Found
```

Even if the user clicks:

&lt;button&gt;Edit&lt;/button&gt;![Visualization](../../../../Assets/images/extracted/21-1-react-example-using-closest-for-event-deleg-47c86853-01.png)

`closest()` finds:

&lt;div class="user-card"&gt;![Visualization](../../../../Assets/images/extracted/21-1-react-example-using-closest-for-event-deleg-47c86853-02.png)

***

