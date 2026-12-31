### 4. Falsy `0` in React JSX Short-Circuiting (`9.02.55 PM.png`)

```jsx
function App() {
  const scoreA = 100;
  const scoreB = 0;

  return (
    <div className="App">
      {scoreA && <h1>AWon</h1>}
      {scoreB && <h1>BWon</h1>}
    </div>
  );
}

```

* **Evaluation:**
* `scoreA && <h1>AWon</h1>` $\rightarrow$ `100 && <h1/>` evaluates to `<h1>AWon</h1>`.
* `scoreB && <h1>BWon</h1>` $\rightarrow$ `0 && <h1/>` evaluates directly to `0`.

* **Rendered Output:** In React, falsy numbers (`0`) are rendered into the DOM as visible text (unlike booleans/`null`/`undefined`).
* **Screen Output:** `AWon` and `0`

---

