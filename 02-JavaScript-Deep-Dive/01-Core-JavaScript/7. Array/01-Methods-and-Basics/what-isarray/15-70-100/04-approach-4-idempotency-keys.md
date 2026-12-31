# Approach 4: Idempotency keys

### **Approach 4: Idempotency keys**

For operations that must not be performed twice, such as creating an order, assign a unique idempotency key.

Example:

```javascript
{
    idempotencyKey: 'request-abc-123',
    orderId: 5001
}
```

The backend stores the key with the result.

If the same request is submitted again, it returns the previous result instead of executing the operation again.

### **Comparison**

| Technique           | Best use case                           | Main trade-off                     |
| ------------------- | --------------------------------------- | ---------------------------------- |
| Optimistic locking  | Collaborative editing, customer records | Conflicts require reconciliation   |
| Pessimistic locking | Critical multi-step transactions        | Lock contention                    |
| Atomic operations   | Counters, inventory                     | Limited to suitable operations     |
| Idempotency keys    | Duplicate request prevention            | Requires persistent key management |

### **Senior interview discussion**

**What if two users update different fields of the same record?**

For example:

- User A updates `name`.
- User B updates `status`.

You can use field-level merging or patch semantics, but the backend still needs a clear concurrency policy. A version conflict does not automatically mean every change must be discarded.

**What if the application has multiple backend instances?**

The concurrency protection must be enforced by the shared database or another centralized coordination mechanism, not by an in-memory variable in one Node.js server.

**Interview takeaway:** Never assume that because a React application displays the latest data, that data will still be current when the user saves it. Enforce concurrency control at the backend.

## **4. How would you implement role-based access control across multiple React micro-frontends?**

### **Real-world scenario**

Consider an enterprise application with four micro-frontends:

- Dashboard
- Customers
- Payments
- Reports

Different users have different permissions.

| Role    | Dashboard | Customers   | Payments    | Reports   |
| ------- | --------- | ----------- | ----------- | --------- |
| Admin   | View      | Full access | Full access | View      |
| Manager | View      | Edit        | Approve     | View      |
| Analyst | View      | View        | No access   | View      |
| Support | View      | Edit        | No access   | No access |

The challenge is to maintain consistent authorization across independently developed applications.

### **Step 1: Centralize authorization rules**

The identity provider authenticates the user.

The backend or authorization service determines their permissions.

Example user context:

```javascript
const user = {
    id: 'user-101',
    roles: ['MANAGER'],
    permissions: [
        'DASHBOARD_VIEW',
        'CUSTOMER_VIEW',
        'CUSTOMER_EDIT',
        'PAYMENT_VIEW',
        'PAYMENT_APPROVE',
        'REPORT_VIEW'
    ]
};
```

Prefer explicit permissions over scattering role-name checks throughout the frontend.

Why?

Because roles can change, and a user may have multiple roles.

### **Step 2: Create a shared authorization package**

For example:

```plaintext
shared-auth/
    AuthProvider.jsx
    useAuth.js
    PermissionGuard.jsx
    permissions.js
```

Permission constants:

```javascript
export const PERMISSIONS = {
    DASHBOARD_VIEW: 'DASHBOARD_VIEW',

    CUSTOMER_VIEW: 'CUSTOMER_VIEW',
    CUSTOMER_EDIT: 'CUSTOMER_EDIT',

    PAYMENT_VIEW: 'PAYMENT_VIEW',
    PAYMENT_APPROVE: 'PAYMENT_APPROVE',

    REPORT_VIEW: 'REPORT_VIEW'
};
```

### **Step 3: Create an authentication context**

```javascript
import React, {
    createContext,
    useContext
} from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ user, children }) {
    const value = {
        user,

        isAuthenticated: Boolean(user),

        hasPermission(permission) {
            return user?.permissions?.includes(permission) ?? false;
        },

        hasAnyPermission(permissions) {
            return permissions.some(permission =>
                user?.permissions?.includes(permission)
            );
        },

        hasAllPermissions(permissions) {
            return permissions.every(permission =>
                user?.permissions?.includes(permission)
            );
        }
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within AuthProvider'
        );
    }

    return context;
}
```

The shell initializes this provider after obtaining the authenticated user context.

### **Step 4: Create a reusable permission guard**

```javascript
import React from 'react';
import { useAuth } from './AuthProvider';

function PermissionGuard({
    permission,
    children,
    fallback = null
}) {
    const { hasPermission } = useAuth();

    if (!hasPermission(permission)) {
        return fallback;
    }

    return children;
}

export default PermissionGuard;
```

Usage:

```javascript
function PaymentDashboard() {
    return (
        <div>
            <h2>Payments</h2>

            <PermissionGuard
                permission="PAYMENT_APPROVE"
                fallback={<p>You cannot approve payments.</p>}
            >
                <button>Approve Payment</button>
            </PermissionGuard>
        </div>
    );
}
```

### **Step 5: Protect micro-frontend routes**

The shell can enforce top-level navigation permissions.

```javascript
function ProtectedRoute({
    permission,
    children
}) {
    const { hasPermission } = useAuth();

    if (!hasPermission(permission)) {
        return <div>Access denied</div>;
    }

    return children;
}
```

