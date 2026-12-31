# **3. React Output-Based Interview Questions**

These questions test how well you understand React rendering, closures, state batching and Hooks.

## **Question 1: State updates inside an event handler**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

**What is the output after clicking once?**

Answer: 1

**Why?**

All three calls use the same `count` value from the current render.

Each call effectively does:

```javascript
setCount(0 + 1);
```

React batches these updates.

**Correct way to increment three times:**

```javascript
function handleClick() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```

Now the result is `3`.

## **Question 2: State update with setTimeout**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

**What happens if you click the button three times quickly?**

Answer: Usually 1

Each timeout captures the `count` value from the render in which the click handler was created. If all three callbacks capture `0`, they all set the value to `1`.

Use a functional update:

```javascript
setTimeout(() => {
  setCount((prev) => prev + 1);
}, 1000);
```

Now each callback increments the latest state.

## **Question 3: **`useEffect`** dependency**

```javascript
function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect:", count);
  }, []);

  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}
```

**What gets logged?**

Answer: Effect: 0

The empty dependency array means the effect runs on mount, not whenever `count` changes.

Change it to:

```javascript
useEffect(() => {
  console.log("Effect:", count);
}, [count]);
```

Now it runs after mounting and after each committed change to `count`.

## **Question 4: Object state mutation**

```javascript
function App() {
  const [user, setUser] = useState({
    name: "John",
    age: 25,
  });

  function updateAge() {
    user.age = 30;
    setUser(user);
  }

  return <h2>{user.age}</h2>;
}
```

**What is the problem?**

The object is mutated directly, and the same object reference is passed to `setUser`. React may skip the update because the new state is `Object.is`-equal to the previous state.

Correct implementation:

```javascript
setUser((prev) => ({
  ...prev,
  age: 30,
}));
```

## **Question 5: Parent and child rendering**

```javascript
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");
  return <h2>{name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent rendered");

  return (
    <>
      <Child name="React" />
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
    </>
  );
}
```

**What happens after clicking the button?**

- Parent renders again.
- Child does not render again because its `name` prop remains unchanged.
- `React.memo` performs a shallow comparison of props.

## **Question 6: Function identity**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <Child onClick={handleClick} />
      <button onClick={() => setCount((c) => c + 1)}>{count}</button>
    </>
  );
}
```

If `Child` is wrapped in `React.memo`, will it skip rendering when the parent updates?

**Answer: No.**

A new function is created on every parent render, so the prop reference changes.

Use:

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

This preserves the function reference between renders.

## **Practice: Predict the output**

**React output quiz**

0/4 answered

**1. What does this return after one click?**

setCount(count + 1);\
setCount(count + 1);

0

1

2

**2. What does this return after one click?**

setCount(c => c + 1);\
setCount(c => c + 1);

1

2

3

**3. When does useEffect(() => {}, []) run?**

useEffect(() => {\
  console.log('Effect');\
}, []);

After every render

After mount (plus StrictMode development check)

Only on unmount

**4. Does changing ref.current trigger a render?**

myRef.current = 100;

Yes

No

Only in StrictMode

Reset quiz

