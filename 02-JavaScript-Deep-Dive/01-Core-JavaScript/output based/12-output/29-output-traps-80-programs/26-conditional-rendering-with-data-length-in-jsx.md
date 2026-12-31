### 7. Conditional Rendering with `data.length` in JSX (`10.38.14 PM.png`)

```jsx
function App() {
  const data = [1, 2, 3, 4];

  return (
    <div>
      {data && data.length && data.map(d => (
        <h1 key={d}>{d}</h1>
      ))}
    </div>
  );
}

```

* **The Bug / Trap:** If `data` is empty (`data = []`), `data.length` is `0`.
* In JavaScript/React JSX, the expression `true && 0 && ...` evaluates to `0`. React renders falsy numbers directly to the DOM, printing a literal `0` on the screen.
* **Fix:** Use a boolean check: `{data?.length > 0 && data.map(...)}` or `{Boolean(data.length) && ...}`.

---

