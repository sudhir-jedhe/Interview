# **4. Separation of Concerns (SoC)**

## **What is Separation of Concerns?**

Separation of Concerns means dividing an application into distinct sections, where each section handles a specific aspect of the application.

For example:

- UI rendering.
- Business logic.
- API communication.
- Data validation.
- State management.
- Routing.
- Authentication.

The objective is to minimize unnecessary dependencies between different parts of the application.

### **Real-world scenario**

Imagine you are developing an insurance policy management application.

The application needs to:

1. Fetch policy details.
2. Validate policy information.
3. Calculate premium.
4. Display policy information.
5. Handle user interactions.

Instead of putting everything inside one component, separate these concerns.

### **Example 1: Without Separation of Concerns**

```jsx
function PolicyDashboard() {
  const [policy, setPolicy] = React.useState(null);

  React.useEffect(() => {
    fetch("/api/policy")
      .then(res => res.json())
      .then(data => {
        if (data.age < 18) {
          console.log("Invalid policy holder");
        }

        setPolicy(data);
      });
  }, []);

  const calculatePremium = () => {
    return policy.coverage * 0.05;
  };

  return (
    <div>
      <h2>{policy?.holderName}</h2>
      <p>Premium: {calculatePremium()}</p>
    </div>
  );
}
```

Problems:

- API handling is mixed with UI.
- Validation is mixed with data fetching.
- Premium calculation is mixed with presentation.
- Error and loading states are not handled properly.

### **Example 2: With Separation of Concerns**

**Insurance application architecture**

**Presentation layer**

React components and pages

**Business logic layer**

Policy validation and premium calculations

**Data access layer**

API services and repositories

**1. API service**

```js
// services/policyService.js

export async function getPolicy() {
  const response = await fetch("/api/policy");

  if (!response.ok) {
    throw new Error("Unable to fetch policy");
  }

  return response.json();
}
```

**2. Business logic**

```js
// utils/policyUtils.js

export function validatePolicy(policy) {
  return policy && policy.age >= 18;
}

export function calculatePremium(coverage) {
  return coverage * 0.05;
}
```

**3. Custom hook**

```js
// hooks/usePolicy.js

import { useEffect, useState } from "react";
import { getPolicy } from "../services/policyService";

export function usePolicy() {
  const [policy, setPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPolicy() {
      try {
        const response = await fetch("/api/policy", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch policy");
        }

        const data = await response.json();
        setPolicy(data);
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

    loadPolicy();

    return () => controller.abort();
  }, []);

  return { policy, loading, error };
}
```

**4. React component**

```js
import { usePolicy } from "../hooks/usePolicy";
import {
  calculatePremium,
  validatePolicy
} from "../utils/policyUtils";

function PolicyDashboard() {
  const { policy, loading, error } = usePolicy();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (!validatePolicy(policy)) {
    return <p>Invalid policy</p>;
  }

  return (
    <div>
      <h2>{policy.holderName}</h2>

      <p>
        Premium: ₹{calculatePremium(policy.coverage)}
      </p>
    </div>
  );
}

export default PolicyDashboard;
```

Notice that this example separates responsibilities, although a production implementation could further separate API transport from the custom hook by injecting the service.

### **Separation of Concerns vs SRP**

These concepts are related but not identical.

| Separation of Concerns                     | Single Responsibility Principle                  |
| ------------------------------------------ | ------------------------------------------------ |
| Architectural design approach              | Software design principle                        |
| Separates different areas of functionality | Gives a module one cohesive responsibility       |
| Can apply across layers or modules         | Usually applied to a class, component, or module |
| Example: UI vs API layer                   | Example: A currency formatter handles formatting |

**Senior-level point:** A clean architecture separates concerns without creating excessive layers or unnecessary files.

