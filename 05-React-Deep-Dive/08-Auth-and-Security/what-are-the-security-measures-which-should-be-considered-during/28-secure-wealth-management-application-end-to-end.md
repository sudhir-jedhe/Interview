# **Secure wealth-management application: end-to-end architecture**

The most important design principle is:

**Authentication, authorization, transaction processing, and audit logging must share one consistent security model.** Each service can have its own responsibility, but no service should independently invent or trust identity, tenant, permissions, or transaction state.

I would build this as a modular Node.js backend with a React frontend, PostgreSQL as the authoritative transactional database, Redis for sessions and distributed coordination, and AWS-managed infrastructure.

## **1. High-level architecture**

**React application**

Portfolio · Accounts · Transfers · Documents · Admin

HTTPS / WSS

**AWS edge and API protection**

CloudFront · AWS WAF · TLS · API Gateway / ALB

**Node.js API / WebSocket services**

Authentication

Authorization

Portfolio

Payments & transfers

Documents

WebSocket gateway

Audit service

Rate limiter

**PostgreSQL**

Users, tenants, accounts, permissions, ledger, transfers, audit outbox

**Redis**

Sessions, token state, rate limits, WebSocket presence, short-lived locks

**Private S3**

Quarantined and approved customer documents

**Event pipeline**

Outbox publisher, queue, monitoring and immutable audit archive

**AWS security and operations**

IAM · Secrets Manager · KMS · CloudWatch · CloudTrail · GuardDuty · Security Hub · CI/CD

### **Recommended technology choices**

| Layer           | Technology                              |
| --------------- | --------------------------------------- |
| Frontend        | React, TypeScript, React Router         |
| Backend         | Node.js, TypeScript, Express or NestJS  |
| Database        | PostgreSQL                              |
| Session / cache | Redis                                   |
| Authentication  | JWT + rotating refresh tokens           |
| Real-time       | WebSocket / Socket.IO                   |
| File storage    | Private Amazon S3                       |
| Queue           | SQS or Kafka                            |
| Deployment      | ECS Fargate, ALB, CloudFront            |
| Secrets         | AWS Secrets Manager                     |
| Monitoring      | CloudWatch, OpenTelemetry, Security Hub |

Start with a modular monolith rather than immediately introducing microservices. It makes authorization and financial transaction consistency easier to enforce. Split services when independent scaling or operational ownership justifies it.

## **2. Define the security boundaries first**

Use these core identities:

- `userId`: authenticated human or service identity.
- `tenantId`: organization or wealth-management institution.
- `sessionId`: current authenticated session.
- `permissions`: server-controlled actions available to the user.
- `accountId`: financial resource being accessed.

The backend derives these from verified identity and database-backed membership. It must never trust `tenantId`, `role`, or `userId` supplied by a request body.

A user may belong to multiple tenants, and a role can differ between tenants.

Example:

```typescript
type AuthContext = {
  userId: string;
  tenantId: string;
  sessionId: string;
  permissions: string[];
  sessionVersion: number;
};
```

The access token should carry identity references, not become the only source of truth for sensitive authorization decisions.

## **3. Authentication: access and refresh tokens**

Use short-lived access tokens and rotating refresh tokens.

**Login and refresh lifecycle**

1. **Login**

   Verify credentials, MFA where required, and tenant membership.

2. **Create session**

   Create a session record in Redis with a session ID, user ID, tenant ID, version, and expiry.

3. **Issue tokens**

   Access JWT is short-lived and held in frontend memory. Refresh token is placed in an HttpOnly, Secure, SameSite cookie.

4. **API request**

   Validate JWT signature, issuer, audience, expiry, and session status.

5. **Refresh**

   Atomically consume the old refresh token and issue a replacement.

6. **Logout / revoke**

   Revoke the session and refresh-token family; invalidate associated WebSocket connections.

Example access-token claims:

```json
{
  "sub": "user_123",
  "sid": "session_456",
  "tenant_id": "tenant_789",
  "iss": "wealth-api",
  "aud": "wealth-web",
  "iat": 1800000000,
  "exp": 1800000300
}
```