Example:

```javascript
<Routes>
    <Route
        path="/dashboard"
        element={
            <ProtectedRoute permission="DASHBOARD_VIEW">
                <Dashboard />
            </ProtectedRoute>
        }
    />

    <Route
        path="/payments"
        element={
            <ProtectedRoute permission="PAYMENT_VIEW">
                <Payments />
            </ProtectedRoute>
        }
    />
</Routes>
```

The remote application should also guard its own sensitive UI. Do not rely exclusively on the shell because a remote module might be loaded through another entry point.

### **Step 6: Share the authorization contract**

A good approach is to expose a small interface:

```javascript
const authorization = {
    user: {
        id: 'user-101'
    },

    hasPermission(permission) {
        return permissions.includes(permission);
    }
};
```

Each micro-frontend consumes the same contract.

Avoid sharing:

- Long-lived authentication secrets.
- Internal identity-provider credentials.
- Unrestricted access to session management.
- A large, mutable global application state.

### **Step 7: Enforce permissions at the API**

This is the most important security point.

Frontend checks only hide or display UI.

A user can still call the backend directly.

Backend example:

```javascript
function requirePermission(permission) {
    return (req, res, next) => {
        const permissions = req.user?.permissions ?? [];

        if (!permissions.includes(permission)) {
            return res.status(403).json({
                message: 'Forbidden'
            });
        }

        next();
    };
}
```

Usage:

```javascript
app.post(
    '/api/payments/:id/approve',
    authenticate,
    requirePermission('PAYMENT_APPROVE'),
    approvePayment
);
```

The backend must derive the user's trusted identity and permissions from validated authentication context, not from permissions sent by the browser.

### **Step 8: Handle permission changes**

Suppose an administrator removes a user's payment approval permission while the user is logged in.

Possible strategies:

1. Use short-lived authorization claims.
2. Refresh permissions periodically.
3. Publish permission-change events.
4. Invalidate cached authorization data.
5. Revalidate permissions on sensitive backend operations.

For sensitive actions, backend authorization should always use sufficiently current permissions.

### **RBAC vs ABAC**

| RBAC                           | ABAC                                        |
| ------------------------------ | ------------------------------------------- |
| Based on roles and permissions | Based on attributes and policies            |
| Admin, Manager, Analyst        | Department, location, ownership, risk level |
| Easier to implement            | More flexible                               |
| Good for role-based access     | Good for complex business rules             |

Example ABAC rule:

```javascript
function canEditCustomer(user, customer) {
    return (
        user.department === customer.department &&
        user.permissions.includes('CUSTOMER_EDIT')
    );
}
```

**Interview takeaway:** Share authorization contracts across micro-frontends, centralize identity, and enforce every real permission check at the backend. Frontend guards improve user experience but are not a security boundary.

## **5. How would you guarantee idempotent processing when Kafka delivers an event more than once?**

### **Real-world scenario**

Imagine an order-processing service consumes Kafka events.

Kafka delivers:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    orderId: 5001,
    amount: 5000
}
```

The consumer processes the event and saves the order.

However, the consumer crashes before successfully committing its Kafka offset.

When it restarts, Kafka delivers the same event again.

Without protection, the application might create the same order twice.

This is why we need **idempotent processing**.

### **What is idempotency?**

An operation is idempotent if executing it multiple times produces the same final effect as executing it once.

For example:

```javascript
// Not idempotent
balance = balance + 100;

