# **Senior-Level Answer: Authorization Succeeds, but Transaction Outcome Is Unknown**

This scenario tests an important banking principle:

**A retry of an existing transaction is not the same as initiating a new transaction.**

If the original ₹50,000 debit has already committed, revoking the user's transfer permission must not cause the system to execute the debit again or incorrectly report that the original transaction never happened.

My design would combine:

1. Idempotency keys.
2. Durable transaction state.
3. Atomic database operations.
4. Authorization checks for new operations.
5. Transaction status reconciliation.
6. Immutable financial ledger entries.

## **1. Understand the problem**

Consider this sequence:

1. **Authorization succeeds**

   User has `transfer:create`.
2. **Banking transaction starts**

   Transfer amount: ₹50,000.
3. **Database commits debit**

   Debit committed
4. **Banking Service crashes**

   Client receives no response.
5. **Admin revokes transfer permission**

   User becomes unauthorized for new transfers.
6. **Client retries original request**

   Same transfer, same idempotency key.

The key question is whether the retry represents a new transaction or an attempt to discover the outcome of an existing transaction.

It is the latter.

## **2. Solution – Idempotency key**

When React initiates a transfer, generate a unique idempotency key.

```javascript
const idempotencyKey = crypto.randomUUID();

await api.post(
  "/transfers",
  {
    fromAccount: "ACC100",
    toAccount: "ACC200",
    amount: 50000,
  },
  {
    headers: {
      "Idempotency-Key": idempotencyKey,
    },
  }
);
```

The key must be generated once for the logical transfer and reused for retries.

Do not generate a new key every time the HTTP request is retried.

### **Backend idempotency record**

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  operation: "TRANSFER",
  idempotencyKey: "abc-123",
  requestHash: "sha256-hash",
  transferId: ObjectId,
  status: "COMPLETED",
  response: {
    transferId: "TRX1001",
    amount: 50000,
    status: "SUCCESS"
  }
}
```

Create a unique compound index:

```javascript
IdempotencySchema.index(
  {
    userId: 1,
    operation: 1,
    idempotencyKey: 1,
  },
  {
    unique: true,
  }
);
```

This prevents concurrent requests with the same key from creating separate transfer operations.

Also calculate a canonical request hash.

If the same key is reused with a different amount or destination, return `409 Conflict`.

## **3. Solution – Separate new execution from retry**

This is the most important part of the design.

I would structure the backend workflow like this:

```plaintext
POST /api/transfers
        |
        v
Validate request and idempotency key
        |
        v
Find existing idempotency record
        |
        +---- Existing record found
        |           |
        |           v
        |     Validate request hash
        |           |
        |           v
        |     Return existing status/result
        |
        +---- No existing record
                    |
                    v
          Check current authorization
                    |
                    v
          Create new transfer operation
                    |
                    v
          Execute financial transaction