For production, use an asymmetric signing algorithm with strict algorithm allowlisting and managed key rotation.

### **Redis session record**

```plaintext
session:{sessionId}
  userId
  tenantId
  sessionVersion
  status
  expiresAt
  refreshTokenFamilyId
```

Store a hash of each refresh token, not the raw token.

### **Refresh-token rotation**

Use an atomic Redis Lua script or a database transaction to ensure only one refresh request can consume a token.

```plaintext
R1: active
  |
  | atomic rotation
  v
R1: consumed
R2: active
```

If R1 is used again after successful rotation, treat it as potential token reuse and revoke the associated token family according to the recovery policy.

**Important failure case:** Redis unavailable during refresh.

- Do not issue a new refresh token without recording its state.
- Do not pretend rotation succeeded.
- Return a temporary service error.
- Preserve a recoverable session state.
- If the database is the authoritative session store, use it for durable state transitions and Redis as a coordinated cache.

This avoids creating a token that the server cannot validate later.

## **4. Multi-tenant authorization: RBAC + resource ownership**

RBAC answers what a user can do. Resource-level authorization answers which particular account or document they can act on.

Example permission model:

| Role         | Example permissions                                  |
| ------------ | ---------------------------------------------------- |
| Customer     | `portfolio:read`, `document:read`, `transfer:create` |
| Advisor      | `portfolio:read`, `customer:read`                    |
| Operations   | `transfer:review`, `document:review`                 |
| Compliance   | `audit:read`, `customer:read`                        |
| Tenant admin | `user:manage`, `role:manage`                         |

A role should map to permissions. Avoid checking hard-coded role names throughout business logic.

### **Authorization middleware**

```typescript
function requirePermission(permission: string) {
  return async (req, res, next) => {
    const auth = req.auth;

    if (!auth) {
      return res.status(401).json({
        message: "Unauthenticated",
      });
    }

    const allowed = await authorizationService.hasPermission({
      userId: auth.userId,
      tenantId: auth.tenantId,
      permission,
    });

    if (!allowed) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}
```

For financial resources, also enforce ownership or an explicit relationship:

```typescript
const account = await db.account.findFirst({
  where: {
    id: req.params.accountId,
    tenantId: auth.tenantId,
    customerId: auth.userId,
  },
});

if (!account) {
  return res.sendStatus(404);
}
```

In a real system, `customerId` may be a separate customer profile ID, not the login user ID. Resolve the user's authorized customer-account relationship first.

### **PostgreSQL row-level security**

Use database-level tenant isolation as an additional barrier.

```sql
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_account_policy
ON accounts
USING (
  tenant_id = current_setting('app.tenant_id')::uuid
)
WITH CHECK (
  tenant_id = current_setting('app.tenant_id')::uuid
);
```

Set the tenant context within each transaction:

```sql
BEGIN;

SELECT set_config('app.tenant_id', $1, true);

SELECT *
FROM accounts
WHERE id = $2;

COMMIT;
```

Use a database role that cannot bypass RLS. Be especially careful with connection pooling: tenant context must be transaction-local and reset automatically when the transaction ends.

## **5. Real-time portfolio updates with WebSockets**

A WebSocket connection is not automatically authorized just because its initial handshake succeeded.

Use this flow:

1. Authenticate the connection.
2. Validate the origin.
3. Resolve the user's active session and tenant membership.
4. Subscribe only to authorized account channels.
5. Revalidate permissions on sensitive subscription changes.
6. Disconnect or revoke connections when sessions expire or are revoked.

Example:

```typescript
io.use(async (socket, next) => {
  try {
    const token = extractAccessToken(socket);

    const claims = verifyAccessToken(token);

    const session = await sessionService.getActiveSession(claims.sid);

    if (!session || session.userId !== claims.sub) {
      return next(new Error("Unauthorized"));
    }

    socket.data.auth = {
      userId: claims.sub,
      tenantId: claims.tenant_id,
      sessionId: claims.sid,
    };

    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});
```

Before joining a room:

