***script.md***

```js
// Get references to the buttons
const authenticateButton = document.querySelector('button');
const checkBalanceButton = document.querySelectorAll['.options button'](0);
const depositButton = document.querySelectorAll['.options button'](1);
const withdrawButton = document.querySelectorAll['.options button'](2);
const logoutButton = document.querySelectorAll['.options button'](3);

// Attach event listeners to the buttons
authenticateButton.addEventListener('click', authenticate);
checkBalanceButton.addEventListener('click', checkBalance);
depositButton.addEventListener('click', deposit);
withdrawButton.addEventListener('click', withdraw);
logoutButton.addEventListener('click', logout);

const correctPin = '1234';
let isAuthenticated = false;
let balance = 1000;

function authenticate() {
  const pin = document.getElementById('pin').value;
  if (pin === correctPin) {
    isAuthenticated = true;
    displayMessage('Login successful.');
  } else {
    isAuthenticated = false;
    displayMessage('Invalid PIN. Please try again.');
  }
}

function checkBalance() {
  if (!isAuthenticated) {
    displayMessage('Please login first.');
    return;
  }
  displayMessage(`Your balance is $${balance}`);
}

function deposit() {
  if (!isAuthenticated) {
    displayMessage('Please login first.');
    return;
  }
  const amount = parseFloat(prompt('Enter the amount to deposit:'));
  if (!isNaN(amount) && amount > 0) {
    balance += amount;
    displayMessage(`Deposited $${amount}. Your new balance is $${balance}`);
  } else {
    displayMessage('Invalid amount. Please try again.');
  }
}

function withdraw() {
  if (!isAuthenticated) {
    displayMessage('Please login first.');
    return;
  }
  const amount = parseFloat(prompt('Enter the amount to withdraw:'));
  if (!isNaN(amount) && amount > 0 && amount <= balance) {
    balance -= amount;
    displayMessage(`Withdrawn $${amount}. Your new balance is $${balance}`);
  } else {
    displayMessage('Invalid amount or insufficient balance. Please try again.');
  }
}

function logout() {
  isAuthenticated = false;
  displayMessage('Logged out successfully.');
}

function displayMessage(message) {
  const outputDiv = document.getElementById('output');
  outputDiv.textContent = message;
}



```

This JavaScript implements a basic **ATM / Banking Application** with PIN authentication, balance enquiry, deposit, withdrawal, and logout.

Let's convert it into React using functional components and hooks, then explore the senior-level architecture and security considerations.

# **1. Understand the existing functionality**

The application has six main operations:

1. Authenticate using a PIN.
2. Check account balance.
3. Deposit money.
4. Withdraw money.
5. Validate available balance.
6. Logout and reset authentication status.

The current implementation uses global variables:

```javascript
let isAuthenticated = false;
let balance = 1000;
```

In React, we should manage UI state using `useState`.

One important banking security distinction: the PIN and balance in this example are simulated. A real banking application must authenticate users and perform financial transactions through a secure backend. A PIN embedded in frontend JavaScript is not secure.

# **2. React component architecture**

```plaintext

ATMApplication
│
├── Authentication
│   ├── PINInput
│   └── LoginButton
│
├── AccountDashboard
│   ├── BalanceDisplay
│   └── TransactionActions
│       ├── CheckBalance
│       ├── Deposit
│       ├── Withdraw
│       └── Logout
│
└── MessageDisplay

```

# **3. Complete React implementation**

This is a frontend learning simulation using local state, not a real banking transaction system.

