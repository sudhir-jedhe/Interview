# **3. Liskov Substitution Principle (LSP)**

## **What is LSP?**

The Liskov Substitution Principle states:

> Objects of a derived class should be replaceable with objects of their base class without changing the correctness of the program.

In simple words, a child class should behave consistently with the contract expected from its parent class.

A subclass should not break the assumptions made by code using the parent type.

### **Real-world scenario**

Imagine a banking application with different account types:

- Savings Account.
- Current Account.
- Fixed Deposit Account.

All accounts may support displaying account details.

However, not every account supports withdrawing money in the same way.

If a base class promises that every account supports withdrawal, a fixed deposit account that throws an exception for every withdrawal may violate the expected contract.

### **Example 1: LSP violation**

```text
class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }

  withdraw(amount) {
    if (amount > this.balance) {
      throw new Error("Insufficient balance");
    }

    this.balance -= amount;

    return this.balance;
  }
}

class FixedDepositAccount extends BankAccount {
  withdraw(amount) {
    throw new Error("Withdrawal not allowed");
  }
}
```

Usage:

```js
function processWithdrawal(account) {
  return account.withdraw(1000);
}

const savingsAccount = new BankAccount(5000);

processWithdrawal(savingsAccount);
// Works

const fixedDeposit = new FixedDepositAccount(5000);

processWithdrawal(fixedDeposit);
// Throws an unexpected error
```

The `FixedDepositAccount` cannot safely substitute for the parent contract that promises withdrawal.

### **Example 2: Follow LSP**

Instead of forcing every account to support withdrawal, separate common account behavior from withdrawal capability.

```text
class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }

  getBalance() {
    return this.balance;
  }
}

class WithdrawableAccount extends BankAccount {
  withdraw(amount) {
    if (amount > this.balance) {
      throw new Error("Insufficient balance");
    }

    this.balance -= amount;

    return this.balance;
  }
}

class SavingsAccount extends WithdrawableAccount {}

class FixedDepositAccount extends BankAccount {}
```

Usage:

```js
function displayBalance(account) {
  console.log(account.getBalance());
}

function processWithdrawal(account) {
  return account.withdraw(1000);
}

const savings = new SavingsAccount(5000);
const fixedDeposit = new FixedDepositAccount(10000);

displayBalance(savings);
displayBalance(fixedDeposit);

processWithdrawal(savings);
```

Now withdrawal is available only for accounts that support that behavior.

### **How does LSP apply to React?**

React applications often use component composition rather than class inheritance.

The same principle still applies: interchangeable components should honor the same behavioral contract.

Imagine a reusable `PaymentButton` component that expects a payment handler.

A replacement implementation should not silently change its expected behavior, such as returning a different result shape or ignoring required inputs.

Example:

```jsx
function PaymentButton({ onPay, disabled = false }) {
  return (
    <button
      disabled={disabled}
      onClick={onPay}
    >
      Pay Now
    </button>
  );
}
```

Both UPI and card implementations should follow the expected callback contract.

```jsx
function UpiPayment({ amount }) {
  function handlePayment() {
    console.log(`UPI payment: ${amount}`);
  }

  return <PaymentButton onPay={handlePayment} />;
}

function CardPayment({ amount }) {
  function handlePayment() {
    console.log(`Card payment: ${amount}`);
  }

  return <PaymentButton onPay={handlePayment} />;
}
```

Both components can be substituted wherever the common payment-button behavior is expected.

### **Rules to remember**

| Rule           | Meaning                                                                       |
| -------------- | ----------------------------------------------------------------------------- |
| Preconditions  | A subtype should not demand stronger preconditions.                           |
| Postconditions | A subtype should not weaken promised results.                                 |
| Invariants     | A subtype must preserve important parent guarantees.                          |
| Exceptions     | A subtype should not introduce unexpected failures that violate the contract. |

**Senior-level point:** JavaScript does not enforce class contracts or interface compatibility at runtime. TypeScript interfaces, discriminated unions, and careful behavioral tests can help enforce these contracts.

