# **Senior-Level Answer: Permission Revocation During an API Request**

This is a **TOCTOU (Time-of-Check to Time-of-Use) vulnerability**.

The API checks whether the user has permission at request time, but that permission can be revoked before the database transaction commits.

For a banking application, checking permissions only in authentication middleware is insufficient.

My approach would be:

**Make authorization validation and the sensitive database update participate in the same consistency boundary.**

There is an important distinction: a delayed event, Redis cache invalidation, or WebSocket notification cannot independently guarantee immediate revocation.

## **1. Understand the race condition**

**API Service**

Request A

**Admin Service**

Request B

1. API verifies `records:update`.
2. Admin revokes `records:update`.
3. Authorization version changes from 5 to 6.
4. API continues using its previous authorization decision.
5. API commits the database update.

Unauthorized update committed

The problem is that the API's initial authorization decision became stale.

## **2. Solution A – Authorization versioning**

Maintain an authorization version for each user.

```javascript
{
  _id: "user123",
  roles: ["Manager"],
  authorizationVersion: 5
}
```

The API reads version 5 when authorization succeeds.

When the administrator revokes the permission:

```javascript
await User.updateOne(
  { _id: userId },
  {
    $inc: {
      authorizationVersion: 1
    }
  }
);
```

The current version becomes 6.

However, simply checking the version once at the beginning of the request does not solve the race condition.

We must validate it at the database transaction boundary.

## **3. Solution B – Transactional authorization validation**

If authorization data and the sensitive resource are stored in the same MongoDB deployment, use a transaction.

Conceptually:

```javascript
const session = await mongoose.startSession();

try {
  await session.withTransaction(async () => {
    const user = await User.findOne({
      _id: userId,
      authorizationVersion: expectedVersion,
      isActive: true,
    }).session(session);

    if (!user) {
      throw new Error("AUTHORIZATION_CHANGED");
    }

    const permissions = await getCurrentPermissions(
      userId,
      session
    );

    if (!permissions.includes("records:update")) {
      throw new Error("FORBIDDEN");
    }

    await BankingRecord.updateOne(
      {
        _id: recordId,
        tenantId,
      },
      {
        $set: {
          status: "UPDATED",
        },
      },
      { session }
    );
  });
} finally {
  await session.endSession();
}
```

This is a useful starting point, but there is a subtle issue:

**MongoDB snapshot transactions alone do not guarantee that a concurrent permission revocation conflicts with an already-running transaction.**

If the transaction only reads the user record and writes a different banking record, both operations might succeed using different snapshots.

We need an actual serialization mechanism.

## **4. Solution C – Shared authorization guard with write conflict**

For strict revocation ordering, both the authorization revocation and sensitive operation must contend on the same database record.

For example, introduce an authorization guard:

```javascript
{
  _id: "user123",
  authorizationVersion: 5,
  active: true
}
```

The sensitive operation performs a conditional write to this guard inside its transaction:

```javascript
const guard = await AuthorizationGuard.updateOne(
  {
    _id: userId,
    authorizationVersion: expectedVersion,
    active: true,
  },
  {
    $inc: {
      operationSequence: 1,
    },
  },
  { session }
);

if (guard.modifiedCount !== 1) {
  throw new Error("AUTHORIZATION_CHANGED");
}
```

The administrator's revocation must update that same guard record:

