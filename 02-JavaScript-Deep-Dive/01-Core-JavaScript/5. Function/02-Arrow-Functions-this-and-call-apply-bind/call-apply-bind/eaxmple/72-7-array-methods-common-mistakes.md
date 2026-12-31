# **7. Array methods — common mistakes**

\| Incorrect approach | Why it is wrong |\
\|---|---|\
\| Using `for...of` for `map()` | It visits array holes as `undefined`, unlike native `map()` |\
\| Using `for...in` | It can visit inherited and non-index enumerable properties |\
\| Checking `source[i] !== undefined` | Confuses holes with explicitly stored `undefined` |\
\| Using `filter()` to implement `map()` | Changes length and removes rejected values |\
\| Starting `reduce()` with `0` always | Breaks the no-initial-value behavior and non-numeric accumulations |\
\| Using `depth = depth || 1` in `flat()` | Incorrectly turns explicit depth `0` into `1` |\
\| Mutating the original array in `flat()` | Native `flat()` returns a new array |\
\| Recursively flattening every object | Native `flat()` only recursively expands actual arrays |

## **8. Practical React and enterprise scenarios**

### **Scenario 1: **`map()`** for rendering transaction records**

```js
function TransactionList({ transactions }) {
  return (
    <ul>
      {transactions.map(transaction => (
        <li key={transaction.id}>
          {transaction.description}: {transaction.amount}
        </li>
      ))}
    </ul>
  );
}
```

Use a stable unique key, not the array index, when the list can be reordered, inserted into, or deleted from.

### **Scenario 2: **`filter()`** for search**

```js
function searchTransactions(transactions, searchText) {
  const query = searchText.trim().toLowerCase();

  return transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(query)
  );
}
```

For a large dataset, consider server-side filtering, debouncing, and pagination rather than filtering thousands of records on every keystroke.

### **Scenario 3: **`reduce()`** for dashboard totals**

```js
const totalAmount = transactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);
```

For financial applications, consider integer minor units (such as paise) or an appropriate decimal arithmetic library rather than relying on floating-point currency calculations.

### **Scenario 4: **`flat()`** for nested menu structures**

```js
const menu = [
  "Dashboard",
  ["Accounts", ["Savings", "Current"]],
  ["Reports", ["Monthly", "Annual"]]
];

const flattenedMenu = menu.flat(Infinity);

console.log(flattenedMenu);
// [
//   "Dashboard",
//   "Accounts",
//   "Savings",
//   "Current",
//   "Reports",
//   "Monthly",
//   "Annual"
// ]
```

Use `flat(Infinity)` only when the data structure is expected to be safely nestable and the required output is genuinely flat.

