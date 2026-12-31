# Statements vs. Expressions inside JSX (9.13.26 PM.png)

### 6. Statements vs. Expressions inside JSX (`9.13.26 PM.png`)

```jsx
function App() {
  return (
    <div>
      {
        if (true) {
          console.log("inside if");
        }
      }
    </div>
  );
}

```

* **Issue:** JSX curly braces `{}` accept only **JavaScript expressions** (values, ternaries, `.map()`). An `if` block is a **statement**, which cannot be embedded directly in JSX.
* **Output:** `SyntaxError: Unexpected token 'if'`
* **Fix:** Use a ternary expression: `{true ? console.log("inside if") : null}`.

---

