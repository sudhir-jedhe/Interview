# **11. Practice: Interactive System Design Interview**

Try answering these five questions as if you were in a senior React developer interview.

**Senior React system design quiz**

5/5 answered

**1. You have 500,000 transaction records. How would you display them efficiently?**

Render all records using map()

Use server-side pagination and virtualization where appropriate

Store all records in Context

**Correct**

Server-side pagination limits transferred data. Virtualization reduces rendered DOM nodes.

**2. Three frontend applications need shared UI components and independent deployment. What would you consider?**

One giant component

Micro frontends with a governed shared design system

Put everything into localStorage

**Correct**

Micro frontends can support independent application ownership and deployment. A shared design system maintains UI consistency.

**3. How do you prevent Tenant A from accessing Tenant B's data?**

Hide Tenant B's menu

Validate tenant membership and resource authorization on the backend

Use a different React component

**Correct**

Tenant isolation must be enforced by the backend and data layer, not just the UI.

**4. Which technology is suitable when a server needs to continuously send notifications to the browser?**

SSE or WebSocket

localStorage

React.memo

**Correct**

SSE is useful for one-way server-to-client updates; WebSocket supports bidirectional communication.

**5. A user clicks the payment button twice. How should duplicate payments be prevented?**

Disable the button only

Use a backend idempotency key and transaction safeguards

Use React.memo

**Incorrect**

Frontend controls improve UX, but the backend must enforce idempotency and financial transaction consistency.

# **Score: 4/5**

Try again

