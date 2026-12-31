# **React.memo() – Senior React Interview Questions**

## **1. What is **`React.memo()`**?**

`React.memo()` is a higher-order component that prevents a functional component from re-rendering when its props have not changed.

React compares the previous props with the new props. If they are equal according to its default shallow comparison, React can skip rendering that component.

```javascript
const User = React.memo(function User({ name }) {
  console.log("User rendered");

  return <h2>{name}</h2>;
});
```

Parent component:

```javascript
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>

      <User name="Sudhir" />
    </>
  );
}
```

**What happens?**

- Parent re-renders when `count` changes.
- `User` receives the same `name` prop.
- React can skip rendering `User`.

## **2. How does shallow comparison work?**

React.memo's default comparison checks each prop using `Object.is()`.

It compares:

- Number of props.
- Prop names.
- Values of corresponding props.

Example:

```javascript
Object.is(10, 10); // true
Object.is("React", "React"); // true

Object.is({}, {}); // false
Object.is([], []); // false

const obj = {};
Object.is(obj, obj); // true
```

**Important:** It does not perform deep comparison of nested objects.

```javascript
const previous = {
  user: {
    name: "Alex",
  },
};

const next = {
  user: {
    name: "Alex",
  },
};

Object.is(previous.user, next.user); // false
```

Even though the nested data looks identical, the object references are different.

## **3. What types of values are compared?**

| Value type | Comparison behavior  |
| ---------- | -------------------- |
| Number     | Value comparison     |
| String     | Value comparison     |
| Boolean    | Value comparison     |
| Null       | Value comparison     |
| Undefined  | Value comparison     |
| Object     | Reference comparison |
| Array      | Reference comparison |
| Function   | Reference comparison |
| Symbol     | Identity comparison  |

Remember: `Object.is()` has a few differences from `===`, including its handling of `NaN` and `-0`.

## **4. Why do functions and objects often cause unnecessary re-renders?**

Because JavaScript creates new references when new functions and objects are created.

Example:

```javascript
function App() {
  const [count, setCount] = useState(0);

  const user = {
    name: "Alex",
  };

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>

      <User user={user} onClick={handleClick} />
    </>
  );
}
```

On every parent render:

- A new `user` object is created.
- A new `handleClick` function is created.
- Their references change.
- `React.memo()` detects changed props.
- `User` renders again.

## **5. Why does an inline function break memoization?**

Every time the parent renders, the inline function gets a new identity.

```javascript
<Child onClick={() => console.log("Hello")} />
```

Even though the function's code is identical:

```javascript
const first = () => {};
const second = () => {};

Object.is(first, second); // false
```

### **Solution: **`useCallback()`

```javascript
function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Hello");
  }, []);

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>

      <Child onClick={handleClick} />
    </>
  );
}

const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Click</button>;
});
```

Now the function reference remains stable between renders, provided its dependencies do not change.

## **6. Why does an inline object break memoization?**

Example:

```javascript
<Child user={{ name: "Alex" }} />
```

A new object is created on every parent render.

### **Solution: **`useMemo()`

```javascript
function App() {
  const [count, setCount] = useState(0);

  const user = useMemo(
    () => ({
      name: "Alex",
    }),
    [],
  );

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>

      <Child user={user} />
    </>
  );
}

const Child = React.memo(function Child({ user }) {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});
```

The object reference stays stable while the dependencies remain unchanged.

## **7. When should **`React.memo()`** be used?**

Use it when:

1. A component renders frequently.
2. Its rendering is relatively expensive.
3. Its props usually remain unchanged.
4. Parent components update frequently.
5. Profiling shows unnecessary rendering is affecting performance.

Example:

```javascript
const TransactionRow = React.memo(function TransactionRow({ transaction }) {
  return (
    <div>
      {transaction.name} - {transaction.amount}
    </div>
  );
});
```

This can be useful in large transaction tables when individual row props remain stable.

## **8. When should you avoid **`React.memo()`**?**

Avoid it when:

- The component is very small and inexpensive.
- Props change on almost every render.
- The component updates frequently through its own state.
- You are adding memoization without measuring performance.
- A custom comparison function is more expensive than rendering.

Example:

```javascript
const Label = React.memo(({ text }) => {
  return <span>{text}</span>;
});
```

For such a simple component, memoization may provide little or no benefit.

## **9. Difference between **`React.memo()`**, **`useMemo()`** and **`useCallback()`

This is one of the most important interview questions.

| Feature    | React.memo                                    | useMemo                                | useCallback             |
| ---------- | --------------------------------------------- | -------------------------------------- | ----------------------- |
| Type       | HOC                                           | Hook                                   | Hook                    |
| Purpose    | Skip component rendering when props are equal | Cache calculated value                 | Cache function identity |
| Works with | Components                                    | Values                                 | Functions               |
| Common use | Expensive child component                     | Expensive calculation or stable object | Stable callback prop    |

### **React.memo**

```javascript
const Child = React.memo(({ name }) => {
  return <h2>{name}</h2>;
});
```

### **useMemo**

```javascript
const total = useMemo(() => {
  return products.reduce((sum, product) => sum + product.price, 0);
}, [products]);
```

### **useCallback**

```javascript
const handleSubmit = useCallback(() => {
  saveData();
}, [saveData]);
```

Remember this relationship:

```javascript
const callback = useCallback(fn, dependencies);
```