```javascript

import React, { useState } from "react";

function ATMApplication() {
  const [pin, setPin] = useState("");

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  const [balance, setBalance] = useState(1000);

  const [amount, setAmount] = useState("");

  const [message, setMessage] = useState("");

  const [transactions, setTransactions] = useState([]);

  // Demo authentication only.
  const authenticate = () => {
    if (pin === "1234") {
      setIsAuthenticated(true);
      setMessage("Login successful.");
      setPin("");
    } else {
      setIsAuthenticated(false);
      setMessage("Invalid PIN. Please try again.");
    }
  };

  const checkBalance = () => {
    if (!isAuthenticated) {
      setMessage("Please login first.");
      return;
    }

    setMessage(`Your balance is $${balance.toFixed(2)}`);
  };

  const deposit = () => {
    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Enter a valid deposit amount.");
      return;
    }

    setBalance(previous => previous + value);

    setTransactions(previous => [
      {
        id: crypto.randomUUID(),
        type: "DEPOSIT",
        amount: value
      },
      ...previous
    ]);

    setAmount("");
    setMessage(`Deposited $${value.toFixed(2)}.`);
  };

  const withdraw = () => {
    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Enter a valid withdrawal amount.");
      return;
    }

    if (value > balance) {
      setMessage("Insufficient balance.");
      return;
    }

    setBalance(previous => previous - value);

    setTransactions(previous => [
      {
        id: crypto.randomUUID(),
        type: "WITHDRAWAL",
        amount: value
      },
      ...previous
    ]);

    setAmount("");
    setMessage(`Withdrawn $${value.toFixed(2)}.`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setPin("");
    setAmount("");
    setMessage("Logged out successfully.");
  };

  return (
    <div className="atm-container">
      <h2>ATM Banking Application</h2>

      {!isAuthenticated ? (
        <div>
          <input
            type="password"
            value={pin}
            onChange={event => setPin(event.target.value)}
            placeholder="Enter PIN"
          />

          <button onClick={authenticate}>
            Login
          </button>
        </div>
      ) : (
        <div>
          <h3>Welcome to your account</h3>

          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={event => setAmount(event.target.value)}
            placeholder="Enter amount"
          />

          <div className="options">
            <button onClick={checkBalance}>
              Check Balance
            </button>

            <button onClick={deposit}>
              Deposit
            </button>

            <button onClick={withdraw}>
              Withdraw
            </button>

            <button onClick={logout}>
              Logout
            </button>
          </div>

          <h3>Transactions</h3>

          {transactions.map(transaction => (
            <div key={transaction.id}>
              {transaction.type}: $
              {transaction.amount.toFixed(2)}
            </div>
          ))}
        </div>
      )}

      <p role="status">{message}</p>
    </div>
  );
}

export default ATMApplication;

```

# **4. Important React concepts demonstrated**

| Concept                 | Application                               |
| ----------------------- | ----------------------------------------- |
| `useState`              | Authentication, balance, amount, messages |
| Conditional rendering   | Login screen vs dashboard                 |
| Functional state update | Deposit and withdrawal                    |
| Controlled components   | PIN and amount inputs                     |
| Event handling          | Login, deposit, withdraw, logout          |
| `.map()`                | Transaction history                       |
| Unique keys             | Transaction IDs                           |
| Validation              | Amount and balance checks                 |

# **5. Important senior-level improvements**

The example above is useful for learning React, but a real banking application needs a different architecture.

**A. Never trust frontend authentication**

The frontend should not decide whether a user is authenticated by comparing a PIN with a hardcoded value.

The backend should authenticate the user and issue a secure session.

**B. Never update the real balance in React**

Instead of:

```javascript
setBalance(previous => previous - amount);
```

Call the banking API:

```javascript
await api.post("/transfers/withdraw", {
  amount,
  idempotencyKey
});
```

The backend must validate authorization, available balance, account status, and transaction limits.

**C. Prevent concurrent withdrawal errors**

Suppose two requests attempt to withdraw from the same account simultaneously.

The backend must use atomic balance updates or a transaction/ledger-based design. Frontend state updates cannot guarantee financial consistency.

**D. Handle unknown transaction outcomes**

If a withdrawal times out, don't assume it failed and blindly submit another withdrawal. Reconcile the original transaction using its idempotency key.

**E. Secure logout**

Revoke the server-side session, clear sensitive client-side data, and synchronize logout across tabs where appropriate.

# **6. Senior React interview questions**

