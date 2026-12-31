# api/transactionApi.ts

Mock API

```ts
export async function createTransaction() {
  await new Promise((resolve) =>
    setTimeout(resolve, 2000)
  );

  return {
    transactionId:
      "TXN-" + Date.now(),
    status: "PENDING",
  };
}

export async function getTransactionStatus(
  transactionId: string
) {
  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  const success =
    Math.random() > 0.3;

  return {
    transactionId,
    status: success
      ? "SUCCESS"
      : "FAILED",
  };
}
```

***

