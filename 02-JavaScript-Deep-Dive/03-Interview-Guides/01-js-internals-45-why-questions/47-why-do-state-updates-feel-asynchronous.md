# Why do state updates feel asynchronous?

## **2. Why do state updates feel asynchronous?**

React state behaves as a snapshot for each render.

Calling a state setter requests another render; it doesn't change the state variable inside the currently executing function.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);

    console.log(count); // 0
  }

  return <button onClick={increment}>{count}</button>;
}
```

The current handler still sees `count = 0`.

For updates based on previous state:

```javascript
setCount((previous) => previous + 1);
```

This is particularly important when several updates are queued.

