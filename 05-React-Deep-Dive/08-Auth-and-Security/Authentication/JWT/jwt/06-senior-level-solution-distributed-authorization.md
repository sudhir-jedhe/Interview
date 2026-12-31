# **Senior-level solution: Distributed authorization across microservices**

The key problem is **eventual consistency versus immediate security enforcement**.

Kafka provides asynchronous event delivery. If the Authorization Service revokes permission at 10:00:00 and the Transfer Service receives the event at 10:00:02, the Transfer Service could authorize a transfer using stale permission data during that interval.

For a banking application, I would not rely exclusively on Kafka events to enforce permission revocation.

My preferred design is:

**Synchronous authorization for security decisions + Kafka for cache invalidation and propagation.**

## **1. Understand the architecture problem**

**Authorization Service**

Permission revoked at 10:00:00

Authoritative state updated

Kafka event — delayed by 2 seconds

**Transfer Service**

Still has cached permission = ALLOWED

Stale authorization

**Account Service**

Transfer debit request

The fundamental mistake would be treating Kafka as the real-time authorization mechanism.

Kafka is excellent for distributing changes, but it does not guarantee that every consumer has received a revocation event before processing the next request.

## **2. Use synchronous authorization before accepting a transfer**

When a transfer request arrives:

1. Transfer Service authenticates the customer.
2. Transfer Service calls Authorization Service.
3. Authorization Service checks its authoritative permission state.
4. Authorization Service returns an authorization decision.
5. Transfer Service proceeds only if permission is currently valid.

Example:

```http
POST /internal/authorization/check
```

Request:

```json
{
  "userId": 101,
  "permission": "TRANSFER_INITIATE",
  "resourceId": "ACCOUNT-1001",
  "action": "TRANSFER"
}
```

Response:

```json
{
  "allowed": false,
  "permissionVersion": 6,
  "reason": "PERMISSION_REVOKED"
}
```

Transfer Service rejects the request.

This prevents a stale local permission cache from independently authorizing the operation.

### **Important limitation**

A synchronous check alone is not sufficient for the strongest guarantee.

Consider:

1. Transfer Service checks permission.
2. Authorization Service returns `allowed: true`.
3. Administrator revokes permission.
4. Transfer Service commits the debit.

We still have a race condition.

We need a stronger authorization protocol.

## **3. Introduce authorization leases or fencing tokens**

I would use an authorization version, sometimes called an authorization epoch.

Authorization Service maintains:

```plaintext
userId: 101
permission: TRANSFER_INITIATE
enabled: true
version: 5
```

When the administrator revokes permission:

```plaintext
enabled: false
version: 6
```

An authorization decision can include:

```json
{
  "allowed": true,
  "userId": 101,
  "permission": "TRANSFER_INITIATE",
  "permissionVersion": 5,
  "authorizationId": "AUTH-12345"
}
```

Transfer Service records the version associated with the transfer.

However, **a version number alone does not prevent stale authorization**. Transfer Service must have a way to establish that the version is still valid at the point where it commits or reserves the transfer.

Possible mechanisms include:

- A synchronous authorization reservation/commit protocol.
- A shared authorization transaction boundary.
- A short-lived lease with explicitly bounded revocation latency.
- A strongly consistent authorization decision service.

For a strict immediate-revocation requirement, I would prefer a synchronous authorization reservation protocol rather than relying only on a cached lease.

## **4. Use an authorization reservation protocol**

This is a stronger design for distributed services.

The Authorization Service exposes two operations:

```plaintext
reserveAuthorization()
commitAuthorization()
```

Conceptually:

1. Transfer Service requests authorization for a particular transfer.
2. Authorization Service checks the current permission.
3. It creates a short-lived authorization reservation.
4. Transfer Service processes the transfer.
5. The authorization protocol determines whether revocation or transfer commitment wins.
6. The reservation is committed or released.

A reservation could contain:

```json
{
  "authorizationId": "AUTH-12345",
  "userId": 101,
  "permissionVersion": 5,
  "transferId": "TRANSFER-9001",
  "status": "RESERVED"
}
```

The important part is the ordering rule.

- If revocation wins before authorization is reserved, reject the transfer.
- If authorization reservation wins first, the system must follow its defined policy for that already-authorized operation.

If the requirement literally says that no transfer may commit after revocation has committed, the final transfer-commit operation must participate in the same serialization protocol as revocation. A reservation alone does not guarantee that unless revocation waits for outstanding reservations or invalidates them before committing.

This can be implemented through a centralized authorization coordinator or a durable state machine with carefully defined locking and transitions.

## **5. Kafka remains important**

I would still use Kafka, but for propagation and cache invalidation.

Example event:

```json
{
  "eventId": "EVT-10001",
  "eventType": "PERMISSION_REVOKED",
  "userId": 101,
  "permission": "TRANSFER_INITIATE",
  "permissionVersion": 6,
  "occurredAt": "2026-12-27T10:00:00Z"
}
```

Transfer Service consumes this event and:

- Invalidates cached permission data.
- Updates its local authorization version.
- Rejects requests carrying an older version when appropriate.
- Updates monitoring and audit information.

I would also implement:

