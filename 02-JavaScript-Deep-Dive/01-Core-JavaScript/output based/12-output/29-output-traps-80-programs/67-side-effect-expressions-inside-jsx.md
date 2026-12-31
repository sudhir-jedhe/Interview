# Side Effect Expressions inside JSX (9.14.18 PM.png)

### 2. Side Effect Expressions inside JSX (`9.14.18 PM.png`)

```jsx
function App() {
  return (
    <div>
      {console.log("hello")}
    </div>
  );
}

```

* **Explanation:** `console.log("hello")` is a valid JavaScript expression that logs `"hello"` to the browser console and returns `undefined`. Since React ignores `undefined`, nothing is rendered into the DOM between the `<div>` tags.
* **Output:** Logs `"hello"` in the console; DOM renders `<div></div>`.

---

