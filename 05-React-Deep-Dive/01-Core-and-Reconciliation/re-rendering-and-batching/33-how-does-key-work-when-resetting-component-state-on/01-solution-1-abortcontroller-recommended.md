# Solution 1: AbortController (Recommended)

## **Solution 1: AbortController (Recommended)**

Use `AbortController` to cancel the previous API request when the component unmounts.

```js
import { useEffect, useState } from "react";

function CustomerForm({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCustomer = async () => {
      try {
        setLoading(true);

        const response = await fetch(`/api/customers/${customerId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch customer");
        }

        const data = await response.json();

        setCustomer(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCustomer();

    return () => {
      controller.abort();
    };
  }, [customerId]);

  if (loading) return <p>Loading...</p>;

  return <div>{customer?.name}</div>;
}
```

**How does it work?**

- `AbortController` creates a cancellation controller.
- `signal` connects the API request to that controller.
- When the component unmounts, `controller.abort()` cancels the request.
- The old API response cannot update the component through that aborted fetch.
