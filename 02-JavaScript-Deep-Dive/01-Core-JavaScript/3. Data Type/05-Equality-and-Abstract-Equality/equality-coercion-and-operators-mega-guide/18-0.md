# **0**

Unexpected zero displayed in the UI.

Correct:

```js
function EmployeeList({ employees }) {
  return <div>{employees.length > 0 && <p>Employees found</p>}</div>;
}
```

### **Scenario 2: Empty array treated as available data**

Incorrect:

```js
function EmployeeList({ employees }) {
  return <div>{employees && <p>Employee data available</p>}</div>;
}
```

An empty array is truthy, so the message is displayed even when there are no employees.

Correct:

```js
function EmployeeList({ employees = [] }) {
  return (
    <div>
      {employees.length > 0 ? (
        <p>Employee data available</p>
      ) : (
        <p>No employees found</p>
      )}
    </div>
  );
}
```

### **Scenario 3: String **`"0"`** vs number **`0`

```js
function Balance({ amount }) {
  return (
    <div>{amount ? <p>Balance: {amount}</p> : <p>No balance available</p>}</div>
  );
}
```

Consider:

```js
<Balance amount={0} />
<Balance amount={"0"} />
```

Results:

- Numeric `0` is falsy, so it displays "No balance available".
- String `"0"` is truthy, so it displays "Balance: 0".

This creates inconsistent UI for values that may represent the same business amount.

Better:

```js
function Balance({ amount }) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return <p>Invalid balance</p>;
  }

  return <p>Balance: {numericAmount}</p>;
}
```

For production financial applications, also validate the original input format rather than relying only on `Number()`.

### **Senior developer interview answer**

Implicit coercion can create bugs in React because JSX uses JavaScript expressions. For example, using `employees.length && <Component />` can render `0` when the array is empty. Similarly, empty arrays are truthy, and numeric zero is falsy. I avoid these problems by using explicit comparisons such as `employees.length > 0`, validating API data, and using explicit type conversion at application boundaries.
