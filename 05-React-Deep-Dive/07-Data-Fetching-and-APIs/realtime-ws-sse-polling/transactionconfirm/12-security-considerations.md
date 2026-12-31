# Security Considerations

### Never Trust Frontend Amount

Wrong:

```json
{
  "amount": 5000
}
```

Frontend value can be modified.

Backend should validate:

```text
Order
Amount
User
Balance
```

***

### Sensitive Data

Never expose:

```text
Card Number
CVV
PIN
```

Store only:

```text
Txn Id
Masked Number
```

***

