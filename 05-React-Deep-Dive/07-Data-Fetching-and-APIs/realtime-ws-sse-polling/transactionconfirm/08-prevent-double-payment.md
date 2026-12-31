# Prevent Double Payment

Very important interview point.

### Disable Button

```tsx
<button
 disabled={
   status === "PENDING"
 }
>
  Confirm
</button>
```

***

### Idempotency Key

Frontend:

```ts
const idempotencyKey =
 crypto.randomUUID();
```

Request:

```http
POST /transactions
Idempotency-Key: abc123
```

If user clicks twice:

```text
Backend returns same transaction
```

No duplicate payments.

***

