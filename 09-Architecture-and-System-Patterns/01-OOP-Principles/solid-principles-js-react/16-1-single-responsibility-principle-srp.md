# **1. Single Responsibility Principle (SRP)**

## **What is SRP?**

The Single Responsibility Principle states:

> A class, component, or module should have one responsibility and one reason to change.

It does not mean that a function can perform only one operation.

It means that related responsibilities should be grouped together, and unrelated responsibilities should be separated.

### **Real-world scenario**

Imagine you are developing a banking application with an account dashboard.

The dashboard needs to:

1. Fetch account details from an API.
2. Validate account information.
3. Calculate account balance.
4. Display account details.
5. Format currency.
6. Handle loading and error states.

If all these responsibilities are implemented inside one React component, it becomes difficult to maintain and test.

### **Example 1: Without SRP**

```jsx
import { useEffect, useState } from "react";

function AccountDashboard() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetch("/api/account")
      .then(response => response.json())
      .then(data => {
        if (data.balance < 0) {
          throw new Error("Invalid account balance");
        }

        setAccount(data);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const calculateInterest = balance => {
    return balance * 0.05;
  };

  const formatCurrency = amount => {
    return `₹${amount.toFixed(2)}`;
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!account) {
    return <p>No account found</p>;
  }

  return (
    <div>
      <h2>{account.accountHolder}</h2>

      <p>Balance: {formatCurrency(account.balance)}</p>

      <p>
        Interest: {formatCurrency(
          calculateInterest(account.balance)
        )}
      </p>
    </div>
  );
}

export default AccountDashboard;
```

### **Problems**

- API communication is mixed with UI rendering.
- Business calculations are mixed with presentation.
- Validation is embedded inside the component.
- Testing individual responsibilities becomes difficult.
- Changes to business rules can affect UI code.

### **Example 2: With SRP**

Separate responsibilities into different modules.

**Suggested project structure**

**src/**

**services/**

accountService.js – API communication

**utils/**

accountValidation.js – Validation

currency.js – Currency formatting

**hooks/**

useAccount.js – Account data state

**components/**

AccountDashboard.jsx – UI rendering

**1. API service**

```js
// services/accountService.js

export async function getAccount() {
  const response = await fetch("/api/account");

  if (!response.ok) {
    throw new Error("Failed to fetch account");
  }

  return response.json();
}
```

**2. Validation utility**

```js
// utils/accountValidation.js

export function isValidAccount(account) {
  return (
    account &&
    typeof account.balance === "number" &&
    account.balance >= 0
  );
}
```

**3. Currency utility**

```js
// utils/currency.js

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amount);
}
```

**4. Custom hook**

```js
// hooks/useAccount.js

import { useEffect, useState } from "react";
import { getAccount } from "../services/accountService";
import { isValidAccount } from "../utils/accountValidation";

export function useAccount() {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      try {
        const data = await getAccount();

        if (!isValidAccount(data)) {
          throw new Error("Invalid account data");
        }

        if (active) {
          setAccount(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAccount();

    return () => {
      active = false;
    };
  }, []);

  return { account, loading, error };
}
```

**5. React component**

```js
// components/AccountDashboard.jsx

import { useAccount } from "../hooks/useAccount";
import { formatCurrency } from "../utils/currency";

function AccountDashboard() {
  const { account, loading, error } = useAccount();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (!account) return <p>No account found</p>;

  return (
    <div>
      <h2>{account.accountHolder}</h2>

      <p>
        Balance: {formatCurrency(account.balance)}
      </p>
    </div>
  );
}

export default AccountDashboard;
```

### **Benefits of SRP**

- Easier unit testing.
- Better code organization.
- Less duplication.
- Easier debugging.
- Changes remain localized.

**Senior-level point:** A React component can coordinate multiple operations without necessarily violating SRP. The important question is whether it has multiple unrelated reasons to change.

