# **Senior-Level Answer: Authorization Service Unavailable**

For a banking application, my default decision would be:

**Reject or temporarily defer sensitive financial operations when authorization cannot be verified reliably. Do not trust a five-minute-old permission cache for a high-risk transaction.**

However, I would not apply the same policy to every API. Authorization availability should be designed according to the risk of each operation.

This is a classic distributed-systems trade-off between **security, consistency and availability**.

## **1. Should the API allow, reject or wait?**

Consider three possible strategies:

| Strategy     | Behavior                                   | Risk                              |
| ------------ | ------------------------------------------ | --------------------------------- |
| Fail-open    | Allow using cached permission              | Revoked permission may still work |
| Fail-closed  | Reject if authorization cannot be verified | Reduced availability              |
| Bounded wait | Wait briefly for authorization service     | Increased latency; may still fail |

For a sensitive banking update, I would choose fail-closed after a short timeout.

For example:

```plaintext
Authorization timeout: 300 ms

If authorization succeeds:
    Continue transaction.

If authorization service is unavailable:
    Return 503 Service Unavailable.

Do not use stale permission for the sensitive operation.
```

I would return `503`, not `403`, because the system could not determine whether the user is authorized. A `403` means authorization was evaluated and denied.

## **2. Fail-open versus fail-closed**

**Fail-open**

Higher security risk

Authorization unavailable → use cached permission → allow request.

Useful only for carefully approved, low-risk operations.

**Fail-closed**

Stronger security

Authorization unavailable → reject or defer request → no sensitive operation.

Appropriate for financial writes and privileged administrative operations.

I would classify endpoints by risk rather than choosing one global policy.

## **3. Cached authorization decisions**

Redis can reduce authorization-service traffic, but a cache introduces stale-permission risk.

For example:

```plaintext
User permission:
records:update = true

Authorization version = 5

Redis cache:
version = 5

Administrator revokes permission:
version = 6

Authorization Service becomes unavailable.
```

Redis still has the old permission.

A simple cache lookup would incorrectly allow the operation.

### **Better cache design**

Use versioned permission cache keys:

```plaintext
user:123:permissions:version:6
```

Store metadata alongside the cached permissions:

```javascript
{
  userId: "123",
  authorizationVersion: 6,
  permissions: [
    "records:read"
  ],
  cachedAt: "2026-12-27T10:00:00Z"
}
```

The API should validate the authorization version against a sufficiently current, trusted source.

**Important:** Versioned cache keys alone do not solve the problem. If the API cannot determine the current version because the authorization service is unavailable, it cannot safely assume the cached version is still current.

### **Cache policy by operation**

| Operation                   | Cache policy during outage               |
| --------------------------- | ---------------------------------------- |
| View public information     | Allow                                    |
| Read ordinary profile data  | Bounded stale policy, if approved        |
| View sensitive account data | Require sufficiently fresh authorization |
| Update banking records      | Fail-closed                              |
| Transfer money              | Fail-closed                              |
| Change roles or permissions | Fail-closed                              |

The exact freshness window should be defined by the security requirements and risk assessment.

## **4. High availability of Authorization Service**

I would avoid making one authorization server a single point of failure.

A production architecture could look like this:

**Banking API instances**

**Load balancer**

**Authorization A**

Instance 1

**Authorization B**

Instance 2

**Highly available authorization data**

Replicated database + controlled permission versioning

**Redis permission cache**

Fast lookup, with explicit invalidation and freshness policy.

I would also implement:

- Multiple authorization service instances.
- Health checks and load balancing.
- Database replication with appropriate consistency guarantees.
- Circuit breakers.
- Strict request timeouts.
- Retry with exponential backoff and jitter for safe operations.
- Monitoring of authorization latency and failures.
- Transactional outbox for reliable permission-change events.

One important detail: database replicas can lag. A read from a lagging replica must not be treated as proof that a permission has not been revoked.

## **5. Circuit breaker pattern**

If Authorization Service is unavailable, continuously calling it can make the outage worse.

I would use a circuit breaker.

```javascript
async function checkPermission(userId, permission) {
  try {
    return await authorizationClient.check({
      userId,
      permission,
      timeout: 300,
    });
  } catch (error) {
    if (error.code === "AUTH_SERVICE_UNAVAILABLE") {
      throw new Error("AUTHORIZATION_UNAVAILABLE");
    }

    throw error;
  }
}
```

Conceptually:

| Circuit state | Behavior                             |
| ------------- | ------------------------------------ |
| Closed        | Requests reach authorization service |
| Open          | Requests fail fast                   |
| Half-open     | Limited test requests are allowed    |

The circuit breaker protects infrastructure, but it must not convert an authorization failure into permission approval.

## **6. Different policies for different operations**

This is where senior-level architecture decisions matter.

I would classify operations into risk levels.

| Risk level | Example                       | Authorization outage                      |
| ---------- | ----------------------------- | ----------------------------------------- |
| Low        | Public content                | Allow                                     |
| Medium     | Ordinary profile read         | Carefully bounded stale authorization     |
| High       | Sensitive account information | Reject if freshness cannot be established |
| Critical   | Money transfer, role changes  | Fail-closed                               |

For financial operations, I would additionally enforce:

- Idempotency keys.
- Transactional authorization checks.
- Account ownership and tenant isolation.
- Audit logging.
- Reconciliation for operations with ambiguous outcomes.

If a transaction is rejected because authorization is unavailable, the user can retry later using the same idempotency key where the business operation supports it.

## **7. An advanced alternative: Short-lived authorization leases**

A useful additional concept is an authorization lease.

The authorization service can issue a signed authorization decision with:

```json
{
  "userId": "123",
  "permission": "records:read",
  "authorizationVersion": 6,
  "issuedAt": "2026-12-27T10:00:00Z",
  "expiresAt": "2026-12-27T10:00:30Z"
}
```

The API can validate this decision locally during a short period.

However, there is a crucial limitation:

**A lease does not provide immediate revocation.**

If the permission is revoked immediately after the lease is issued, the API may still accept it until the lease expires.

Therefore:

- Leases can improve availability for low-risk operations.
- Sensitive operations need stronger revocation coordination.
- Lease duration must be chosen according to acceptable security exposure.

## **8. My recommended production policy**

## **Authorization outage policy**

**Money transfer**

Fail-closed

**Sensitive record update**

Fail-closed

**Role / permission changes**

Fail-closed

**Ordinary profile read**

Bounded stale policy

**Public information**

Allow

## **9. Interview-ready conclusion**

"I would implement risk-based authorization availability.

For sensitive banking operations, I would fail closed if the authorization service is unavailable and the permission decision cannot be verified with sufficient freshness. I would not blindly trust a five-minute-old Redis permission cache.

For less sensitive read operations, I could use a bounded stale authorization policy where the security requirements explicitly permit it.

To improve availability, I would deploy multiple authorization instances, use circuit breakers, monitor service health and maintain reliable cache invalidation. However, high availability must never weaken authorization correctness for financial operations."