| Requirement         | Mechanism                           |
| ------------------- | ----------------------------------- |
| Duplicate events    | Idempotent consumer using `eventId` |
| Out-of-order events | Monotonic permission versions       |
| Missed events       | Reconciliation or event replay      |
| Event delivery      | Transactional outbox                |
| Cache invalidation  | Kafka consumer                      |
| Event observability | Lag and consumer-health monitoring  |

Example version guard:

```javascript
async function applyPermissionEvent(event) {
  const currentVersion = await getPermissionVersion(
    event.userId,
    event.permission
  );

  if (event.permissionVersion <= currentVersion) {
    return; // Duplicate or stale event
  }

  await updatePermissionCache(event);
}
```

In production, updating the version and permission state must be atomic.

## **6. What about Redis caching?**

Redis can accelerate authorization lookups.

For example:

```plaintext
permission:101:TRANSFER_INITIATE
```

Value:

```json
{
  "enabled": false,
  "version": 6
}
```

But consider the same two-second Kafka delay.

The Redis cache might still say:

```json
{
  "enabled": true,
  "version": 5
}
```

Therefore, Redis alone cannot provide immediate revocation if its updates depend exclusively on delayed Kafka events.

For strict enforcement:

- Read from the authoritative authorization system.
- Use strongly consistent coordination for the final authorization decision.
- Treat Redis as a cache, not the authority.
- Never accept stale permission data merely because the authorization service is unavailable.

## **7. Fail-closed strategy**

What happens if Authorization Service is unavailable?

For a high-risk banking transfer, I would reject or defer the new transfer rather than accept a potentially stale permission decision.

Example:

```javascript
async function authorizeTransfer(userId, accountId) {
  try {
    const result = await authorizationClient.check({
      userId,
      permission: "TRANSFER_INITIATE",
      resourceId: accountId
    });

    if (!result.allowed) {
      throw new Error("PERMISSION_DENIED");
    }

    return result;
  } catch (error) {
    if (error.message === "PERMISSION_DENIED") {
      throw error;
    }

    throw new Error("AUTHORIZATION_SERVICE_UNAVAILABLE");
  }
}
```

The API could return:

- `403 Forbidden` when permission is explicitly denied.
- `503 Service Unavailable` when authorization cannot be safely established.

Do not silently fall back to stale cached permission data.

## **8. Compare the approaches**

| Approach                                  | Revocation guarantee                       |
| ----------------------------------------- | ------------------------------------------ |
| Kafka only                                | Eventual consistency                       |
| Redis cache only                          | Depends on cache invalidation              |
| Synchronous authorization check           | Fresh at check time, but still has a race  |
| Short-lived authorization lease           | Bounded revocation delay                   |
| Reservation + coordinated commit          | Strong ordering when correctly implemented |
| Shared transaction/serialization boundary | Strongest straightforward guarantee        |

## **9. Interview-ready conclusion**

> I would not rely only on Kafka for permission enforcement because Kafka is asynchronous and can introduce a delay between revocation and consumer updates.
>
> The Transfer Service should obtain an authoritative synchronous authorization decision before processing a transfer. I would introduce permission versions or authorization epochs to detect stale decisions.
>
> For stronger guarantees, I would use an authorization reservation and coordinated commit protocol so permission revocation and transfer commitment have a deterministic ordering.
>
> Kafka would still be used for cache invalidation, event propagation and audit workflows. Redis would accelerate lookups but would not become the source of truth.
>
> If the Authorization Service is unavailable and the system cannot establish a valid authorization decision, I would fail closed for financial operations rather than use potentially stale permissions.

## **10. Important senior-level distinction**

There are two different business requirements:

**Requirement A: No new authorization after revocation**

A synchronous authorization decision may be sufficient if the authorization decision itself is the defined security point.

**Requirement B: No transfer may commit after revocation commits**

This is stronger. You need coordination between revocation and the financial commit. A synchronous check, Kafka event, Redis cache or permission version alone cannot guarantee it.

This distinction is particularly important in senior architecture interviews.

## **Next challenge: Distributed transaction and permission revocation**

**Scenario:**

The Authorization Service successfully reserves permission for Transfer A.

Before the Transfer Service commits the ₹50,000 debit:

- Administrator revokes the permission.
- Authorization Service updates the permission to `REVOKED`.
- Transfer Service crashes before receiving the revocation notification.
- Transfer Service restarts and retries the pending transaction.

**Question:** How would you ensure that the restarted Transfer Service does not commit using an old authorization reservation?

This tests durable authorization reservations, fencing tokens, transactional state machines, crash recovery and exactly-once business processing.

Next challenge: Distributed transaction and permission revocation
Scenario:

The Authorization Service successfully reserves permission for Transfer A.

Before the Transfer Service commits the ₹50,000 debit:

- Administrator revokes the permission.
- Authorization Service updates the permission to REVOKED.
- Transfer Service crashes before receiving the revocation notification.
- Transfer Service restarts and retries the pending transaction.
Question: How would you ensure that the restarted Transfer Service does not commit using an old authorization reservation?

This tests durable authorization reservations, fencing tokens, transactional state machines, crash recovery and exactly-once business processing.

