### Solution 3: Provide a Custom Comparator to `React.memo`

Pass a custom comparison function as the second argument to `React.memo` to perform deep/custom property checks:

```jsx
const Child = React.memo(
  ({ user }) => {
    console.log("Rendered");
    return <h1>{user.name}</h1>;
  },
  (prevProps, nextProps) => {
    // Custom comparison logic: compare values instead of object references
    return prevProps.user.name === nextProps.user.name;
  }
);

```

---

# Summary Checklist for Interviews

| Prop Type Passed to Memoized Child            | How React Compares It      | Re-renders on Parent State Change?               |
| --------------------------------------------- | -------------------------- | ------------------------------------------------ |
| **Primitive (`string`, `number`, `boolean`)** | Value Comparison           | ❌ **No** (Skipped)                               |
| **Inline Object (`{{ name: "Priya" }}`)**     | New Reference Created      | ✅ **Yes** (Memo broken)                          |
| **Inline Function (`() => doSomething()`)**   | New Reference Created      | ✅ **Yes** (Memo broken - fix with `useCallback`) |
| **`useMemo()` / `useCallback()` Value**       | Stable Reference Preserved | ❌ **No** (Skipped)                               |

*****************

Your explanation is mostly correct and is a very important Senior React Developer interview topic. The central concept is:

`React.memo()`** can skip a child render caused by its parent when the child's props have not changed. It cannot prevent renders caused by the child's own state or consumed Context changes.**

There are a few subtle corrections worth making before using this as interview preparation.

# **1. First, understand the original example**

```javascript
import React, { useState } from "react";

const Child = React.memo(({ user }) => {
  console.log("Child rendered");

  return <h1>{user.name}</h1>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Child user={{ name: "Priya" }} />

      <button onClick={() => setCount(count + 1)}>
        {count} +
      </button>
    </>
  );
}
```

Child re-renders

**Why?**

1. Clicking the button updates `count`.
2. `Parent` re-renders.
3. A new object is created by `{ name: "Priya" }`.
4. The new `user` reference differs from the previous reference.
5. `React.memo()` detects changed props and renders `Child` again.

The important distinction: React isn't comparing the contents of the objects. It compares their references.

# **2. One important correction: How shallow comparison works**

Your note says React.memo uses `Object.is` for shallow comparison. This is correct, but explain it precisely.

React compares each individual prop using `Object.is`.

```javascript
Object.is(10, 10);             // true
Object.is("React", "React");   // true
Object.is(true, true);         // true

Object.is({}, {});             // false
Object.is([], []);             // false

const fn1 = () => {};
const fn2 = () => {};

Object.is(fn1, fn2);           // false
```

For example:

```javascript
const previousProps = {
  name: "Priya",
  age: 25,
};

const nextProps = {
  name: "Priya",
  age: 25,
};
```

Even though the values look identical:

```javascript
Object.is(previousProps.name, nextProps.name); // true
Object.is(previousProps.age, nextProps.age);   // true
Object.is(previousProps, nextProps);           // false
```

React.memo's default comparison is effectively a shallow comparison of the props object, not a deep comparison of nested values.

# **3. Three ways to fix the example**

## **Solution 1: Move static data outside the component**

Best when the object never changes.

```javascript
const USER_DATA = {
  name: "Priya",
};

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Child user={USER_DATA} />

      <button onClick={() => setCount(c => c + 1)}>
        {count} +
      </button>
    </>
  );
}
```

Now the object reference remains stable.

## **Solution 2: Use useMemo for dynamic objects**

Best when an object depends on props or state.

```javascript
import { useMemo, useState } from "react";

function Parent({ name }) {
  const [count, setCount] = useState(0);

  const user = useMemo(
    () => ({ name }),
    [name]
  );

  return (
    <>
      <Child user={user} />

      <button onClick={() => setCount(c => c + 1)}>
        {count} +
      </button>
    </>
  );
}
```

When `count` changes but `name` remains the same, the memoized object reference is reused.

## **Solution 3: Custom comparison function**

Useful when you have a specific, inexpensive comparison requirement.

```javascript
const Child = React.memo(
  function Child({ user }) {
    console.log("Child rendered");

    return <h1>{user.name}</h1>;
  },
  (prevProps, nextProps) => {
    return prevProps.user.name === nextProps.user.name;
  }
);
```

Important: Returning `true` means **skip rendering** because the component's output is considered equivalent. Returning `false` means render again.

Be careful: if the child uses additional props, your comparator must account for them. Incorrect comparisons can cause stale UI or stale callback behavior.

# **4. Can a memoized component still re-render?**

Absolutely. This is one of the most important interview questions.

| Scenario                                            | Does memoized child re-render? |
| --------------------------------------------------- | ------------------------------ |
| Parent re-renders, props unchanged                  | Usually no                     |
| Parent re-renders, object prop gets new reference   | Yes                            |
| Parent re-renders, function prop gets new reference | Yes                            |
| Child's own state changes                           | Yes                            |
| Consumed Context value changes                      | Yes                            |
| Child receives changed props                        | Yes                            |
| Child is remounted because its key/type changes     | Yes, new instance              |

### **Example: Child's own state**

