# components/TransactionSummary.tsx

```tsx
interface Props {
  amount: number;
  recipient: string;
}

export default function TransactionSummary({
  amount,
  recipient,
}: Props) {
  return (
    <div className="card">
      <h3>Transaction Summary</h3>

      <p>
        <strong>Amount:</strong>
        ₹{amount}
      </p>

      <p>
        <strong>Recipient:</strong>
        {recipient}
      </p>
    </div>
  );
}
```

***