Conceptually, this is similar to:

```javascript
const callback = useMemo(() => fn, dependencies);
```

**Interview shortcut:**

- `React.memo`: Memoize a component.
- `useMemo`: Memoize a value.
- `useCallback`: Memoize a function.

## **10. Does React.memo() improve performance in every application?**

No.

It improves performance only when the cost of avoiding rendering is greater than the cost of memoization and comparison.

For a component that renders very quickly, memoization might provide no measurable improvement.

Always profile before applying it.

## **11. Can a memoized component still re-render?**

Yes

`React.memo()` only helps skip renders caused by unchanged props. It does not prevent every possible render.

A memoized component can re-render when:

1. Its props change.
2. Its own state changes.
3. A Context it consumes changes.
4. An external store subscription it uses reports a relevant update.
5. React otherwise needs to render it as part of its rendering process.

Let's understand the important cases.

## **12. What happens when Context changes?**

A component consuming Context can re-render when the provider's value changes, even if the component is wrapped in `React.memo()`.

```javascript
const ThemeContext = createContext("light");

const Child = React.memo(function Child() {
  const theme = useContext(ThemeContext);

  console.log("Child rendered");

  return <h2>{theme}</h2>;
});
```

Parent:

```javascript
function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change Theme
      </button>

      <Child />
    </ThemeContext.Provider>
  );
}
```

When the Context value changes, `Child` re-renders.

**Why?**

Because Context updates are independent of the normal props comparison performed by `React.memo()`.

### **Optimization**

Split Context by responsibility and update frequency. Alternatively, read Context in a small outer component and pass only the required values to a memoized child.

```javascript
function ThemeContainer() {
  const theme = useContext(ThemeContext);

  return <MemoizedChild theme={theme} />;
}

const MemoizedChild = React.memo(function Child({ theme }) {
  return <h2>{theme}</h2>;
});
```

## **13. What happens when the component's own state changes?**

The component re-renders.

```javascript
const Counter = React.memo(function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
});
```

Even though `Counter` is memoized, its own state update causes it to render again.

**Remember:** `React.memo()` compares props. It does not block the component's own state updates.

## **14. Why can React.memo() sometimes make an application slower?**

Memoization is not free.

React may need to:

- Compare previous and next props.
- Maintain memoization-related bookkeeping.
- Retain references and cached values.
- Execute custom comparison functions.

Consider:

```javascript
const Child = React.memo(
  function Child({ data }) {
    return expensiveRender(data);
  },
  (prevProps, nextProps) => {
    return deepEqual(prevProps.data, nextProps.data);
  },
);
```

If `deepEqual()` is expensive, comparison itself can cost more than rendering the component.

Other causes:

- Props change on nearly every render.
- Too many components are memoized.
- Custom comparisons are expensive.
- Memoization makes the code difficult to maintain.

**Senior-level answer:** React.memo is an optimization, not a default component design rule. I use React Profiler to identify expensive repeated renders, stabilize props where appropriate, and measure the result.

# **Part 13. Interview Output-Based Questions**

Try predicting the output before revealing each answer.

**Test your understanding**

4/4 revealed

**Question 1. Does Child render when only the parent's count changes?**

const Child = React.memo(({ name }) => {\
  console.log("Child rendered");\
  return \<p>{name}\</p>;\
});\
\
function App() {\
  const [count, setCount] = useState(0);\
  return <>\
  \<button onClick={() => setCount(c => c + 1)}>+\</button>\
  \<Child name="Alex" />\
  \</>;\
}

<details><summary>Show Answer</summary>


No, not because of the parent update. The name prop remains the same primitive value, so React can skip Child's render.


</details>

**Question 2. Does Child render when the parent passes an inline object?**

const Child = React.memo(({ user }) => {\
  console.log("Child rendered");\
  return \<p>{user.name}\</p>;\
});\
\
function App() {\
  const [count, setCount] = useState(0);\
  return <>\
  \<button onClick={() => setCount(c => c + 1)}>+\</button>\
  \<Child user={{ name: "Alex" }} />\
  \</>;\
}

<details><summary>Show Answer</summary>


Yes. The object is recreated during every parent render, so its reference changes.


</details>

**Question 3. Does memo prevent a component's own state update?**

const Child = React.memo(() => {\
  const [count, setCount] = useState(0);\
  console.log("Child rendered");\
  return \<button onClick={() => setCount(c => c + 1)}>{count}\</button>;\
});

<details><summary>Show Answer</summary>


No. Updating Child's own state causes it to render.


</details>

**Question 4. Does memo prevent Context-triggered rendering?**

const Child = React.memo(() => {\
  const theme = useContext(ThemeContext);\
  console.log("Child rendered");\
  return \<p>{theme}\</p>;\
});

<details><summary>Show Answer</summary>


No. A change to the Context value consumed by Child can cause it to render.

Reset questions


</details>

## **Final interview summary**

If the interviewer asks, "How do you optimize unnecessary React re-renders?", a strong answer is:

> I first use React DevTools Profiler to identify which components are rendering unnecessarily and why. If an expensive child re-renders because its parent updates while its props remain unchanged, I consider React.memo. I stabilize function references with useCallback and object or calculated values with useMemo when that provides a measurable benefit. I also check Context updates, state placement and component boundaries. I avoid blindly memoizing every component because shallow comparisons and additional complexity can outweigh the benefits.