```javascript
const Child = React.memo(function Child() {
  const [value, setValue] = useState(0);

  console.log("Child rendered");

  return (
    <button onClick={() => setValue(v => v + 1)}>
      {value}
    </button>
  );
});
```

Even though `Child` is memoized, clicking its own button updates its state, so it renders again.

### **Example: Context changes**

```javascript
const ThemeContext = React.createContext("light");

const Child = React.memo(function Child() {
  const theme = useContext(ThemeContext);

  console.log("Child rendered");

  return <div>Theme: {theme}</div>;
});
```

If the provider's value changes, `Child` re-renders because it consumes that Context.

`React.memo()` does not block Context updates.

# **5. Difference between React.memo, useMemo and useCallback**

This question is frequently asked in senior interviews.

| Feature         | Purpose                                    | What does it memoize?              |
| --------------- | ------------------------------------------ | ---------------------------------- |
| `React.memo()`  | Skip unnecessary component renders         | Component rendering based on props |
| `useMemo()`     | Avoid recalculating expensive values       | Computed value                     |
| `useCallback()` | Maintain function identity between renders | Function reference                 |

### **Practical example**

```javascript
const Child = React.memo(({ user, onUpdate }) => {
  console.log("Child rendered");

  return (
    <button onClick={onUpdate}>
      {user.name}
    </button>
  );
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(
    () => ({ name: "Priya" }),
    []
  );

  const handleUpdate = useCallback(() => {
    console.log("Updated");
  }, []);

  return (
    <>
      <Child
        user={user}
        onUpdate={handleUpdate}
      />

      <button onClick={() => setCount(c => c + 1)}>
        Increment: {count}
      </button>
    </>
  );
}
```

When `count` changes:

* Parent re-renders.
* `user` retains its reference.
* `handleUpdate` retains its reference.
* Child's props remain unchanged.
* React.memo can skip the child's render.

# **6. A tricky interview trap: Same object reference, changed contents**

Consider this example:

```javascript
const Child = React.memo(({ user }) => {
  return <h1>{user.name}</h1>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = { name: "Priya" };

  // Imagine mutating a previously stored user object here.
}
```

There is an important distinction between creating a new object and mutating an existing object.

If you mutate an existing object and pass the same reference again:

```javascript
user.name = "Rahul";
```

React.memo may consider the prop unchanged because the reference is identical.

This can result in stale UI.

**Senior-level lesson:** Never mutate objects or arrays used as React state or props. Use immutable updates.

# **7. Why React.memo can sometimes make performance worse**

Memoization is not free.

React needs to:

* Compare previous and next props.
* Maintain memoization-related bookkeeping.
* Potentially execute a custom comparison function.

If a component is very small and inexpensive to render, the comparison overhead may outweigh the rendering cost.

For example, memoizing a simple text component used a few times may provide no measurable benefit.

Use memoization when:

* A component renders frequently.
* Rendering is relatively expensive.
* Its props often remain unchanged.
* Profiling shows unnecessary renders are a real bottleneck.

Avoid adding `React.memo()` everywhere without measuring.

# **8. Another senior-level topic: React Compiler**

Modern React also has the React Compiler.

It can automatically optimize component rendering and memoization, reducing the need to manually add `React.memo`, `useMemo`, and `useCallback` in supported configurations.

However:

* It doesn't eliminate every render.
* It doesn't replace good state architecture.
* It doesn't make mutation safe.
* You should still understand manual memoization for debugging and interviews.

# **9. Interview practice**

**React.memo knowledge check**

5/5 answered

**Q1. A memoized child receives the same primitive props after its parent re-renders. What happens?**

Child always renders

Child can skip rendering

Child is unmounted

**Correct**

The default comparison finds the primitive props unchanged, so React can skip the parent-driven render.

**Q2. A memoized child consumes Context. The provider value changes. What happens?**

Child never renders

Child re-renders

React.memo throws an error

**Correct**

Context updates can cause a consumer to re-render even when it is wrapped in React.memo.

**Q3. What does a custom comparator returning true mean?**

Render the component

Skip rendering

Unmount the component

**Correct answer: Skip rendering**

True means React considers the props equivalent and can skip the render.

**Q4. Which hook helps stabilize a callback reference?**

useEffect

useRef

useCallback

**Correct answer: useCallback**

useCallback caches a function definition between renders while its dependencies remain unchanged.

**Q5. Should every React component use React.memo?**

Yes, always

No, measure first

Only components with JSX

**Correct answer: No, measure first**

Memoization has a cost. Use it when profiling identifies a worthwhile optimization.

**Score: 2/5**

Try again

# **10. Final interview answer to remember**

> React.memo is a higher-order component that optimizes functional components by performing a shallow comparison of their props using Object.is for individual prop values.
>
> If the props remain unchanged, React can skip a render caused by the parent. However, React.memo does not prevent re-renders caused by the component's own state updates or changes to Context that it consumes.
>
> When objects, arrays or functions are recreated during every parent render, their references change and memoization may not work. We can stabilize references using useMemo and useCallback.
>
> I use React.memo selectively after profiling because memoization itself has a performance cost.

**One final distinction to remember:** React.memo optimizes component rendering; useMemo optimizes value calculations; useCallback optimizes function identity.
