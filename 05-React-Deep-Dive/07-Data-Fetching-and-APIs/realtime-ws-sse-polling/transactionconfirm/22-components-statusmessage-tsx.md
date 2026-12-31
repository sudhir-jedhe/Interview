# components/StatusMessage.tsx

```tsx
interface Props {
  type:
    | "SUCCESS"
    | "FAILED"
    | "PENDING";
}

export default function StatusMessage({
  type,
}: Props) {
  if (type === "PENDING") {
    return (
      <div className="status pending">
        Processing Transaction...
      </div>
    );
  }

  if (type === "SUCCESS") {
    return (
      <div className="status success">
        ✅ Transaction Successful
      </div>
    );
  }

  return (
    <div className="status failed">
      ❌ Transaction Failed
    </div>
  );
}
```

***

