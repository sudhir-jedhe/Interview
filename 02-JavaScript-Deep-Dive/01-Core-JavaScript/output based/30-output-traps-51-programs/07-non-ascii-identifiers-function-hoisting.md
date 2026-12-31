# Non-ASCII Identifiers & Function Hoisting (10.47.22 PM.png)

### 7. Non-ASCII Identifiers & Function Hoisting (`10.47.22 PM.png`)

```javascript
function मधुशाला() {
  return फू;
  console.log('YO');
  फू = 10;
  function फू() {}
  var फू = '11';
}

console.log(typeof मधुशाला());

```

* **Unicode Identifiers:** JavaScript fully supports valid non-ASCII / Unicode identifiers (`मधुशाला`, `फू`).
* **Hoisting Execution:**

1. The local function declaration `function फू() {}` hoists to the top with its definition.
2. `return फू;` immediately executes and returns that function instance.
3. Subsequent statements (`console.log`, assignments) are unreachable.

* **`typeof` Return:** `typeof` a function reference is `"function"`.
* **Output:** `"function"`

---

