# Data Model

```ts
interface Transaction {
  transactionId: string;

  amount: number;

  currency: string;

  recipient: string;

  status:
    | "PENDING"
    | "SUCCESS"
    | "FAILED";

  createdAt: string;
}
```

***

