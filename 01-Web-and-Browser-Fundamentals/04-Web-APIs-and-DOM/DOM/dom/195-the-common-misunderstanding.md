# The Common Misunderstanding

Many developers assume:

```text
React Virtual DOM
=
Only Render What Is Visible
```

❌ Wrong.

React still renders:

```jsx
users.map((user) => <Row key={user.id} />);
```

for every item.

If there are:

```text
100,000 rows
```

React still creates:

```text
100,000 Fibers
100,000 VDOM Nodes
100,000 DOM Elements
```

before diffing can even happen.

---

