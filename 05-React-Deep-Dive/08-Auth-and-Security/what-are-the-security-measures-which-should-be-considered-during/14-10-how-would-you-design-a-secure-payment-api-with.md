# **10. How would you design a secure payment API with idempotency, authorization, audit logging, and replay protection?**

This is one of the most important scenarios for a senior developer working on banking or financial applications.

Consider a payment API:

```http
POST /api/payments
```

The user wants to transfer ₹10,000.

What happens if:

- The user double-clicks Pay?
- The browser retries after a timeout?
- The network disconnects after the payment succeeds?
- An attacker replays the same request?
- Two requests execute simultaneously?
- The user attempts to access someone else's account?

We need multiple layers of protection.

## **A. Recommended architecture**

**React Payment UI**

Generate and retain an idempotency key per payment attempt

**API Gateway**

HTTPS + rate limiting + request validation

**Authentication and Authorization**

Verify identity, account ownership, and payment permission

**Payment Service**

Idempotency + replay protection + business validation

**Database**

Transactions + idempotency records

**Audit Log**

Security and business events

**Payment Provider / Banking Network**

## **B. Idempotency**

Idempotency means executing the same logical request multiple times produces the same outcome rather than creating multiple payments.

Example:

```http
POST /api/payments
Idempotency-Key: payment-unique-123
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json
```

Body:

```json
{
  "fromAccount": "ACC1001",
  "toAccount": "ACC2001",
  "amount": 10000,
  "currency": "INR"
}
```

If the client retries with the same idempotency key and identical payload, the server returns the previously recorded result.

### **Backend implementation concept**

```javascript
async function createPayment(req, res) {
  const userId = req.user.id;

  const key = req.headers["idempotency-key"];

  if (!key) {
    return res.status(400).json({
      message: "Idempotency key required",
    });
  }

  const { fromAccount, toAccount, amount, currency } = req.body;

  if (
    typeof amount !== "number" ||
    !Number.isSafeInteger(amount) ||
    amount <= 0
  ) {
    return res.status(400).json({
      message: "Invalid amount",
    });
  }

  const payloadHash = hashPayment({
    fromAccount,
    toAccount,
    amount,
    currency,
  });

  const result = await paymentService.execute({
    userId,
    key,
    payloadHash,
    fromAccount,
    toAccount,
    amount,
    currency,
  });

  return res.status(result.httpStatus).json(result.body);
}
```

Here, `paymentService.execute()` must perform the idempotency check and payment creation inside a properly coordinated database transaction.

### **Database table**

```sql
CREATE TABLE idempotency_records (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    idempotency_key VARCHAR(255) NOT NULL,
    payload_hash VARCHAR(64) NOT NULL,
    status VARCHAR(30) NOT NULL,
    response JSONB,
    created_at TIMESTAMP DEFAULT NOW(),

    UNIQUE(user_id, idempotency_key)
);
```

### **Important scenarios**

| Scenario                            | Expected result                         |
| ----------------------------------- | --------------------------------------- |
| Same key, same payload, completed   | Return stored result                    |
| Same key, different payload         | Reject with conflict                    |
| Same key, payment processing        | Return processing status                |
| Different key, same logical payment | Apply business-level duplicate controls |
| Server crashes during payment       | Recover transaction state safely        |

A unique database constraint is essential. A simple `if` check followed by an insert is vulnerable to concurrent requests.

## **C. Authorization**

Never trust the account ID supplied by the frontend.

```javascript
const account = await Account.findOne({
  _id: fromAccount,
  ownerId: req.user.id,
  status: "ACTIVE",
});

if (!account) {
  throw new Error("Account not authorized");
}
```

Additional validations:

- Source account ownership.
- Destination account validity.
- Available balance.
- Currency compatibility.
- Transfer limits.
- User transaction permissions.
- Additional approval requirements.

For high-risk transactions, use a separate step-up authentication or transaction-confirmation mechanism bound to the exact payment details.

## **D. Replay protection**

Replay protection prevents an attacker from repeatedly submitting a previously captured request.

Use:

- Idempotency keys.
- Short-lived transaction authorization tokens.
- Request expiration.
- Nonces where appropriate.
- Server-side verification of transaction state.
- Cryptographic signatures for integrations that require them.

For a payment confirmation token, bind its authorization to:

```javascript
{
  userId: "user-123",
  fromAccount: "ACC1001",
  toAccount: "ACC2001",
  amount: 10000,
  currency: "INR",
  expiresAt: 1798700000,
  nonce: "unique-random-value"
}
```

The server must verify all fields against the actual payment request and mark the nonce as consumed atomically.

**Important:** A nonce alone does not provide payment idempotency. Both controls are necessary for their separate purposes.

## **E. Audit logging**

Every sensitive payment operation should generate an audit event.

Example:

```javascript
await auditLog.create({
  userId: req.user.id,
  action: "PAYMENT_INITIATED",
  resourceId: payment.id,
  amount: payment.amount,
  currency: payment.currency,
  status: payment.status,
  timestamp: new Date(),
});
```

Audit logs should:

- Be protected from unauthorized modification.
- Record actor and action.
- Record the affected resource.
- Include correlation IDs.
- Avoid storing passwords, tokens, or sensitive payment credentials.
- Capture both successful and failed security-relevant operations.

## **F. Database transaction and concurrency protection**

For an internal account transfer, use a database transaction.

Conceptually:

```javascript
await db.transaction(async (trx) => {
  // 1. Claim idempotency key using unique constraint.
  // 2. Lock source and destination account rows.
  // 3. Verify ownership and account status.
  // 4. Check available balance.
  // 5. Create payment record.
  // 6. Debit source account.
  // 7. Credit destination account.
  // 8. Record ledger entries.
  // 9. Store final idempotent response.
  // 10. Record audit event.
});
```

Use appropriate row locking, consistent lock ordering, database constraints, and integer minor currency units.

For an external payment provider, don't keep a database transaction open during a long network call. Use a payment state machine and transactional outbox pattern to coordinate provider calls, retries, and reconciliation.

### **Example payment states**

**Payment lifecycle**

State machine

INITIATED

PROCESSING

Success

COMPLETED

Failure

FAILED

A timeout may leave a payment in PROCESSING until provider reconciliation establishes its actual outcome.

**Critical interview point:** Never assume that a network timeout means a payment failed. Check the payment provider's status using a stable provider-side idempotency key and reconcile before retrying a potentially successful payment.

