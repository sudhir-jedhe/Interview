# 6. React Diffing Rules

## Rule 1

Different element types:

### Before

```js
<div />
```

### After

```js
<span />
```

React:

```text
Remove Old Node
Create New Node
```

---

## Rule 2

Same element type:

### Before

```js
<div className="red" />
```

### After

```js
<div className="blue" />
```

React:

```text
Update Attribute Only
```

---

## Rule 3

Lists Need Keys

```js
users.map((user) => <Row key={user.id} />);
```

Keys help React identify:

```text
Added Items
Removed Items
Moved Items
```

efficiently. [8](https://github.com/SuryaSahh/-Virtual-DOM-Reconciliation-and-React-Fiber)

---