1. Why should authentication state be managed separately from account balance?
2. Why should we use functional state updates for deposit and withdrawal?
3. What happens if two withdrawal requests execute simultaneously?
4. How would you prevent duplicate deposit requests caused by double-clicking?
5. How would you handle API timeout after a withdrawal?
6. How would you synchronize balance updates across multiple tabs?
7. How would you implement automatic logout after inactivity?
8. How would you protect routes using React Router?
9. How would you handle token expiration during a transaction?
10. How would you design optimistic balance updates without displaying incorrect financial information?

## **7. Advanced banking interview challenge**

**Scenario: Concurrent withdrawals and unknown transaction outcome**

A customer has a balance of $1,000.

Two withdrawal requests are initiated:

- Request A: $700
- Request B: $500

Both requests reach the backend almost simultaneously.

Meanwhile:

1. Request A successfully debits the account.
2. The backend commits the database transaction.
3. The API response is lost due to a network timeout.
4. The frontend retries Request A.
5. Request B is still being processed.
6. The customer refreshes the React application.

**Interview question:** How would you design the React + Node.js + database architecture to ensure the customer is never charged twice, the balance never becomes incorrect, and the UI displays the authoritative transaction status?

This combines React state management, API idempotency, database concurrency control, and distributed transaction handling.

# **Senior React interview – Answers and advanced banking architecture**

Let's go through all 10 questions with practical examples, then solve the concurrent withdrawal scenario at a senior full-stack developer level.

## **Part 1: Senior React interview answers**

### **1. Why should authentication state be managed separately from account balance?**

Authentication and account balance represent different types of state.

- Authentication state: Is the user logged in? Is the session valid?
- Account state: What is the latest available balance?

They have different lifecycles and security requirements.

Example:

```javascript
const [isAuthenticated, setIsAuthenticated] = useState(false);
const [accountBalance, setAccountBalance] = useState(null);
```

In a production application:

- Authentication belongs in an authentication/session layer.
- Account balance belongs in server-state management, such as TanStack Query or RTK Query.
- The backend remains the authority for both identity and financial data.

**Interview answer:** Separating these concerns improves maintainability, cache management, security, and independent state updates.

### **2. Why use functional state updates for deposit and withdrawal?**

Consider:

```javascript
setBalance(balance - 100);
```

This uses the `balance` value captured by the current render.

If multiple updates are queued, that captured value might be stale.

Instead:

```javascript
setBalance(previousBalance => previousBalance - 100);
```

React applies the update using the latest queued state.

Example:

```javascript
setBalance(prev => prev - 100);
setBalance(prev => prev - 200);
```

Both updates are applied sequentially.

**Interview answer:** Functional updates avoid stale state when the next state depends on the previous state.

Important: This solves frontend state-update correctness, not concurrent banking transactions. The backend must enforce financial consistency.

### **3. What happens if two withdrawal requests execute simultaneously?**

Suppose the balance is $1,000.

| Request | Withdrawal |
| ------- | ---------- |
| A       | $700       |
| B       | $500       |

Both requests might read the original $1,000 balance.

If both independently validate the balance and then debit it, the account could become overdrawn.

This is a database concurrency problem.

A backend can use an atomic conditional update:

```javascript
const account = await Account.findOneAndUpdate(
  {
    _id: accountId,
    balanceInCents: { $gte: amountInCents }
  },
  {
    $inc: {
      balanceInCents: -amountInCents
    }
  },
  {
    new: true
  }
);
```

If no account matches, the withdrawal cannot proceed.

For a complete banking ledger, the balance update and debit ledger entry must be committed atomically, usually within a database transaction.

**Interview answer:** Use database-level atomicity and concurrency control. Never rely on frontend validation to prevent overdrafts.

### **4. How would you prevent duplicate deposit requests caused by double-clicking?**

Use two layers.

**Frontend protection:**

```javascript
const [isSubmitting, setIsSubmitting] = useState(false);

async function handleDeposit() {
  if (isSubmitting) return;

  setIsSubmitting(true);

  try {
    await depositApi();
  } finally {
    setIsSubmitting(false);
  }
}
```

```javascript
<button
  disabled={isSubmitting}
  onClick={handleDeposit}
>
  {isSubmitting ? "Processing..." : "Deposit"}
</button>
```

**Backend protection:**

