# **14. How do you handle distributed transactions in Node.js microservices?**

### **Real-world scenario**

Suppose a banking application transfers ₹5,000 from Account A to Account B.

The transfer involves multiple services:

- Payment Service.
- Account Service.
- Transaction Service.
- Notification Service.

The challenge is that each microservice may own a separate database.

A traditional database transaction cannot normally span all these independent databases.

### **1. Why is this a problem?**

Consider this workflow:

```plaintext
Payment Service
      |
      v
Debit Account A
      |
      v
Credit Account B
      |
      v
Record Transaction
      |
      v
Send Notification
```

Suppose Account A is debited successfully, but Account B cannot be credited because its service is unavailable.

Now the system has an incomplete business operation.

We need a strategy to recover safely.

### **2. Solution: Saga pattern**

Saga breaks a distributed transaction into multiple local transactions.

Each step has:

- A forward operation.
- A compensating operation, where applicable.

Example:

| Step | Forward action             | Compensation                                 |
| ---- | -------------------------- | -------------------------------------------- |
| 1    | Reserve/debit source funds | Release or reverse the debit                 |
| 2    | Credit destination account | Reverse the credit if permitted              |
| 3    | Record transfer completion | Mark transfer as reversed/failed if required |
| 4    | Send notification          | Send a correction if necessary               |

Compensation is a new business operation, not a literal rollback of an already committed database transaction.

### **3. Saga architecture**

**Transfer requested**

**Step 1: Debit / reserve source funds**

**Step 2: Credit destination**

**Step 3: Complete transfer**

**Transfer completed**

**If a step fails**

Execute compensation or recovery workflow

### **4. Two Saga implementation approaches**

**A. Choreography**

Services communicate through events.

```plaintext
Payment Service
      |
      | debit.completed
      v
Message Broker
      |
      v
Account Service
      |
      | credit.completed
      v
Message Broker
      |
      v
Transaction Service
```

Each service reacts to events and publishes the next event.

Advantages:

- Less central orchestration.
- Services remain relatively independent.

Disadvantages:

- Complex workflows become difficult to understand.
- Debugging event chains can be challenging.

**B. Orchestration**

A central Saga orchestrator manages the workflow.

```plaintext
          Saga Orchestrator
             /    |    \
            /     |     \
        Debit   Credit  Record
        Service Service Service
```

Advantages:

- Centralized workflow management.
- Easier visibility into transaction status.
- Better for complex business workflows.

Disadvantages:

- Orchestrator becomes an important component to maintain.
- It needs durable state and recovery logic.

### **5. Simplified Node.js orchestration example**

```javascript
async function executeTransfer(command) {
  const transfer = await transferRepository.create({
    id: command.transferId,
    status: "PENDING"
  });

  try {
    await accountService.debit({
      accountId: command.fromAccountId,
      amount: command.amount,
      transferId: command.transferId
    });

    await accountService.credit({
      accountId: command.toAccountId,
      amount: command.amount,
      transferId: command.transferId
    });

    await transferRepository.updateStatus(
      command.transferId,
      "COMPLETED"
    );

    return { status: "COMPLETED" };

  } catch (error) {
    await sagaRecoveryService.recover(
      command.transferId,
      error
    );

    throw error;
  }
}
```

This is illustrative orchestration, not production-ready financial transaction code. The recovery service must know exactly which steps committed and which compensation is required. It must not blindly retry a debit or credit.

### **6. Important production considerations**

- Use idempotency keys for every financial operation.
- Persist Saga state so the workflow can resume after a crash.
- Use transactional Outbox for reliable event publishing.
- Use durable message queues.
- Implement retries with exponential backoff.
- Track each transfer through explicit states.
- Handle duplicate and out-of-order events.
- Perform reconciliation for uncertain outcomes.
- Use database transactions within each service.
- Never report a transfer as successful merely because the request was accepted.

**Important banking distinction:** For a simple transfer between accounts owned by one ledger, a single ACID database transaction may be safer and simpler. Saga is useful when the workflow genuinely spans independent services or systems.

### **Interview-ready answer**

I would use the Saga pattern for distributed workflows that involve multiple microservices and independent databases.

Each service performs its own local transaction and publishes an event for the next step. If a later step fails, the Saga orchestrator or choreography workflow executes the appropriate compensating action.

I would persist workflow state, use idempotency keys, a transactional Outbox, durable messaging and retries with exponential backoff. For financial transactions, I would also implement reconciliation and explicit transaction states so that uncertain outcomes are never incorrectly reported as successful.

