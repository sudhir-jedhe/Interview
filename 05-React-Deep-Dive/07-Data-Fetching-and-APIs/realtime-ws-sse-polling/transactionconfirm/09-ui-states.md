# UI States

## Initial

```text
Amount ₹5000
Recipient John

[Confirm]
```

***

## Loading

```text
Processing Payment...

⏳
```

***

## Success

```text
✅ Payment Successful

Txn Id:
TXN001

Amount:
₹5000

Date:
02-Jul-2026
```

***

## Failed

```text
❌ Transaction Failed

Reason:
Insufficient Balance

[Retry]
```

***

# Receipt Component

```tsx
<TransactionReceipt
 transactionId={id}
 amount={5000}
 recipient="John"
/>
```

Display:

```text
Transaction Id
Amount
Timestamp
Status
```

***