Generate an idempotency key for the logical transaction:

```javascript
const idempotencyKey = crypto.randomUUID();
```

Send it with the request:

```http
POST /api/deposits
Idempotency-Key: 8f2a-example-key
```

The backend stores the key with the transaction and enforces uniqueness.

A repeated request with the same key and same payload returns the original transaction result rather than creating another deposit.

The key must be reused for retries of the same logical operation, not regenerated for every retry.

### **5. How would you handle API timeout after a withdrawal?**

A timeout does not mean the transaction failed.

There are two possibilities:

1. The backend never processed the request.
2. The backend committed the withdrawal, but the response never reached React.

The frontend should display:

Transaction status unknown

Then query the original transaction:

```javascript
async function reconcileTransaction(transactionId) {
  return api.get(`/transactions/${transactionId}`);
}
```

Do not create a new withdrawal with a new idempotency key.

**Interview answer:** Treat network timeout as an unknown outcome. Reconcile using the original transaction ID or idempotency key.

### **6. How would you synchronize balance updates across multiple tabs?**

Use:

- Backend as the authoritative balance source.
- WebSocket or Server-Sent Events for transaction notifications.
- TanStack Query or RTK Query for caching.
- BroadcastChannel for same-browser tab coordination.

Example:

```javascript
const channel = new BroadcastChannel("account-updates");

channel.postMessage({
  type: "BALANCE_INVALIDATED"
});
```

Other tabs receive the notification:

```javascript
channel.onmessage = event => {
  if (event.data.type === "BALANCE_INVALIDATED") {
    queryClient.invalidateQueries({
      queryKey: ["account-balance"]
    });
  }
};
```

The receiving tab fetches the latest balance from the backend.

Do not broadcast a client-calculated balance as authoritative financial data.

### **7. How would you implement automatic logout after inactivity?**

Track user activity and reset an inactivity timeout.

Relevant browser events include:

- `mousemove`
- `keydown`
- `click`
- `scroll`
- `visibilitychange`

A simplified React hook:

```javascript
import { useEffect } from "react";

function useInactivityLogout(onLogout, timeoutMs) {
  useEffect(() => {
    let timeoutId;

    const resetTimer = () => {
      clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        onLogout();
      }, timeoutMs);
    };

    const events = [
      "mousemove",
      "keydown",
      "click",
      "scroll"
    ];

    events.forEach(event => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(timeoutId);

      events.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [onLogout, timeoutMs]);
}
```

Senior-level considerations:

- Avoid excessive event handling with throttling.
- Synchronize inactivity across tabs.
- Enforce session expiration on the backend.
- Do not treat frontend inactivity detection as the security boundary.

### **8. How would you protect routes using React Router?**

Use an authentication guard.

```javascript
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ isAuthenticated }) {
  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/login" replace />;
}
```

Configure routes:

```javascript
<Route
  element={
    <ProtectedRoute
      isAuthenticated={isAuthenticated}
    />
  }
>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/transactions" element={<Transactions />} />
</Route>
```

For role-based access, add a permission check before rendering the route.

However, the backend must independently authorize every API request. Hiding a React route is not security enforcement.

### **9. How would you handle token expiration during a transaction?**

Use a centralized Axios interceptor.

Architecture:

1. API request returns 401 because the access token expired.
2. Axios interceptor attempts refresh.
3. Refresh request uses the secure refresh session.
4. If successful, retry the original request appropriately.
5. If refresh fails, clear the session and redirect to login.

Important senior-level considerations:

- Use a single-flight refresh mechanism so concurrent requests share one refresh operation.
- Prevent infinite interceptor loops.
- Do not automatically repeat non-idempotent transactions without the original idempotency key.
- Distinguish authentication failure from authorization failure (`401` vs `403`).

### **10. How would you design optimistic balance updates without displaying incorrect financial information?**

For ordinary UI interactions, optimistic updates can improve responsiveness.

But banking balances require special treatment.

A safer approach:

1. Display the last confirmed balance.
2. Show the withdrawal as `PENDING`.
3. Send the transaction request.
4. Update the confirmed balance only after authoritative backend confirmation.
5. If the request times out, show `UNKNOWN` and reconcile.
6. If rejected, retain the confirmed balance and show the failure.

For example:

**Account overview**

# **$1,000.00**

Last confirmed balance

**Recent withdrawal**

Withdrawal: $700.00

Pending

Balance has not yet been updated from this pending transaction.

**Interview answer:** Separate confirmed financial state from pending UI state. Never present an unconfirmed optimistic calculation as the actual account balance.

# **Part 2: Advanced banking challenge – Complete architecture**

## **Scenario analysis**

Initial balance:

\\[ B_0 = \\$1000 \\]

Two requests:

\\[ A = \\$700,\quad B = \\$500 \\]

Both requests arrive almost simultaneously.

Request A commits successfully, but its response is lost.

Request A is retried, while Request B is still processing.

The correct result is:

- Request A must debit only once.
- Request B must not overdraw the account.
- Refreshing React must not lose transaction status.
- The UI must display the backend's confirmed state.

## **1. High-level architecture**

**React Banking Application**

Withdrawal UI · Transaction status · Query cache

**Node.js API**

Authentication · Validation · Idempotency · Authorization

**Transaction Service**

Atomic debit · Ledger entries · Transaction status

**Database**

Accounts · Transactions · Ledger · Unique indexes

## **2. Design the transaction data model**

A transaction record might contain:

```javascript
{
  _id: "txn_123",
  accountId: "account_456",
  userId: "user_789",

  type: "WITHDRAWAL",

  amountInCents: 70000,

  idempotencyKey: "request-a-key",

  payloadHash: "sha256-hash",

  status: "COMPLETED",

  createdAt: new Date(),
  completedAt: new Date()
}
```

Use integer minor units (cents or paise), rather than floating-point currency calculations.

Create a unique index:

```javascript
transactionSchema.index(
  {
    accountId: 1,
    idempotencyKey: 1
  },
  {
    unique: true
  }
);
```

The unique constraint prevents two concurrent requests from creating separate transaction records with the same key.

## **3. Implement atomic transaction processing**

For a MongoDB-based system, use a database transaction.

Simplified pseudocode:

```javascript
async function withdraw({
  accountId,
  amountInCents,
  idempotencyKey,
  payloadHash
}) {
  return mongoose.connection.transaction(async session => {

    // 1. Check whether this request was already processed.
    const existing = await Transaction.findOne({
      accountId,
      idempotencyKey
    }).session(session);

    if (existing) {
      if (existing.payloadHash !== payloadHash) {
        throw new Error("IDEMPOTENCY_KEY_CONFLICT");
      }

      return existing;
    }

    // 2. Atomically debit the account.
    const account = await Account.findOneAndUpdate(
      {
        _id: accountId,
        balanceInCents: {
          $gte: amountInCents
        }
      },
      {
        $inc: {
          balanceInCents: -amountInCents
        }
      },
      {
        new: true,
        session
      }
    );

    if (!account) {
      throw new Error("INSUFFICIENT_BALANCE");
    }

    // 3. Create transaction record.
    const [transaction] = await Transaction.create(
      [{
        accountId,
        amountInCents,
        idempotencyKey,
        payloadHash,
        type: "WITHDRAWAL",
        status: "COMPLETED"
      }],
      { session }
    );

    // 4. Create immutable ledger entry.
    await Ledger.create(
      [{
        accountId,
        transactionId: transaction._id,
        type: "DEBIT",
        amountInCents
      }],
      { session }
    );

    return transaction;
  });
}
```

This is illustrative pseudocode. A production implementation must also handle duplicate-key races, transaction retries, authorization, account currency, ledger balancing, and consistent error mapping.

**Important:** Account debit, transaction record, and ledger entry must commit together. Do not send external notifications or invoke external services inside a retryable database transaction callback; use an outbox instead.

## **4. What happens when Request A is retried?**

Let's trace it.

1. **First Request A**

   Idempotency key: `request-a-key`.

   Backend atomically debits $700 and commits the transaction.
2. **API response is lost**

   React receives a timeout. It cannot know whether the transaction committed.
