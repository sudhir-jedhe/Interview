# **2. Feature-Based Folder Structure**

A feature-based folder structure organizes code around business functionality instead of grouping every file by technical type.

This is one of the most useful architectural improvements for a growing React application.

## **2.1 Traditional Folder Structure**

```text
src/
|
|-- components/
|   |-- Button.jsx
|   |-- Modal.jsx
|   |-- Input.jsx
|
|-- pages/
|   |-- Dashboard.jsx
|   |-- Payments.jsx
|   |-- Accounts.jsx
|
|-- hooks/
|-- services/
|-- utils/
|-- contexts/
```

### **Problem**

Suppose you need to modify the payment feature.

You may need to find files across:

- Components
- Pages
- Hooks
- Services
- Utils
- Contexts

Related functionality is scattered across the application.

## **2.2 Feature-Based Structure**

Organize files around business domains.

```text
src/
|
|-- app/
|   |-- App.jsx
|   |-- routes.jsx
|   |-- providers/
|   |-- store/
|
|-- features/
|   |
|   |-- accounts/
|   |   |-- components/
|   |   |-- hooks/
|   |   |-- services/
|   |   |-- pages/
|   |   |-- types/
|   |   |-- utils/
|   |   |-- index.js
|   |
|   |-- payments/
|   |   |-- components/
|   |   |-- hooks/
|   |   |-- services/
|   |   |-- pages/
|   |   |-- types/
|   |   |-- utils/
|   |   |-- index.js
|   |
|   |-- investments/
|   |-- reports/
|
|-- shared/
|   |-- components/
|   |-- hooks/
|   |-- utils/
|   |-- services/
|
|-- assets/
|
|-- main.jsx
```

### **Advantages**

- Better separation of business functionality.
- Easier feature ownership.
- Better maintainability.
- Easier testing.
- Easier migration to microfrontends if needed.
- Less accidental coupling between features.

## **2.3 Example: Payments Feature**

```text
features/
|
|-- payments/
    |
    |-- components/
    |   |-- PaymentForm.jsx
    |   |-- PaymentList.jsx
    |   |-- PaymentStatus.jsx
    |
    |-- hooks/
    |   |-- usePayments.js
    |
    |-- services/
    |   |-- paymentApi.js
    |
    |-- pages/
    |   |-- PaymentsPage.jsx
    |
    |-- utils/
    |   |-- paymentFormatter.js
    |
    |-- types/
    |   |-- paymentTypes.ts
    |
    |-- index.js
```

`paymentApi.js`

```js
export async function getPayments() {
  const response = await fetch("/api/payments");

  if (!response.ok) {
    throw new Error("Unable to fetch payments");
  }

  return response.json();
}
```

`usePayments.js`

```js
import { useEffect, useState } from "react";
import { getPayments } from "../services/paymentApi";

export function usePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPayments() {
      try {
        const response = await fetch("/api/payments", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch payments");
        }

        const data = await response.json();

        setPayments(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPayments();

    return () => controller.abort();
  }, []);

  return {
    payments,
    loading,
    error
  };
}
```

`PaymentsPage.jsx`

```js
import { usePayments } from "../hooks/usePayments";

function PaymentsPage() {
  const {
    payments,
    loading,
    error
  } = usePayments();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <h1>Payments</h1>

      {payments.map(payment => (
        <p key={payment.id}>
          {payment.amount}
        </p>
      ))}
    </div>
  );
}

export default PaymentsPage;
```

Notice how the page does not need to know how the API request is implemented.

**Important correction:** In the example, the `getPayments` service is shown as an independent service illustration; the hook uses its own abortable fetch. In a production implementation, consolidate the request into one service that accepts an `AbortSignal`, rather than maintaining two implementations.

## **2.4 Feature-Based vs Layer-Based Structure**

| Layer-Based                              | Feature-Based                                  |
| ---------------------------------------- | ---------------------------------------------- |
| Groups files by technical responsibility | Groups files by business functionality         |
| Components in one folder                 | Feature-specific components together           |
| Services in one folder                   | Feature-specific services together             |
| Can become scattered in large apps       | Better domain cohesion                         |
| Useful for small applications            | Often useful for medium and large applications |

A practical enterprise application can combine both: feature-based organization at the top level and technical layers inside each feature.

