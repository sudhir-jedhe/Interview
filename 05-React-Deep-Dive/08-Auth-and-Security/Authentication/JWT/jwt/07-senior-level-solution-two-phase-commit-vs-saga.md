# **Senior-level solution: Two-phase commit vs Saga pattern**

For this banking scenario, I would prefer a **Saga orchestration pattern with transactional outbox, idempotent operations and compensating ledger transactions**.

The most important principle is:

**Never assume that a failed response means the financial operation failed.**

Account A may have successfully debited ₹50,000 even though its service crashed before receiving the failure notification.

We must distinguish between a failed operation and an unknown operation outcome.

## **1. Understand the failure scenario**

Suppose the customer transfers ₹50,000 from Account A to Account B.

**Transfer Orchestrator**

Transfer ID: `TRX-1001`

**Account A**

Debit succeeded

₹50,000 debited

**Account B**

Credit failed

₹50,000 not credited

**Critical failure**

Account A crashes before receiving the credit failure notification. The orchestrator cannot safely assume whether the debit or credit operation completed.

The customer must not permanently lose the money, and retries must not create duplicate financial entries.

## **2. Why not use a traditional database transaction?**

A normal ACID transaction works when operations belong to the same database transaction boundary.

Here:

- Account A has its own database.
- Account B has its own database.
- The orchestrator has another database.

A local database transaction cannot atomically commit changes across all three.

This is where distributed transaction patterns become important.

## **3. Two-phase commit (2PC) versus Saga**

| Feature          | 2PC                                                      | Saga                                              |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------- |
| Coordination     | Prepare and commit phases                                | Sequence of local transactions                    |
| Atomicity        | Distributed atomic commit                                | Eventual consistency                              |
| Database support | Requires transaction coordinator and participant support | Works across independent services                 |
| Availability     | Can block during coordinator failures                    | Better suited to independently available services |
| Recovery         | Resolve prepared transactions                            | Retry or compensate                               |
| Compensation     | Not normally required for rollback                       | Explicit business compensation                    |

### **How 2PC would work**

**Phase 1: Prepare**

- Account A prepares the debit.
- Account B prepares the credit.
- Both confirm they can commit.
- Their databases hold prepared transactions.

**Phase 2: Commit**

- Coordinator records the commit decision.
- Both services commit their local transactions.

If a participant crashes after preparing, its database must retain the prepared transaction until it learns the coordinator's decision.

2PC provides stronger distributed atomicity, but it introduces blocking, operational complexity and dependencies on database/coordinator support.

For independently managed banking microservices, Saga is often more practical.

## **4. Recommended architecture: Saga orchestration**

I would introduce a dedicated Transfer Orchestrator.

It owns the transfer state machine and coordinates Account A and Account B.

**Transfer Orchestrator**

TRX-1001

**1. Debit Account A**

Idempotency key: `TRX-1001:DEBIT`

Debit confirmed

**2. Credit Account B**

Idempotency key: `TRX-1001:CREDIT`

**Credit succeeds**

Transfer completed

**Credit fails**

Initiate refund

**3. Compensate Account A**

Idempotency key: `TRX-1001:REFUND`

The orchestrator must persist every state transition so it can recover after a crash.

## **5. Design the transfer state machine**

I would use explicit states rather than a simple SUCCESS/FAILED status.

| State            | Meaning                                              |
| ---------------- | ---------------------------------------------------- |
| `INITIATED`      | Transfer request received                            |
| `DEBIT_PENDING`  | Debit command issued                                 |
| `DEBITED`        | Sender debit confirmed                               |
| `CREDIT_PENDING` | Receiver credit command issued                       |
| `COMPLETED`      | Receiver credit confirmed                            |
| `REFUND_PENDING` | Credit definitively failed; refund required          |
| `REFUNDED`       | Sender refund confirmed                              |
| `UNKNOWN`        | Outcome cannot yet be established                    |
| `MANUAL_REVIEW`  | Automated recovery exhausted or discrepancy detected |

Important: A timeout or lost response should produce `UNKNOWN`, not immediately `FAILED`.

## **6. Prevent duplicate debit and credit with idempotency**

Every financial operation must have a stable operation ID.

Example:

```javascript
const transferId = "TRX-1001";

const debitRequest = {
  transferId,
  operationId: `${transferId}:DEBIT`,
  accountId: "ACCOUNT-A",
  amount: 50000
};

const creditRequest = {
  transferId,
  operationId: `${transferId}:CREDIT`,
  accountId: "ACCOUNT-B",
  amount: 50000
};

const refundRequest = {
  transferId,
  operationId: `${transferId}:REFUND`,
  accountId: "ACCOUNT-A",
  amount: 50000
};
```

Each account service maintains an idempotency table:

```sql
CREATE TABLE processed_operations (
    operation_id VARCHAR(100) PRIMARY KEY,
    transfer_id VARCHAR(100) NOT NULL,
    operation_type VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);
```

When an operation is received:

1. Check whether its operation ID already exists.
2. If it has completed, return its previously recorded result.
3. If it is processing, return or expose its current status.
4. If it is new, execute the financial operation.
5. Record the operation result in the same database transaction as the ledger update.

The unique constraint protects against concurrent duplicate requests.

**Never generate a new idempotency key just because a request timed out.**

## **7. Use transactional outbox**

This is especially important for the crash scenario.

Consider Account A:

1. Debit succeeds.
2. Account A updates its database.
3. Account A crashes before publishing `DebitCompleted`.

Without an outbox, the debit might be permanently recorded without the orchestrator learning about it.

I would use the transactional outbox pattern.