3. **Request A retries**

   React reuses `request-a-key` and the identical payload.
4. **Backend checks idempotency**

   It finds the existing transaction and returns its recorded result. No second debit occurs.
5. **Request B processes**

   The database checks the current balance atomically.

   Since only $300 remains, the $500 withdrawal is rejected.

**Final account state**

# **$300.00**

Confirmed balance

Request A — $700

Completed

Request A retry — $700

Original result

Request B — $500

Rejected

## **5. React API handling**

Generate an idempotency key once for each logical withdrawal and retain it for retries.

```javascript
async function submitWithdrawal(amountInCents) {
  const request = {
    idempotencyKey: crypto.randomUUID(),
    amountInCents
  };

  // Retain this request while its outcome is unknown.
  return api.post(
    "/api/withdrawals",
    {
      amountInCents: request.amountInCents
    },
    {
      headers: {
        "Idempotency-Key": request.idempotencyKey
      }
    }
  );
}
```

In production, store the pending request identity in an appropriate client-side transaction workflow so a refresh does not accidentally generate a new key for the same logical transaction. The backend should also provide a way to retrieve transaction status.

A TanStack Query mutation could look like this:

```javascript
const withdrawalMutation = useMutation({
  mutationFn: async request => {
    return api.post(
      "/api/withdrawals",
      { amountInCents: request.amountInCents },
      {
        headers: {
          "Idempotency-Key": request.idempotencyKey
        }
      }
    );
  },

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["account-balance"]
    });

    queryClient.invalidateQueries({
      queryKey: ["transactions"]
    });
  },

  onError: error => {
    if (isNetworkTimeout(error)) {
      // Reconcile using the original idempotency key.
      // Do not create a new withdrawal request.
    }
  }
});
```

## **6. What happens when the customer refreshes React?**

React should not depend on in-memory state to recover a transaction.

On application startup:

1. Authenticate the customer.
2. Fetch the authoritative account balance.
3. Fetch recent transaction records.
4. Retrieve the status of any pending or unknown transaction.
5. Display the confirmed transaction status.
6. Continue reconciliation if the transaction is still processing.

Example transaction statuses:

| Status     | UI behavior               |
| ---------- | ------------------------- |
| PENDING    | Show processing           |
| PROCESSING | Show processing           |
| COMPLETED  | Show confirmed withdrawal |
| FAILED     | Show failure              |
| UNKNOWN    | Reconcile with backend    |

Do not treat `UNKNOWN` as `FAILED`.

## **Part 3: Senior-level architecture principles**

| Problem                       | Correct solution                    |
| ----------------------------- | ----------------------------------- |
| Duplicate request             | Idempotency key                     |
| Concurrent withdrawal         | Atomic conditional update           |
| Debit without ledger          | Database transaction                |
| Lost API response             | Transaction reconciliation          |
| Refresh browser               | Fetch server state                  |
| Stale React cache             | Invalidate/refetch                  |
| Duplicate queue delivery      | Idempotent consumer                 |
| External notification failure | Transactional outbox                |
| Incorrect balance             | Immutable ledger and reconciliation |

**The key distinction:** React manages presentation and user interaction. Node.js coordinates the business operation. The database enforces financial consistency.

# **Part 4: Your next senior-level challenge**

Advanced distributed systems

**Scenario: Database commit succeeds, but the transaction service crashes before publishing the Kafka event.**

A customer withdraws $700.

1. The database successfully debits the account.
2. The transaction record is committed as `COMPLETED`.
3. The Node.js service crashes before publishing `WithdrawalCompleted` to Kafka.
4. The notification service never receives the event.
5. The customer sees a completed withdrawal but no notification.
6. The transaction service restarts.

**Interview question:**

How would you guarantee that a committed withdrawal eventually produces its required Kafka event without accidentally publishing duplicate business effects?

Think about:

- Transactional Outbox Pattern
- Kafka delivery guarantees
- Idempotent consumers
- Event ordering
- Retry and dead-letter handling
- Database and Kafka consistency

This is a strong senior full-stack banking interview scenario.