```typescript
async function subscribeToAccount(socket, accountId) {
  const auth = socket.data.auth;

  const allowed = await authorizationService.canReadAccount({
    userId: auth.userId,
    tenantId: auth.tenantId,
    accountId,
  });

  if (!allowed) {
    throw new Error("Forbidden");
  }

  socket.join(`account:${accountId}`);
}
```

Never broadcast portfolio updates to a tenant-wide room unless every recipient is entitled to see every included field.

Use Redis Pub/Sub or a Socket.IO Redis adapter to distribute events across backend instances. Pub/Sub is for delivery, not durable financial truth: clients should be able to fetch a fresh portfolio snapshot after reconnecting.

## **6. Secure document uploads**

Use private S3 storage with a quarantine-and-approval workflow.

1. **Authorize upload** — verify the user can upload to the requested customer/account.
2. **Validate file** — enforce size, file count, allowed formats, and actual file signature. Never trust the browser's MIME type.
3. **Quarantine** — upload to a private quarantine bucket or prefix using a generated object key.
4. **Scan** — malware scanning and, where appropriate, content inspection.
5. **Approve** — move or copy the clean file to approved private storage.
6. **Download** — authorize every download and issue a short-lived signed URL where appropriate.

Example upload endpoint:

```typescript
app.post(
  "/accounts/:accountId/documents",
  authenticate,
  requirePermission("document:upload"),
  upload.single("file"),
  async (req, res) => {
    const account = await accountService.getAuthorizedAccount({
      userId: req.auth.userId,
      tenantId: req.auth.tenantId,
      accountId: req.params.accountId,
    });

    if (!account) {
      return res.sendStatus(404);
    }

    const file = req.file;

    if (!file || file.size > MAX_FILE_SIZE) {
      return res.status(400).json({
        message: "Invalid file",
      });
    }

    const detected = await detectFileType(file.buffer);

    if (!allowedTypes.has(detected?.mime)) {
      return res.status(400).json({
        message: "Unsupported file type",
      });
    }

    const document = await documentService.createQuarantined({
      tenantId: req.auth.tenantId,
      accountId: account.id,
      uploadedBy: req.auth.userId,
      buffer: file.buffer,
      detectedMime: detected.mime,
    });

    return res.status(202).json({
      documentId: document.id,
      status: "QUARANTINED",
    });
  },
);
```

Production additions:

- Stream large files instead of buffering them entirely in memory.
- Use random object keys; never use user-supplied filenames as storage paths.
- Prevent archive bombs and unsafe decompression.
- Encrypt at rest with KMS.
- Set `X-Content-Type-Options: nosniff` on downloads.
- Keep quarantine objects inaccessible to customers.
- Fail closed when malware scanning is unavailable.

## **7. Payment and fund-transfer APIs**

This is the most sensitive part of the application.

**Never use Redis as the authoritative ledger or rely on a frontend button being disabled to prevent duplicate transfers.**

Use PostgreSQL transactions, unique constraints, account locking, and a financial ledger.

### **Transfer API**

```http
POST /api/transfers
Authorization: Bearer <access-token>
Idempotency-Key: 5e6d...
Content-Type: application/json
```

```json
{
  "sourceAccountId": "account_A",
  "destinationAccountId": "account_B",
  "amount": "2500.00",
  "currency": "INR"
}
```

### **Processing sequence**

1. Authenticate the caller and validate the active session.
2. Check `transfer:create` permission and account-level authorization.
3. Validate amount, currency, transfer limits, and account status.
4. Check idempotency key and request payload hash.
5. Lock relevant accounts in a deterministic order.
6. Verify balance and business rules.
7. Write transfer, ledger entries, and audit outbox event in one database transaction.
8. Commit and return the stored transfer result.

### **Database constraints**

```sql
CREATE UNIQUE INDEX unique_idempotency
ON idempotency_records (tenant_id, user_id, idempotency_key);

CREATE UNIQUE INDEX unique_ledger_reference
ON ledger_entries (transfer_id, account_id, entry_type);
```

Use fixed-precision numeric values or integer minor units for money. Never use JavaScript floating-point arithmetic for financial amounts.

