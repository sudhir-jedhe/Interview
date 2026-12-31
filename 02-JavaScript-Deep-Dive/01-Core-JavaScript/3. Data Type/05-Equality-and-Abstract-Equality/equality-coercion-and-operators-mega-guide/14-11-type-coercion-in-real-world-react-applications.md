# **11. Type Coercion in Real-World React Applications**

### **Scenario 1: API returns numbers as strings**

Suppose a banking API returns:

```js
const account = {
  balance: "10000",
  pendingAmount: "2000"
};
```

Incorrect:

```js
const total = account.balance + account.pendingAmount;

console.log(total);
// "100002000"
```

Correct:

```js
const total =
  Number(account.balance) +
  Number(account.pendingAmount);

console.log(total);
// 12000
```

In financial applications, also validate that the values are finite and valid before performing calculations. For precise monetary calculations, consider integer minor units or a decimal arithmetic library instead of relying on floating-point numbers.

### **Scenario 2: React conditional rendering**

```js
function EmployeeList({ employees }) {
  return (
    <div>
      {employees.length && <p>Employees found</p>}
    </div>
  );
}
```

Potential problem:

When `employees.length` is zero, React renders `0` rather than rendering nothing.

Better:

```js
function EmployeeList({ employees }) {
  return (
    <div>
      {employees.length > 0 && (
        <p>Employees found</p>
      )}
    </div>
  );
}
```

### **Scenario 3: Input values are strings**

HTML input values are generally strings.

```jsx
function SalaryForm() {
  const [salary, setSalary] = React.useState("");

  const handleChange = (event) => {
    setSalary(event.target.value);
  };

  const calculateBonus = () => {
    const bonus = Number(salary) * 0.10;

    console.log(bonus);
  };

  return (
    <>
      <input
        type="number"
        value={salary}
        onChange={handleChange}
      />

      <button onClick={calculateBonus}>
        Calculate Bonus
      </button>
    </>
  );
}
```

Even an input with `type="number"` generally gives you a string through `event.target.value`. Use `valueAsNumber` when appropriate, while handling empty input (`NaN`).

