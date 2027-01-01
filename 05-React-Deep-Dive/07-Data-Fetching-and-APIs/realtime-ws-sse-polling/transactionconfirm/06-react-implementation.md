# React Implementation

## State

```js
const [status, setStatus] =
  (useState < "IDLE") | "PENDING" | "SUCCESS" | ("FAILED" > "IDLE");

const [transactionId, setTransactionId] = useState("");
```

---

## Confirm Transaction

```js
const handleConfirm = async () => {
  try {
    setStatus("PENDING");

    const response = await createTransaction();

    setTransactionId(response.transactionId);

    pollStatus(response.transactionId);
  } catch {
    setStatus("FAILED");
  }
};
```

---