```sql
BEGIN;

-- Record debit operation.
INSERT INTO processed_operations (
    operation_id,
    transfer_id,
    operation_type,
    status,
    created_at
)
VALUES (
    'TRX-1001:DEBIT',
    'TRX-1001',
    'DEBIT',
    'COMPLETED',
    CURRENT_TIMESTAMP
);

-- Record ledger debit.
INSERT INTO ledger_entries (
    transfer_id,
    account_id,
    entry_type,
    amount
)
VALUES (
    'TRX-1001',
    'ACCOUNT-A',
    'DEBIT',
    50000
);

-- Record event in the same transaction.
INSERT INTO outbox_events (
    event_id,
    aggregate_id,
    event_type,
    payload
)
VALUES (
    'EVT-1001',
    'TRX-1001',
    'DEBIT_COMPLETED',
    '{"amount":50000}'
);

COMMIT;
```

An outbox worker publishes the event to Kafka.

If Account A crashes after the commit, the outbox event remains available for publication after recovery.

The outbox publisher can publish an event more than once, so consumers must also be idempotent.

## **8. How would recovery work after the crash?**

This is the central question.

The orchestrator sees that the transfer is stuck in `DEBITED` or `CREDIT_PENDING`.

It should not blindly debit again or refund immediately.

Instead:

**Step 1:** Query Account A using `TRX-1001:DEBIT`.

**Step 2:** Query Account B using `TRX-1001:CREDIT`.

**Step 3:** Determine the authoritative state of each operation.

| Account A debit | Account B credit    | Recovery action                              |
| --------------- | ------------------- | -------------------------------------------- |
| Not executed    | Not executed        | Retry debit                                  |
| Executed        | Not executed        | Retry credit                                 |
| Executed        | Executed            | Mark completed                               |
| Executed        | Definitively failed | Refund sender                                |
| Unknown         | Unknown             | Reconcile; do not blindly retry with new IDs |

If Account B's credit outcome is unknown, do not issue a refund until you establish whether the credit actually happened. Otherwise, the customer could receive both the receiver credit and sender refund.

## **9. How does compensation work?**

Suppose Account A has successfully debited ₹50,000, and Account B definitively rejects the credit.

The orchestrator initiates a compensating transaction:

```sql
BEGIN;

-- Idempotency check for refund operation.

-- Record compensating ledger entry.
INSERT INTO ledger_entries (
    transfer_id,
    account_id,
    entry_type,
    amount
)
VALUES (
    'TRX-1001',
    'ACCOUNT-A',
    'CREDIT_REFUND',
    50000
);

-- Update account balance.
UPDATE accounts
SET balance = balance + 50000
WHERE account_id = 'ACCOUNT-A';

-- Mark refund operation complete.

COMMIT;
```

A refund should be a new compensating ledger entry, not deletion or modification of the original debit.

This preserves financial auditability.

## **10. How to guarantee financial correctness?**

I would implement these controls:

| Requirement              | Implementation                                  |
| ------------------------ | ----------------------------------------------- |
| No duplicate debit       | Stable debit idempotency key                    |
| No duplicate credit      | Stable credit idempotency key                   |
| No lost events           | Transactional outbox                            |
| Duplicate Kafka delivery | Idempotent consumer/inbox                       |
| Crash recovery           | Durable Saga state machine                      |
| Failed credit            | Compensating refund                             |
| Unknown outcome          | Query and reconciliation                        |
| Financial audit          | Immutable double-entry ledger                   |
| Concurrent workers       | Database locks or conditional state transitions |

For a double-entry ledger, a completed internal transfer should have balanced entries:

**Transfer TRX-1001**

Account A — Debit

**₹50,000**

Account B — Credit

**₹50,000**

**Net ledger movement**

₹0

The ledger is the financial source of truth; account balances should be maintained as consistent projections of ledger activity.

## **11. Interview-ready conclusion**

> I would use Saga orchestration because the account services own independent databases and cannot participate in one ordinary local ACID transaction.
>
> The Transfer Orchestrator would maintain a durable state machine for every transfer. Account A's debit, Account B's credit and any compensating refund would each have stable idempotency keys.
>
> I would implement the transactional outbox in each account service so that database changes and their corresponding events are committed atomically.
>
> If Account A crashes after debiting, the orchestrator would recover the transfer state and query the account services using the original operation IDs. It would not blindly repeat the debit or issue a refund while the credit outcome is unknown.
>
> If the receiver credit definitively fails, I would initiate an idempotent compensating refund to Account A. Every financial action would create an auditable ledger entry.
>
> This provides eventual completion or compensation without duplicate financial operations, even when services crash or messages are delivered more than once.

## **12. The senior-level distinction interviewers look for**

**Exactly-once message delivery is not the same as exactly-once financial processing.**

Kafka can deliver messages more than once. Networks can lose responses. Services can crash after committing database changes.

The practical solution is:

- At-least-once delivery.
- Idempotent business operations.
- Atomic local database transactions.
- Durable state transitions.
- Reconciliation of unknown outcomes.

These controls provide effectively-once financial effects.

## **Next challenge: Concurrent duplicate transfers and ledger consistency**

**Scenario:**

A customer clicks the Transfer button twice because the UI appears frozen.

Two requests reach the Transfer Service simultaneously:

- Request A: ₹50,000, idempotency key `TRX-1001`.
- Request B: ₹50,000, idempotency key `TRX-1001`.

Both requests arrive at different application instances.

The account has only ₹60,000 available.

**Question:** How would you guarantee that the customer is debited only once, even when both requests execute simultaneously on different servers?

Consider database unique constraints, transaction isolation, conditional balance updates, idempotency records and race conditions.
