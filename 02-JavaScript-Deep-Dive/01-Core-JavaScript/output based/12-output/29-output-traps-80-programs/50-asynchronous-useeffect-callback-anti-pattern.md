# Asynchronous useEffect Callback Anti-Pattern (9.03.12 PM.png)

### 3. Asynchronous `useEffect` Callback Anti-Pattern (`9.03.12 PM.png`)

```jsx
useEffect(async () => {
  // callback function
}, []);

```

* **The Problem:** An `async` function implicitly returns a **Promise**.
* In React, `useEffect` requires its return value to be **either a cleanup function or `undefined**`. Returning a Promise confuses React when it tries to run cleanup (`promise()`).
* **Correct Pattern:** Define and call an async function inside the synchronous effect:

```jsx
useEffect(() => {
  const fetchData = async () => {
    // your async code
  };
  fetchData();
}, []);

```

---

