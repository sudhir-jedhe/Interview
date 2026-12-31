# **12. Practical debugging example**

Suppose a senior interviewer gives you this code:

```javascript
import React, { useState } from "react";

const Child = React.memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = {
    name: "John"
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child user={user} />
    </>
  );
}
```

**Question: Why does Child render whenever the counter changes, even though the user name is unchanged?**

Answer:

Every time `Parent` renders, this expression creates a new object:

```javascript
const user = {
  name: "John"
};
```

The object reference changes, so React.memo's shallow comparison detects a changed prop.

### **Solution**

```javascript
import React, {
  useMemo,
  useState
} from "react";

const Child = React.memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({
    name: "John"
  }), []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child user={user} />
    </>
  );
}
```

Now the object reference remains stable across ordinary parent renders.