### **Simplified transaction example**

```typescript
await db.transaction(async (tx) => {
  const existing = await tx.idempotency.findUnique({
    where: {
      tenantId_userId_key: {
        tenantId,
        userId,
        key: idempotencyKey,
      },
    },
  });

  if (existing) {
    if (existing.payloadHash !== payloadHash) {
      throw new ConflictError("Idempotency key reused");
    }

    return existing.response;
  }

  await tx.idempotency.create({
    data: {
      tenantId,
      userId,
      key: idempotencyKey,
      payloadHash,
      status: "PROCESSING",
    },
  });

  const accounts = await lockAccountsInSortedOrder(
    tx,
    sourceAccountId,
    destinationAccountId,
  );

  await validateTransferRules(tx, accounts, amount);

  const transfer = await createTransfer(tx, {
    tenantId,
    sourceAccountId,
    destinationAccountId,
    amount,
    currency,
  });

  await createBalancedLedgerEntries(tx, transfer);

  const response = {
    transferId: transfer.id,
    status: "COMPLETED",
  };

  await tx.idempotency.update({
    where: { tenantId_userId_key: { tenantId, userId, key: idempotencyKey } },
    data: {
      status: "COMPLETED",
      response,
    },
  });

  await tx.outbox.create({
    data: {
      tenantId,
      eventType: "TRANSFER_COMPLETED",
      aggregateId: transfer.id,
      payload: { transferId: transfer.id },
    },
  });

  return response;
});
```

This is illustrative pseudocode: the idempotency insert must handle concurrent unique-key conflicts correctly, and the transaction must roll back all state if any step fails.

### **Critical edge cases**

| Scenario                                     | Correct behavior                                        |
| -------------------------------------------- | ------------------------------------------------------- |
| Same key, same payload                       | Return existing result                                  |
| Same key, different payload                  | Return conflict                                         |
| Two concurrent requests                      | Unique constraint serializes ownership of the key       |
| Different keys, same intended transfer       | Apply business-level duplicate detection where required |
| Server crashes before commit                 | Database rolls back                                     |
| Server crashes after commit, before response | Retry returns committed result                          |
| External payment provider times out          | Mark pending/unknown; reconcile before retrying         |
| Insufficient balance                         | Reject without ledger mutation                          |

For external payments, use a state machine such as `INITIATED → PROCESSING → COMPLETED / FAILED`, provider-side idempotency, and reconciliation jobs. Never assume a timeout means the provider rejected the payment.

## **8. Distributed rate limiting with Redis**

Every Node.js instance must share the same rate-limit state.

Use separate policies for:

- Login and MFA attempts.
- Refresh token endpoints.
- Portfolio reads.
- Document uploads.
- Payment and transfer creation.
- WebSocket connections and messages.

A simple Redis Lua fixed-window limiter:

```lua
local current = redis.call("INCR", KEYS[1])

if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end

return current
```

Node.js usage:

```typescript
async function rateLimit(key: string, limit: number, windowSeconds: number) {
  const count = await redis.eval(RATE_LIMIT_SCRIPT, 1, key, windowSeconds);

  if (Number(count) > limit) {
    throw new TooManyRequestsError();
  }
}
```

Build the key from trusted identity:

```plaintext
rate:user:{userId}:transfer
rate:tenant:{tenantId}:upload
rate:ip:{trustedClientIp}:login
```

Use a sliding-window or token-bucket approach if burst behavior matters.

**Redis outage policy:** apply endpoint-specific behavior. For sensitive operations, do not silently disable all abuse protection; use a controlled fallback or reject requests temporarily. The database's transaction constraints must still prevent duplicate transfers.

## **9. Immutable audit events**

Audit events must capture security-sensitive activity, including:

- Login, logout, refresh, and token reuse.
- Permission and role changes.
- Account access and document downloads.
- Transfer creation, approval, rejection, and completion.
- Administrative actions.
- Tenant configuration changes.

Example:

