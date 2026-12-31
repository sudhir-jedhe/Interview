# types/transaction.ts

```ts
export type TransactionStatus =
  | "IDLE"
  | "PENDING"
  | "SUCCESS"
  | "FAILED";

export interface Transaction {
  transactionId: string;
  amount: number;
  recipient: string;
  createdAt: string;
  status: TransactionStatus;
}
```

***