```javascript
await AuthorizationGuard.updateOne(
  {
    _id: userId,
    authorizationVersion: currentVersion,
  },
  {
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

Now both operations write the same document.

**Shared authorization guard**

**Sensitive API**

Conditional guard write + record update

**Admin revocation**

Increment authorization version

**Database write conflict / serialization**

Only one transaction can win the conflicting update

**Possible outcomes**

- API wins first: its operation serializes before revocation.
- Revocation wins first: API's version check fails.

If the API transaction loses a write conflict, retry it from the beginning. It must revalidate authorization; never reuse the previous decision.

### **Important guarantee**

This establishes a linearization order.

If revocation commits first, the sensitive operation cannot subsequently commit using the old authorization version.

If the sensitive operation commits first, it is considered authorized before revocation.

This is the practical way to define "immediate" revocation in a concurrent distributed system.

## **5. What if Authorization Service and Banking Service use different databases?**

This is the most challenging enterprise architecture variation.

Suppose:

- Authorization Service owns MongoDB A.
- Banking Service owns PostgreSQL B.
- Permission revocation updates MongoDB A.
- Banking updates PostgreSQL B.

A MongoDB transaction cannot atomically coordinate a PostgreSQL transaction.

Redis Pub/Sub or Kafka events alone cannot provide the strict guarantee because delivery is asynchronous.

I would introduce a centralized authorization coordination mechanism.

Possible approaches:

| Approach                                 | Guarantee                                                |
| ---------------------------------------- | -------------------------------------------------------- |
| Delayed event / Pub/Sub                  | Eventual consistency only                                |
| Short-lived permission cache             | Bounded staleness, not immediate                         |
| Central authorization check              | Fresh decision at check time, but still TOCTOU           |
| Distributed lock / lease                 | Ordering if both operations obey the same protocol       |
| Shared transactional authorization guard | Strong ordering within one database transaction boundary |

For a high-value banking operation, I would favor a strongly consistent authorization decision or coordination service that both revocation and transaction execution must use.

## **6. Distributed lock approach**

Another option is a distributed lock keyed by user or authorization scope.

For example:

```plaintext
authorization:user123
```

The sensitive operation:

1. Acquires the authorization lock.
2. Checks the latest permission version.
3. Executes the banking database transaction.
4. Commits.
5. Releases the lock.

The revocation process:

1. Acquires the same lock.
2. Updates authorization state.
3. Commits the revocation.
4. Releases the lock.

This establishes ordering, provided both paths follow the protocol.

However, a Redis lock alone is not sufficient for a strict guarantee. Lock expiry, network partitions and stale lock holders can create problems.

Use fencing tokens or a strongly consistent coordinator, and ensure the resource database rejects stale fencing tokens. For many systems, a database-backed guard is easier to reason about.

## **7. Handling retries and failures**

This is particularly important in financial applications.

Suppose the banking transaction receives a write conflict.

I would:

- Abort the transaction.
- Re-read authorization state.
- Recalculate current permissions.
- Reject if the version has changed.
- Retry only transient database conflicts.
- Use an idempotency key for financial mutations.
- Never commit using a cached, previous authorization decision.

For a financial transfer, authorization and business transaction state must also be coordinated with the transfer's idempotency and ledger rules.

## **8. Interview-ready architecture**

**Administrator revokes permission**

**Update authorization guard**

Increment authorization version

**Sensitive API transaction**

Conditionally write same guard record

**Version mismatch**

Abort

**Valid authorization**

Commit

## **9. Interview-ready conclusion**

"I would not rely on JWT claims, Redis invalidation or asynchronous events to guarantee immediate permission revocation.

For sensitive banking operations, I would use authorization versioning and a shared transactional authorization guard. Both the permission revocation and the sensitive transaction would conditionally write the same guard record.

This creates a serialization point. If revocation commits first, the old authorization version cannot commit the banking operation. If the transaction commits first, it is ordered before revocation.

For distributed services with separate databases, I would introduce a strongly consistent coordination mechanism with fencing or an equivalent transactional authorization protocol."

## **Next challenge – Even deeper distributed authorization**

**Scenario: Authorization Service becomes unavailable**

A banking API receives a request to update a sensitive financial record.

- The user's JWT is valid.
- Redis contains a cached permission allowing the update.
- Authorization Service is temporarily unavailable.
- The cached permission was valid five minutes ago.
- An administrator might have revoked the permission during those five minutes.

**Question:** Should the banking API allow the operation, reject it, or wait?

Explain how you would design the system for:

1. Security versus availability.
2. Fail-open versus fail-closed.
3. Cached authorization decisions.
4. High availability of the authorization service.
5. Sensitive banking operations versus ordinary read-only APIs.