// Idempotent state assignment, assuming same intended value
balance = 1000;
```

For event processing, the goal is to ensure that duplicate delivery does not produce duplicate business effects.

### **Step 1: Give every event a unique ID**

The producer should generate a unique event ID.

```javascript
{
    eventId: 'evt-1001',
    eventType: 'ORDER_CREATED',
    orderId: 5001,
    amount: 5000,
    createdAt: '2026-12-28T10:00:00Z'
}
```

The ID should remain the same when the event is retried.

Do not generate a new event ID every time the producer retries publication.

### **Step 2: Create an idempotency table**

Example SQL:

```sql
CREATE TABLE processed_events (
    event_id VARCHAR(100) PRIMARY KEY,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The primary key prevents the same event from being recorded twice.

### **Step 3: Process the event in a database transaction**

This is the critical part.

```sql
BEGIN;

INSERT INTO processed_events (event_id)
VALUES ('evt-1001')
ON CONFLICT DO NOTHING;
```

Check whether the insert actually inserted a row.

- If inserted: continue processing.
- If not inserted: this event has already been processed.

Then perform the business operation in the same transaction:

```sql
INSERT INTO orders (
    order_id,
    amount
)
VALUES (
    5001,
    5000
);

COMMIT;
```

The important rule is that the processed-event record and the business changes must commit atomically.

### **Node.js-style implementation**

```javascript
async function processOrderEvent(event, db) {
    await db.query('BEGIN');

    try {
        const result = await db.query(
            `
            INSERT INTO processed_events (event_id)
            VALUES ($1)
            ON CONFLICT DO NOTHING
            RETURNING event_id
            `,
            [event.eventId]
        );

        if (result.rowCount === 0) {
            await db.query('COMMIT');

            return {
                status: 'duplicate',
                eventId: event.eventId
            };
        }

        await db.query(
            `
            INSERT INTO orders (order_id, amount)
            VALUES ($1, $2)
            `,
            [event.orderId, event.amount]
        );

        await db.query('COMMIT');

        return {
            status: 'processed',
            eventId: event.eventId
        };

    } catch (error) {
        await db.query('ROLLBACK');
        throw error;
    }
}
```

This is illustrative PostgreSQL-style code. The actual Kafka consumer must acknowledge or commit its offset only after the database transaction succeeds.

### **Step 4: Understand the Kafka offset problem**

Consider this sequence:

1. **Kafka delivers event 1001**
2. **Consumer processes event**

   Database transaction commits successfully.
3. **Consumer crashes**

   Kafka offset was not committed.
4. **Consumer restarts**

   Kafka delivers event 1001 again.
5. **Idempotency check**

   Database finds event 1001 already processed.
6. **Skip duplicate and commit offset**

This prevents duplicate database effects even when Kafka redelivers the event.

### **Step 5: Understand delivery guarantees**

| Delivery guarantee | Meaning                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| At-most-once       | Event may be lost, but is not processed more than once                                                |
| At-least-once      | Event is retried until acknowledged; duplicates are possible                                          |
| Exactly-once       | Processing effects are coordinated to avoid duplicate effects within a defined transactional boundary |

In many real-world systems, at-least-once delivery combined with idempotent consumers is a practical design.

### **Step 6: What about Kafka's exactly-once semantics?**

Kafka supports transactions and idempotent producers.

For Kafka-to-Kafka processing, transactions can atomically publish output records and commit consumed offsets.

Example conceptual flow:

```plaintext
Consume input event
       ↓
Begin Kafka transaction
       ↓
Process event
       ↓
Publish output event
       ↓
Commit consumed offset in transaction
       ↓
Commit Kafka transaction
```

This is useful for stream-processing pipelines.

However, an important distinction:

**Kafka's exactly-once semantics do not automatically guarantee exactly-once effects in an external SQL database or payment service.**

For external systems, use database transactions, idempotency keys, unique constraints, or an appropriate transactional integration pattern.

### **Step 7: Use the transactional outbox pattern**

Suppose an order service:

1. Saves an order in a database.
2. Publishes an `ORDER_CREATED` event to Kafka.

What if the database commit succeeds but Kafka publication fails?

The order exists, but downstream services never receive the event.

The transactional outbox solves this.

Database tables:

```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    amount DECIMAL(12, 2)
);

CREATE TABLE outbox_events (
    event_id VARCHAR(100) PRIMARY KEY,
    event_type VARCHAR(100),
    payload JSONB,
    published BOOLEAN DEFAULT FALSE
);
```

Inside one database transaction:

```sql
BEGIN;

INSERT INTO orders (id, amount)
VALUES (5001, 5000);

INSERT INTO outbox_events (
    event_id,
    event_type,
    payload
)
VALUES (
    'evt-1001',
    'ORDER_CREATED',
    '{"orderId":5001,"amount":5000}'
);

COMMIT;
```

A separate outbox publisher reads unpublished events and publishes them to Kafka.

After successful publication, it marks them as published.

Even if the publisher crashes after Kafka receives the event but before the database records publication, it may publish the event again.

Therefore, downstream consumers still need idempotency.

### **Step 8: Handle duplicate processing at different layers**

| Layer            | Protection                          |
| ---------------- | ----------------------------------- |
| Kafka producer   | Idempotent producer                 |
| Kafka topic      | Stable event ID                     |
| Consumer         | Processed-event tracking            |
| Database         | Unique constraints and transactions |
| External API     | Idempotency key                     |
| Outbox publisher | Retry and duplicate tolerance       |
| Monitoring       | Duplicate detection and alerts      |

### **Step 9: What if the same business operation arrives with different event IDs?**

This is a more advanced scenario.

For example:

```javascript
{
    eventId: 'evt-1001',
    orderId: 5001,
    action: 'CREATE_ORDER'
}
```

And later:

```javascript
{
    eventId: 'evt-2001',
    orderId: 5001,
    action: 'CREATE_ORDER'
}
```

The event IDs are different, but both represent the same business operation.

An event-ID check alone will not prevent duplication.

Add a business-level unique constraint:

```sql
ALTER TABLE orders
ADD CONSTRAINT unique_order_id UNIQUE (order_id);
```

Use the correct business key for the operation.

### **Senior-level interview takeaway**

A reliable Kafka consumer generally needs:

1. Stable event IDs.
2. At-least-once delivery handling.
3. Database transactions.
4. Unique constraints.
5. Offset commits after successful processing.
6. Idempotent external API calls.
7. Dead-letter handling for permanently failing events.
8. Monitoring for retries, duplicates, and consumer lag.

The most important distinction to explain in an interview is:

**Exactly-once event delivery is not the same as exactly-once business effects.** Design the business operation to remain safe when an event is delivered more than once.

