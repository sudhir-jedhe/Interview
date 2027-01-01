# Solution 2: Ignore stale API responses

## **Solution 2: Ignore stale API responses**

Another approach is to use a cleanup flag.

```javascript
useEffect(() => {
  let isActive = true;

  const fetchCustomer = async () => {
    try {
      const response = await fetch(
        `/api/customers/${customerId}`
      );

      const data = await response.json();

      if (isActive) {
        setCustomer(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  fetchCustomer();

  return () => {
    isActive = false;
  };
}, [customerId]);
```

Here, the API request continues running, but the old response is ignored after cleanup.