```

The critical ordering is:

**Check whether the operation already exists before requiring permission to initiate a new transfer.**

For an existing operation, the user is retrieving the outcome of an earlier authorized operation, not requesting a new transfer.

However, the backend must still authenticate the user and verify ownership or access to the existing transfer.

## **4. What happens when permission is revoked?**

Let's compare two situations.

| Situation                                        | Authorization behavior                     |
| ------------------------------------------------ | ------------------------------------------ |
| User initiates a new ₹50,000 transfer            | Check current `transfer:create` permission |
| User retries an already committed transfer       | Return existing transaction result         |
| User submits same key with different amount      | Reject with 409                            |
| User requests another user's transfer            | Check resource-level access                |
| User retries a transfer that is still processing | Return current processing status           |

Permission revocation prevents new transfers.

It does not erase or undo a previously committed financial operation.

If the original transaction is still processing, its workflow should continue according to the authorization decision and business rules established when it was accepted. Revocation may prevent new operations or further user-initiated actions, but it should not silently abandon an accepted financial workflow.

## **5. Solution – Atomic financial transaction**

For a single-database transfer, the debit, ledger entry, transfer record and idempotency record should be committed atomically.

Conceptual example:

```javascript
await mongoose.connection.transaction(
  async (session) => {

    // 1. Create transfer record.
    const [transfer] = await Transfer.create(
      [{
        fromAccount,
        toAccount,
        amount: 50000,
        status: "COMPLETED",
      }],
      { session }
    );

    // 2. Debit account conditionally.
    const debit = await Account.updateOne(
      {
        _id: fromAccount,
        balance: { $gte: 50000 },
      },
      {
        $inc: {
          balance: -50000,
        },
      },
      { session }
    );

    if (debit.modifiedCount !== 1) {
      throw new Error("INSUFFICIENT_FUNDS");
    }

    // 3. Create immutable debit ledger entry.
    await Ledger.create(
      [{
        transferId: transfer._id,
        accountId: fromAccount,
        amount: -50000,
        type: "TRANSFER_DEBIT",
      }],
      { session }
    );

    // 4. Save idempotency result.
    await Idempotency.create(
      [{
        userId,
        operation: "TRANSFER",
        idempotencyKey,
        requestHash,
        transferId: transfer._id,
        status: "COMPLETED",
      }],
      { session }
    );
  }
);
```

This is illustrative pseudocode; a production implementation also needs to credit the destination, create the corresponding ledger entry, enforce currency and account constraints, and handle unique-index races.

The important guarantee is that the debit and its idempotency record cannot commit independently.

If the process crashes after the transaction commits, the retry finds the existing idempotency record.

## **6. What if the transfer involves external banking services?**

A MongoDB transaction cannot atomically commit an external payment provider operation.

For distributed transfers, I would use a durable state machine and transactional outbox.

**Transfer state machine**

1. `INITIATED`

   Request accepted and uniquely identified.
2. `AUTHORIZED`

   Initial authorization decision recorded.
3. `PROCESSING`

   Transfer workflow started.
4. `DEBIT_COMMITTED`

   Debit and ledger entry committed.
5. `CREDIT_PENDING`

   Destination credit is being completed.
6. `COMPLETED`

   All required financial effects confirmed.

The transaction record and outbox event are written in the same local database transaction.

A background worker publishes the event and performs the next workflow step.

Consumers use idempotency keys or unique event IDs to avoid duplicate processing.

If the service crashes, another worker can resume the workflow from its durable state.

## **7. Transaction status reconciliation**

Suppose the Banking Service crashes after committing the debit but before returning the response.

The retry must not assume failure.

It should query the durable transfer record:

```javascript
const transfer = await Transfer.findOne({
  userId,
  idempotencyKey,
});

if (transfer) {
  return res.status(200).json({
    transferId: transfer._id,
    status: transfer.status,
    message: "Existing transfer status",
  });
}
```

If the transaction is still processing, return `202 Accepted` with a status reference.

If completed, return the existing result.

If definitively failed, return the recorded failure.

If the outcome is genuinely unknown because an external provider timed out, reconcile with that provider using the original provider reference and idempotency key. Never create a fresh transfer with a new key merely because the response was lost.

## **8. What about authorization at initial execution versus retry?**

This distinction is particularly important in senior interviews.

| Check                       | Initial request | Existing operation retry                 |
| --------------------------- | --------------- | ---------------------------------------- |
| Authentication              | Required        | Required                                 |
| Current transfer permission | Required        | Not required to retrieve existing result |
| User ownership              | Required        | Required                                 |
| Idempotency validation      | Required        | Required                                 |
| Duplicate debit prevention  | Required        | Required                                 |
| Transaction status lookup   | Optional        | Required                                 |

There is one more nuance.

If the original request was authorized but had not yet committed when permission was revoked, whether it may continue depends on the system's defined authorization ordering.

For a sensitive financial operation, I would record the authorization decision and coordinate it with the transaction commit boundary. A transaction must not use a stale authorization decision if revocation was ordered before its commit.

But once the debit has committed, the system must preserve and reconcile that financial fact.

## **9. Audit and ledger correctness**

I would record:

- Original authorization decision and version.
- User and session identifiers.
- Transfer ID and idempotency key.
- Debit and credit ledger references.
- Permission revocation timestamp.
- Retry attempts.
- Final transaction status.
- Reconciliation actions.

The ledger should be immutable.

If a completed debit must be reversed, create a separate compensating ledger entry. Never delete or overwrite the original debit to make the history appear as though it never happened.

## **10. Complete architecture**

**React sends transfer request**

Same idempotency key for retries

**Idempotency lookup**

**Existing transfer**

Verify ownership and request hash. Return recorded status.

**New transfer**

Check current permission and authorize execution.

**Atomic transaction**

Debit + ledger + transfer + idempotency record

**Durable status + reconciliation**

No duplicate debit; accurate transaction history

## **11. Interview-ready conclusion**

"I would distinguish new transfer execution from retrieval of an existing transfer result.

For every logical transfer, I would generate an idempotency key and enforce uniqueness at the database level. The initial request must pass current authorization checks. Once accepted, the financial workflow is durable and independently reconciled.

If the debit committed but the response was lost, the retry retrieves the existing transfer result without performing another debit or requiring permission to initiate a new transfer.

For distributed transfers, I would use a state machine, transactional outbox, idempotent consumers and reconciliation. The ledger remains immutable, and any required reversal is recorded as a compensating entry."

