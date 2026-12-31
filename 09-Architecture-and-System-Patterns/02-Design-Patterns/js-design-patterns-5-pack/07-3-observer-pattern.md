# **3. Observer Pattern**

## **What is the Observer Pattern?**

The Observer Pattern establishes a one-to-many relationship between objects.

When one object (the subject) changes its state, all registered observers are notified automatically.

### **Real-world scenario**

Imagine a banking dashboard.

When a user's account balance changes:

- Account summary should update.
- Transaction history should refresh.
- Notification panel should display an alert.
- Analytics widget should update.

Instead of directly connecting every component to every other component, we can use an event-based notification mechanism.

### **How does it work?**

**Subject / Publisher**

Account balance updated

Notifies registered observers

Account Summary

Transactions

Notifications

### **Example 1: Implement Observer Pattern in JavaScript**

```js
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter(
      item => item !== observer
    );
  }

  notify(data) {
    this.observers.forEach(observer => {
      observer(data);
    });
  }
}

const account = new Subject();

function updateDashboard(data) {
  console.log("Dashboard updated:", data);
}

function sendNotification(data) {
  console.log("Notification sent:", data);
}

account.subscribe(updateDashboard);
account.subscribe(sendNotification);

account.notify({
  balance: 50000
});
```

Output:

```text
Dashboard updated: { balance: 50000 }
Notification sent: { balance: 50000 }
```

### **Example 2: Observer Pattern using React**

React's Context and state mechanisms can help implement reactive data sharing, but they are not identical to a classic Observer implementation.

Let's implement a small observable store and connect React components using `useSyncExternalStore`.

```js
// accountStore.js

let balance = 10000;

const listeners = new Set();

export function getBalance() {
  return balance;
}

export function subscribe(listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function updateBalance(newBalance) {
  balance = newBalance;

  listeners.forEach(listener => listener());
}
```

React component:

```js
import { useSyncExternalStore } from "react";

import {
  getBalance,
  subscribe
} from "./accountStore.js";

function AccountBalance() {
  const balance = useSyncExternalStore(
    subscribe,
    getBalance
  );

  return <h2>Balance: ₹{balance}</h2>;
}

export default AccountBalance;
```

Update balance:

```jsx
import { updateBalance } from "./accountStore.js";

function DepositButton() {
  function handleDeposit() {
    updateBalance(15000);
  }

  return (
    <button onClick={handleDeposit}>
      Update Balance
    </button>
  );
}

export default DepositButton;
```

Now, when `updateBalance()` executes, registered React subscribers are notified and React reads the updated snapshot.

### **Why use **`useSyncExternalStore`**?**

It is specifically designed for subscribing to external stores from React.

It helps React coordinate external-store updates with its rendering behavior.

### **Important Observer considerations**

- Unsubscribe when a subscriber is no longer interested.
- Avoid memory leaks from retained listeners.
- Consider how errors in one observer affect notification of others.
- Avoid unnecessary notifications.
- Keep store snapshots consistent.

**Senior-level interview point:** React's state subscription model, RxJS observables, DOM event listeners, and event emitters can all use observer-like ideas, but their exact APIs and semantics differ.

