# Explain closures with real coding example

## **38. Explain closures with real coding example**

A closure is created when a function retains access to its lexical environment, even after its outer function has finished executing.

```javascript
function createAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        throw new Error("Insufficient balance");
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    },
  };
}

const account1 = createAccount(1000);
const account2 = createAccount(500);

account1.deposit(200);

console.log(account1.getBalance()); // 1200
console.log(account2.getBalance()); // 500
```

**Why is this useful?**

- Data privacy.
- Encapsulation.
- Function factories.
- Memoization.
- Event handlers.
- Debouncing and throttling.
- React hooks.

Each call to `createAccount()` creates an independent lexical environment.

