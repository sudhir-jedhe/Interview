# **13. Real-World React Scenario: Conditional Rendering**

Consider a banking dashboard that displays account information.

```jsx
function AccountDashboard({ account }) {
  return (
    <div>
      <h2>{account?.holderName ?? "Unknown User"}</h2>

      <p>
        Balance: {account?.balance ?? 0}
      </p>

      {account?.transactions?.length > 0 && (
        <TransactionList
          transactions={account.transactions}
        />
      )}

      {!account?.isActive && (
        <p>Account is inactive</p>
      )}
    </div>
  );
}
```

Operators used:

* `?.` prevents errors when account data is missing.
* `??` provides defaults only for null and undefined.
* `&&` conditionally renders the transaction list.
* `!` checks whether the account is inactive.

**Senior-level consideration:** Optional chaining prevents property-access errors, but it does not replace API validation, data normalization, loading states, or authorization checks.

