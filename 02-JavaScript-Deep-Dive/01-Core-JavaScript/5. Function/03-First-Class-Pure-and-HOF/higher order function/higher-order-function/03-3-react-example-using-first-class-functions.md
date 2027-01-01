# 3. React Example Using First-Class Functions

Because JavaScript has **first-class functions**, functions can be passed around like variables.

### Parent Component

```js
function Parent() {
  const handleSave = (data) => {
    console.log("Saved:", data);
  };

  return <Child onSave={handleSave} />;
}
```

---

### Child Component

```js
function Child({ onSave }) {
  return <button onClick={() => onSave("React")}>Save</button>;
}
```

Here:

```javascript
handleSave;
```

is:

```text
✅ Assigned to variable
✅ Passed as prop
✅ Executed later
```

This is possible because functions are first-class citizens.

---
