# **1. DRY – Don't Repeat Yourself**

## **What is DRY?**

DRY stands for **Don't Repeat Yourself**.

It means that every important piece of knowledge or business rule should have a single authoritative representation in the system.

The goal is to avoid duplicating the same business logic in multiple places.

### **Real-world scenario**

Imagine an e-commerce application where you calculate GST for products.

The same GST calculation is implemented in:

- Product details page.
- Shopping cart.
- Checkout page.
- Invoice page.

If the GST calculation changes, developers must update multiple files.

This creates maintenance problems.

### **Example 1: Without DRY**

```js
// ProductDetails.jsx

function ProductDetails({ price }) {
  const gst = price * 0.18;
  const total = price + gst;

  return <p>Total: ₹{total}</p>;
}
```

```js
// Cart.jsx

function Cart({ price }) {
  const gst = price * 0.18;
  const total = price + gst;

  return <p>Total: ₹{total}</p>;
}
```

```js
// Checkout.jsx

function Checkout({ price }) {
  const gst = price * 0.18;
  const total = price + gst;

  return <p>Total: ₹{total}</p>;
}
```

**Problem:** If GST changes from 18% to 12%, we need to modify multiple components.

### **Example 2: With DRY**

Create a reusable utility.

```js
// utils/taxCalculator.js

const GST_RATE = 0.18;

export function calculateGST(price) {
  return price * GST_RATE;
}

export function calculateTotal(price) {
  return price + calculateGST(price);
}
```

Now reuse it.

```js
// ProductDetails.jsx

import { calculateTotal } from "./utils/taxCalculator";

function ProductDetails({ price }) {
  return <p>Total: ₹{calculateTotal(price)}</p>;
}
```

```js
// Cart.jsx

import { calculateTotal } from "./utils/taxCalculator";

function Cart({ price }) {
  return <p>Total: ₹{calculateTotal(price)}</p>;
}
```

```js
// Checkout.jsx

import { calculateTotal } from "./utils/taxCalculator";

function Checkout({ price }) {
  return <p>Total: ₹{calculateTotal(price)}</p>;
}
```

Now the tax calculation has one authoritative implementation.

### **DRY using a custom React hook**

Suppose multiple components need to fetch user details.

Instead of repeating API loading, error handling, and state logic, create a custom hook.

```js
// hooks/useUsers.js

import { useEffect, useState } from "react";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}
```

Reuse it in multiple components:

```js
function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

### **Important: Does DRY mean eliminating all duplication?**

No.

Sometimes similar-looking code represents different business rules.

For example:

- Customer discount calculation.
- Employee discount calculation.
- Festival discount calculation.

Even if they currently use the same formula, their business requirements may change independently.

Forcing them into one shared function can introduce unnecessary coupling.

**Senior-level point:** DRY is about avoiding duplicated knowledge, not simply avoiding repeated lines of code.

