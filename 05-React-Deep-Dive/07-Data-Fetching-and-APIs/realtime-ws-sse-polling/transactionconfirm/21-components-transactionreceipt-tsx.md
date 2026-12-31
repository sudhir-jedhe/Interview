# components/TransactionReceipt.tsx

```tsx
interface Props {
  transactionId: string;
  amount: number;
  recipient: string;
}

export default function TransactionReceipt({
  transactionId,
  amount,
  recipient,
}: Props) {
  return (
    <div className="receipt">
      <h3>
        Transaction Receipt
      </h3>

      <p>
        <strong>Transaction Id:</strong>
        {transactionId}
      </p>

      <p>
        <strong>Amount:</strong>
        ₹{amount}
      </p>

      <p>
        <strong>Recipient:</strong>
        {recipient}
      </p>

      <p>
        <strong>Date:</strong>
        {new Date().toLocaleString()}
      </p>
    </div>
  );
}
```

***

