# Why does mutation create hidden bugs?

## **24. Why does mutation create hidden bugs?**

Mutation changes an existing object rather than creating a new reference.

```javascript
const user = {
  name: "React",
};

user.name = "JavaScript";
```

Any code holding a reference to `user` now sees the changed value.

In React:

```javascript
const [user, setUser] = useState({
  name: "React",
});

// Incorrect
user.name = "JavaScript";
setUser(user);
```

React may skip the update because the reference hasn't changed.

Correct:

```javascript
setUser((previous) => ({
  ...previous,
  name: "JavaScript",
}));
```

