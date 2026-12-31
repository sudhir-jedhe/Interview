# React Example 1: Event Handler HOF

Very common interview question.

```jsx
function UserList() {

  const handleClick =
    (id) =>
      () => {

        console.log(
          "User Id:",
          id
        );

      };

  return (
    <>
      <button onClick={handleClick(101)}>
        Edit User 101
      </button>

      <button onClick={handleClick(102)}>
        Edit User 102
      </button>
    </>
  );
}
```

<details><summary>Show Output</summary>


```text
Edit User 101
→ User Id: 101

Edit User 102
→ User Id: 102
```

Here:

```javascript
handleClick(id)
```

returns another function.

Therefore:

```text
Higher-Order Function ✅
```

***


</details>