```json
{
  "eventId": "evt_123",
  "tenantId": "tenant_789",
  "actorId": "user_123",
  "action": "TRANSFER_COMPLETED",
  "resourceId": "transfer_456",
  "timestamp": "2026-12-31T10:00:00Z",
  "requestId": "req_789",
  "result": "SUCCESS"
}
```

### **Transactional outbox pattern**

For important business operations:

```plaintext
Database transaction
  ├── Update transfer
  ├── Insert ledger entries
  └── Insert audit/outbox event
          |
        COMMIT
          |
    Outbox publisher
          |
    Durable event queue
          |
    Audit consumer
          |
    Immutable archive
```

This avoids the inconsistency of committing a transfer but losing its audit event because a separate logging request failed.

For tamper resistance:

- Application database role: insert-only audit access where possible.
- No ordinary application update/delete permissions on archived events.
- Hash-chain events and periodically sign checkpoints.
- Archive to S3 with Object Lock in Compliance mode, subject to retention and governance requirements.
- Monitor access to audit infrastructure independently.

A hash chain alone is not sufficient if an attacker can rewrite the entire chain and its checkpoints.

## **10. AWS deployment and CI/CD security**

[🚀 Scaling Heights: Crafting an AWS Architecture with Load Balancer, Auto scaling, ECS Service, ECR, Fargate and Target Groups. | by Aakashlimbad | Medium](https://images.openai.com/static-rsc-4/gtcazF1efhTaaFbjinIw9eAC-dYph3qRbTel5AzNU9z7NlUmSmUV-uBp4icE2_BahQAz0hwKqZ-WhoBgnNhaJXod1QO6yb-tfFM3jurUJKVM0ZEWpJ9NqhwxJq01Fjf-HZjaH5gG31hiZR_lDkTRYYwb2lVvTGvE1ZEJBLI9XSk?purpose=inline)

[Securing containerized build pipelines - Container Build Lens](https://images.openai.com/static-rsc-4/w9QemmU6Y05Ro4SJmPr5BRBXhbBNpCUnOltWo4jc43tzeNQa1e5gfnCFxLEkwPf1duPsItFMB0b_QU7kYFm7WNg7-PILYoUMfjq-bwsaV7coozw0F9TnY9JNtlSynQTXzF_rS9U3wf_nYsP6JzimitCC2jRhbMKXB8ontq8tC8E?purpose=inline)

[モジュール 1: 環境構築と設定 - AWS 環境における脅威検知と対応](https://images.openai.com/static-rsc-4/6wYH2KmOv2iVFTbgAQdlV-oqilo0EeTVUewOS84PhXWVcrFcQkcLCaBQAac8EZxsFbecKKfwzcRKLpGzoHiMcDiTqB-0HOMdyEvd3h3AnAnolKFZfr8T13T8IgxV_C-JHwHsunVmLuvveCovWoW1pDohTwHVomBva2GD3Y_QPH8?purpose=inline)

[AWS CodeDeploy が Amazon ECS の線形デプロイと Canary デプロイをサポートするようになりました | Amazon Web Services ブログ](https://images.openai.com/static-rsc-4/0l94gZqF4EnILdxEtT0XKc_-LCSCwxEaM6LhlfBRvCiRqxp1ctp-AIpMgjnoZNgvjkIoY5uhQiOxP7a38boj4sIMhXPgphw5EE83x4OKgsgHJbbfZ8ERWKJE-bzeHfqRgYB_Ck7L-qUbmzVE2gC6XoUxFryvIpjqLA1NHe9l6QQ?purpose=inline)

10

Recommended deployment layout:

| Component           | AWS service               |
| ------------------- | ------------------------- |
| React static assets | S3 + CloudFront           |
| WAF                 | AWS WAF                   |
| Node.js API         | ECS Fargate               |
| Load balancing      | Application Load Balancer |
| Database            | RDS PostgreSQL            |
| Redis               | ElastiCache for Redis     |
| Documents           | Private S3                |
| Encryption keys     | AWS KMS                   |
| Secrets             | Secrets Manager           |
| Queue               | SQS                       |
| Container registry  | ECR                       |
| Logs and metrics    | CloudWatch                |
| Security posture    | GuardDuty + Security Hub  |

Keep RDS and Redis in private subnets. Only the ALB should accept public inbound application traffic. ECS tasks should access data services through tightly scoped security groups.

### **CI/CD pipeline**

1. **Git push / pull request**

   Branch protection, required reviews, MFA, signed commits where appropriate.

2. **Static checks**

   ESLint, TypeScript, unit tests, secret scanning, SAST.

3. **Dependency and container checks**

   Dependency vulnerability scans, SBOM generation, image scanning.

4. **Build and sign**

   Build immutable container images and sign artifacts.

5. **Deploy to QA**

   Integration tests, tenant isolation tests, API security tests.

6. **Production approval**

   Controlled release, database migration checks, rollback strategy.

7. **Post-deployment**

   Smoke tests, health checks, security alerts and deployment verification.

Use GitHub Actions or AWS CodePipeline with OIDC-based temporary AWS credentials. Avoid long-lived AWS keys in CI secrets. Pin third-party CI actions to reviewed commit SHAs, restrict deployment IAM roles, and separate Dev, QA, and Production accounts or security boundaries.

Database migrations should be backward-compatible during rolling deployments. A rollback of application code must not assume that a destructive database migration can also be reversed.

## **11. Centralized security monitoring**

Use structured logs, metrics, traces, and security events with a shared correlation ID.

**Security event pipeline**

**React / API / WebSocket / Database / AWS**

**CloudWatch Logs + Metrics + OpenTelemetry**

**Detection**

GuardDuty, Security Hub, anomaly rules

**Alerting**

CloudWatch alarms, SNS, incident workflow

**Security operations and incident response**

Monitor these signals:

| Signal                          | Possible response                   |
| ------------------------------- | ----------------------------------- |
| Repeated refresh-token reuse    | Revoke token family and investigate |
| Many failed logins              | Rate-limit and alert                |
| Cross-tenant access attempts    | Deny and create a security event    |
| Unusual transfer activity       | Apply risk controls and review      |
| Repeated upload scan failures   | Quarantine and alert                |
| Sudden permission changes       | Alert and require additional review |
| Redis/session errors            | Alert and apply safe failure policy |
| Unusual administrative activity | Escalate for investigation          |

Never log passwords, raw access tokens, refresh tokens, full payment credentials, or sensitive document contents. Redact sensitive fields at the logging boundary, not only in individual route handlers.

## **12. How all 12 controls work together**

This is the most important architectural part.

Consider a customer initiating a fund transfer while receiving live portfolio updates.

### **End-to-end request flow**

Private S3WebSocket GatewayOutbox WorkerPostgreSQLRedisNode.js APIReact ClientPrivate S3WebSocket GatewayOutbox WorkerPostgreSQLRedisNode.js APIReact ClientTransfer request + JWT + Idempotency-KeyVerify JWT and claimsCheck session and rate limitActive session / allowedBegin transactionCheck tenant and permissionsLock accounts and check balanceInsert transfer, ledger, outboxCommitTransfer resultOutbox event availablePublish portfolio updateVerify authorized subscriptionsAuthorized account update

Document upload follows the same authentication, session, tenant, permission, and rate-limit checks, but uses a separate quarantine and scanning workflow.

### **The seven consistency rules**

These are the rules I would enforce in code reviews and architecture tests.

**1. One identity source**

JWT identifies the caller, but the backend checks the session and current tenant membership. Do not trust client-supplied identity or role information.

**2. One authorization policy**

HTTP routes, WebSocket subscriptions, document downloads, background jobs, and administrative operations must use the same authorization service and policy definitions.

**3. PostgreSQL owns financial truth**

Redis is not the ledger. Account balances, transfers, and ledger entries must be transactionally consistent in the database.

**4. Redis coordinates distributed behavior**

Redis handles session lookup, refresh-token coordination, rate limiting, and real-time event distribution. It must not become an alternative source of financial truth.

**5. Every sensitive operation is tenant-scoped**

Tenant context must be applied to database queries, cache keys, storage objects, queues, WebSocket subscriptions, and audit events.

**6. Important business changes produce durable events**

Use the transactional outbox to ensure transfer and audit events are committed together. Consumers should be idempotent because queue delivery may be repeated.

**7. Revocation must reach every application instance**

Session revocation must affect HTTP requests, refresh requests, and WebSocket connections across all Node.js instances.

## **13. Suggested backend project structure**

```plaintext
src/
├── app.ts
├── config/
│   ├── database.ts
│   ├── redis.ts
│   ├── jwt.ts
│   └── aws.ts
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── token.service.ts
│   │   └── session.service.ts
│   │
│   ├── tenants/
│   ├── users/
│   ├── authorization/
│   ├── accounts/
│   ├── portfolio/
│   ├── transfers/
│   ├── ledger/
│   ├── documents/
│   ├── audit/
│   └── notifications/
│
├── middleware/
│   ├── authenticate.ts
│   ├── authorize.ts
│   ├── tenant-context.ts
│   ├── rate-limit.ts
│   └── error-handler.ts
│
├── infrastructure/
│   ├── websocket/
│   ├── queue/
│   ├── storage/
│   ├── monitoring/
│   └── security/
│
├── workers/
│   ├── audit.worker.ts
│   ├── document-scan.worker.ts
│   └── notification.worker.ts
│
└── tests/
    ├── security/
    ├── integration/
    └── concurrency/
```

## **14. Critical architecture tests**

Before production, I would require these tests:

| Test                                                | Expected result                                             |
| --------------------------------------------------- | ----------------------------------------------------------- |
| Customer A accesses Customer B's account            | Denied                                                      |
| Tenant A requests Tenant B's document               | Denied                                                      |
| Revoked session makes API request                   | 401                                                         |
| Refresh token is reused                             | Token family revoked according to policy                    |
| Redis goes offline during refresh                   | No unrecorded token rotation                                |
| Two identical transfer requests arrive concurrently | One logical transfer                                        |
| Same idempotency key with different payload         | 409 Conflict                                                |
| Two transfers compete for the same balance          | No overspending                                             |
| WebSocket session is revoked                        | Connection loses access                                     |
| Malware scanner is unavailable                      | File remains quarantined                                    |
| Audit publisher restarts                            | Unpublished outbox events are retried                       |
| Deployment fails                                    | Previous compatible application version remains recoverable |

## **15. Implementation roadmap**

I would build this in the following order because later features depend on earlier security boundaries.

1. **Foundation**

   PostgreSQL schema, tenant model, user model, Redis connection, configuration, secrets.

2. **Authentication and sessions**

   JWT access tokens, refresh rotation, session revocation, MFA integration.

3. **Authorization**

   RBAC, permissions, resource ownership, tenant isolation, RLS.

4. **Financial domain**

   Accounts, portfolio, ledger, transfer state machine, idempotency.

5. **Documents and real-time**

   Secure uploads, scanning, WebSocket authorization, portfolio event delivery.

6. **Audit and operations**

   Transactional outbox, immutable archive, distributed rate limiting, monitoring.

7. **AWS production deployment**

   Infrastructure as code, CI/CD, IAM, security scanning, staged deployment and recovery tests.

### **Senior-level interview conclusion**

If I were explaining this architecture in an interview, I would emphasize:

> I would not treat the 12 security controls as independent middleware components. I would build a shared identity and authorization context, enforce tenant isolation at both application and database layers, and use PostgreSQL transactions as the source of truth for financial operations. Redis would coordinate sessions, refresh rotation, rate limiting, and real-time delivery, but it would never own financial state. For reliability, I would use idempotency keys, database constraints, transactional outbox events, and revocation propagation across HTTP and WebSocket connections. Finally, centralized monitoring and immutable audit storage would provide traceability across the entire system.

**The key trade-off:** security checks must be consistent, but they should not all depend on one infrastructure component. For example, Redis being unavailable should not allow duplicate transfers, and a WebSocket notification failure should not undo a committed transfer.

The next useful step is to implement this as a working TypeScript project, starting with the PostgreSQL schema, Redis session service, JWT authentication middleware, and tenant-aware authorization layer.
