***Context-Locked Action Tokens.md***

 What are Context-Locked Action Tokens?
Context-Locked Action Tokens are temporary security tokens that work only for one specific action and one specific request.

The token is connected to:
 👉 The action
 👉 The user session
 👉 The device
 👉 The request details

💡 Why do websites use it?
 👉 To stop stolen tokens from being reused
 👉 To protect important actions
 👉 To stop request changes
 👉 To improve application security

💡 Where is it used?
 👉 Bank transfers
 👉 Payment confirmation
 👉 Password changes
 👉 Updating account details
 👉 Adding a new beneficiary

Example Token context_token: "ctx_8a7b6c_secure"

![alt text](image-13.png)

Your notes describe a useful security concept, particularly for banking and payment applications. However, **Context-Locked Action Token (CLAT) is not a universally standardized security protocol or an official OAuth/JWT token type.** It is better understood as an architectural security pattern.

For a Senior React Developer interview, let's understand how it works and how to implement it safely.

# **1. What are Context-Locked Action Tokens?**

A Context-Locked Action Token is a short-lived, single-purpose token associated with a particular sensitive operation.

The token is valid only when the request matches the context for which the token was issued.

For example, consider a banking application.

A user wants to transfer ₹10,000 to a beneficiary.

The backend issues a temporary token associated with:

- User identity
- Authenticated session
- Intended action (money transfer)
- Beneficiary account
- Transfer amount
- Expiration time
- One-time usage

If someone modifies the transfer amount to ₹50,000, the backend should reject the request.

# **2. How does it work?**

1. **User initiates an action**

   User enters transfer details in React.
2. **React requests authorization**

   Backend receives the intended operation and validates the user's session.
3. **Backend generates a temporary token**

   Token is associated with the intended operation and its context.
4. **React submits the operation**

   React sends the token along with the transfer request.
5. **Backend validates the token**

   Checks identity, session, action, request details, expiry, and whether the token was already used.
6. **Operation is processed**

   If all checks pass, the backend processes the transfer and consumes the token.

# **3. Real-world React example**

Suppose we are developing a payment confirmation screen.

### **Step 1: Request an action token**

```javascript
async function generateActionToken(transferDetails) {
  const response = await fetch("/api/transfers/authorize", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(transferDetails),
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Unable to authorize transfer");
  }

  return response.json();
}
```

### **Step 2: Store the temporary token**

```javascript
const [actionToken, setActionToken] = useState(null);

async function handleAuthorize() {
  const result = await generateActionToken({
    beneficiaryId: "BEN123",
    amount: 10000
  });

  setActionToken(result.token);
}
```

### **Step 3: Submit the transfer**

```javascript
async function handleTransfer() {
  const response = await fetch("/api/transfers/confirm", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-Action-Token": actionToken
    },
    body: JSON.stringify({
      beneficiaryId: "BEN123",
      amount: 10000
    })
  });

  if (!response.ok) {
    throw new Error("Transfer failed");
  }

  return response.json();
}
```

This demonstrates the frontend interaction only. The backend must generate, validate, expire, and consume the token securely.

# **4. What should the backend validate?**

| Validation      | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| User identity   | Ensure the token belongs to the authenticated user   |
| Session         | Ensure it belongs to the expected session            |
| Action type     | Prevent using a transfer token for another operation |
| Request details | Prevent changing the amount or beneficiary           |
| Expiration      | Prevent using an expired token                       |
| One-time usage  | Prevent replay attacks                               |
| Device context  | Optionally apply additional risk checks              |

**Important:** Device binding should not rely blindly on browser fingerprints or IP addresses. These can change or be spoofed. The backend should use an appropriate session/device security mechanism.

# **5. Context-Locked Token vs JWT vs CSRF Token**

This is an important senior-level interview distinction.

| Feature         | Context-Locked Action Token              | JWT                                                                   | CSRF Token                                            |
| --------------- | ---------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------- |
| Main purpose    | Authorize a specific sensitive operation | Carry authenticated claims                                            | Protect against CSRF                                  |
| Scope           | Specific action/request                  | Depends on claims and audience                                        | Browser session/request context                       |
| Expiration      | Usually short-lived                      | Configurable                                                          | Depends on implementation                             |
| One-time usage  | Common design requirement                | Not automatic                                                         | Not necessarily                                       |
| Request binding | Can bind operation details               | Can include claims, but not inherently bound to the HTTP request body | Usually validates request origin/session relationship |

These mechanisms solve different problems and can be used together.

# **6. Important security considerations**

A few additional protections are necessary:

1. **Replay protection:** Store token usage server-side and consume it atomically.
2. **Request integrity:** Bind the authorization to the exact beneficiary, amount, and operation.
3. **Expiration:** Keep the validity period short.
4. **CSRF protection:** If authentication uses cookies, protect state-changing endpoints against CSRF.
5. **Atomic processing:** Validate and consume the token as part of a transaction so concurrent requests cannot reuse it.
6. **Idempotency:** Use a separate idempotency mechanism to prevent duplicate business operations.
7. **Step-up authentication:** For high-risk actions, require additional verification.

A token alone does not guarantee that an operation is secure.

# **7. Senior React interview questions**

1. What is the difference between an access token and a context-locked action token?
2. How would you prevent a user from modifying the transaction amount after authorization?
3. What happens if the action token expires before the user clicks Confirm?
4. How do you prevent the same token from being reused in two simultaneous requests?
5. Why should action-token validation happen on the backend rather than React?
6. What happens if the server processes a payment but the response never reaches React?
7. How would you handle token expiration in a multi-step form?
8. Can a JWT also be used as a context-bound action token?
9. What is the difference between a CSRF token and an action token?
10. How would you prevent duplicate payments when a user clicks Confirm multiple times?

## **8. Most important interview answer**

> A Context-Locked Action Token is a security pattern in which a temporary token is associated with a specific sensitive operation and its context.
>
> For example, in a banking application, a token can be associated with a particular user, session, beneficiary, transfer amount, and action.
>
> When the user confirms the operation, the backend validates the token, checks that the submitted details match the authorized context, verifies expiration and one-time usage, and then processes the operation.
>
> This helps prevent unauthorized modification and replay of sensitive operations. All security validation must happen on the backend, not just in React.

**Senior-level takeaway:** Remember the distinction between authentication, authorization, request integrity, replay protection, and idempotency. Context-bound action tokens can contribute to several of these protections, but they are not a replacement for a complete security design.

# **Senior React Interview – Context-Locked Action Tokens (10 Questions & Answers)**

These scenarios are particularly relevant to banking, insurance, payment gateways, and financial applications.

## **Q1. What is the difference between an access token and a context-locked action token?**

Both tokens serve different security purposes.

**Access token:** Proves that a user or client has permission to access protected APIs.

**Context-locked action token:** Authorizes a particular sensitive operation under predefined conditions.

### **Example**

Imagine a banking application.

- Access token: Allows the authenticated user to access their account.
- Action token: Allows the user to confirm a specific transfer of ₹10,000 to beneficiary BEN123.

| Feature     | Access token                     | Action token                               |
| ----------- | -------------------------------- | ------------------------------------------ |
| Purpose     | API authentication/authorization | Specific operation authorization           |
| Scope       | Multiple permitted APIs          | One particular operation                   |
| Lifetime    | Usually longer                   | Usually very short                         |
| Reusability | Reusable until expiry/revocation | Usually single-use                         |
| Context     | User, roles, scopes              | User, session, action, transaction details |

**Interview answer:** An access token establishes permission to access resources, whereas an action token provides additional authorization for a specific sensitive operation.

## **Q2. How would you prevent a user from modifying the transaction amount after authorization?**

Consider this scenario:

1. User enters ₹10,000.
2. Backend authorizes the transaction.
3. Backend generates an action token associated with ₹10,000.
4. User modifies the request to ₹50,000.
5. React submits the modified amount.

The backend must reject the request.

### **Solution: Bind transaction details to the token**

When issuing the token, the backend stores an authorization record:

```json
{
  "userId": "USER123",
  "action": "TRANSFER",
  "beneficiaryId": "BEN123",
  "amount": 10000,
  "currency": "INR",
  "status": "AUTHORIZED"
}
```

When the confirmation request arrives, the backend compares:

```javascript
if (
  authorization.amount !== request.amount ||
  authorization.beneficiaryId !== request.beneficiaryId
) {
  throw new Error("Transaction details changed");
}
```

The backend must also verify the authenticated user and session.

**Important:** Never trust the amount stored in React state. The backend's authorization record is authoritative.

## **Q3. What happens if the action token expires before the user clicks Confirm?**

Suppose the token expires after two minutes, but the user clicks Confirm after five minutes.

The backend should reject the expired token.

A typical response:

```json
{
  "success": false,
  "code": "ACTION_TOKEN_EXPIRED",
  "message": "Authorization has expired."
}
```

### **React handling**

```javascript
async function handleConfirm() {
  try {
    await confirmTransaction();

  } catch (error) {
    if (error.code === "ACTION_TOKEN_EXPIRED") {
      setActionToken(null);
      setError("Authorization expired. Please authorize again.");
      return;
    }

    setError("Unable to complete transaction.");
  }
}
```

### **Expected flow**

1. Backend rejects expired authorization.
2. React informs the user.
3. User reviews the transaction details again.
4. React requests fresh authorization.
5. Backend issues a new token.
6. User confirms again.

**Senior-level consideration:** Never automatically renew an expired high-risk authorization and execute the transaction without the required user confirmation.

## **Q4. How do you prevent the same token from being reused in two simultaneous requests?**

This is called a **replay attack**.

Consider:

- Request A uses token `CTX123`.
- Request B simultaneously uses the same token.
- Both requests reach the backend.

A simple check like this is unsafe:

```javascript
if (!token.used) {
  token.used = true;
  processTransaction();
}
```

Why?

Both requests might read `token.used === false` before either request updates it.

### **Solution: Atomic token consumption**

Use a database transaction or atomic conditional update.

Example SQL:

```sql
UPDATE action_tokens
SET status = 'CONSUMED'
WHERE token_hash = ?
  AND status = 'AUTHORIZED'
  AND expires_at > CURRENT_TIMESTAMP;
```

Then check the affected row count:

```javascript
if (result.affectedRows !== 1) {
  throw new Error("Token invalid, expired, or already used");
}
```

The token consumption and business operation should be coordinated transactionally.

**Concurrent request example**

**Request A**

Attempts token consumption.

**Request B**

Attempts token consumption.

**Atomic database operation**

Only one request successfully consumes the token.

A: Accepted

B: Rejected

**Interview answer:** Use atomic server-side token consumption. A frontend flag or React state cannot prevent concurrent requests from different tabs, devices, or clients.

## **Q5. Why should action-token validation happen on the backend rather than React?**

React executes in the user's browser.

Users can:

- Modify JavaScript variables.
- Change React state.
- Modify request payloads.
- Call APIs directly without using the UI.
- Modify browser storage.

For example:

```javascript
const [amount, setAmount] = useState(10000);
```

This is not a security boundary. A user can manipulate the amount before submitting the request.

### **Correct architecture**

| React responsibility        | Backend responsibility       |
| --------------------------- | ---------------------------- |
| Display transaction details | Validate transaction details |
| Collect user confirmation   | Validate action token        |
| Send authorization token    | Verify token ownership       |
| Display success/error       | Enforce expiry               |
| Manage UI state             | Prevent replay attacks       |

**Interview answer:** React is a client-side presentation layer and cannot be trusted as a security enforcement boundary. All authorization decisions must be validated by the backend.

## **Q6. What happens if the server processes a payment but the response never reaches React?**

This is one of the most important real-world payment scenarios.

Example:

1. React sends a payment request.
2. Backend processes the payment successfully.
3. Network connection fails.
4. React receives a timeout.
5. User doesn't know whether payment succeeded.

The dangerous mistake is blindly submitting the payment again.

### **Solution: Idempotency key**

Generate a unique identifier for the logical payment operation.

```javascript
const paymentIdempotencyKey = crypto.randomUUID();
```

Submit it with the request:

```javascript
await fetch("/api/payments", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": paymentIdempotencyKey
  },
  body: JSON.stringify(paymentDetails)
});
```

If the request times out:

1. Keep the same idempotency key.
2. Query the backend for the payment status.
3. If successful, display confirmation.
4. If still processing, show a pending status.
5. Retry using the same key only according to the backend's retry contract.

The backend should return the previously recorded result for a repeated key rather than creating another payment.

**Important distinction:** An action token prevents unauthorized reuse. An idempotency key prevents duplicate execution of the same logical operation. They solve related but different problems.

## **Q7. How would you handle token expiration in a multi-step form?**

Imagine a banking transfer workflow:

**Transfer workflow**

4 steps

Details

Review

Authorize

Confirm

If authorization expires at the confirmation step, the user should reauthorize the reviewed transaction.

### **Recommended implementation**

Maintain separate states:

```javascript
const [formData, setFormData] = useState({});
const [actionToken, setActionToken] = useState(null);
const [authorizationExpiry, setAuthorizationExpiry] = useState(null);
const [step, setStep] = useState("details");
```

When authorization succeeds:

```javascript
setActionToken(result.token);
setAuthorizationExpiry(result.expiresAt);
setStep("confirm");
```

Before confirmation:

```javascript
if (Date.now() >= authorizationExpiry) {
  setActionToken(null);
  setStep("authorize");
  return;
}
```

This client-side expiry check improves UX. The backend must independently enforce expiration.

**Best practices:**

- Preserve non-sensitive form data when authorization expires.
- Clear the expired action token.
- Require the user to review important transaction details again.
- Request fresh authorization.
- Never assume the browser clock is authoritative.

## **Q8. Can a JWT also be used as a context-bound action token?**

Yes.

A JWT can carry claims describing a specific authorized action.

For example:

```json
{
  "sub": "USER123",
  "jti": "ACTION789",
  "action": "TRANSFER",
  "beneficiaryId": "BEN123",
  "amount": 10000,
  "currency": "INR",
  "exp": 1790000000
}
```

The backend signs the JWT and verifies its signature and claims when the user confirms the transaction.

However, JWT alone does not automatically provide:

- Single-use enforcement.
- Immediate revocation.
- Protection against replay.
- Atomic transaction processing.

For single-use tokens, the backend can track the `jti` claim and consume it atomically.

### **JWT vs opaque action token**

| JWT action token                        | Opaque action token                        |
| --------------------------------------- | ------------------------------------------ |
| Contains signed claims                  | Contains an unpredictable identifier       |
| Can be validated cryptographically      | Requires server-side lookup                |
| May reduce lookup requirements          | Easier to revoke centrally                 |
| Requires replay tracking for single use | Naturally supports server-side consumption |

**Senior-level takeaway:** JWT is a token format, while context binding is a security design. They are not competing concepts.

## **Q9. What is the difference between a CSRF token and an action token?**

These solve different security problems.

**CSRF token:** Helps ensure that a state-changing request originated from an application context authorized for the user's browser session.

**Action token:** Provides authorization for a particular sensitive operation.

### **Example**

Suppose a banking application uses cookie-based authentication.

An attacker attempts to trick a logged-in user into submitting an unauthorized transfer.

- CSRF protection helps prevent the forged browser request.
- An action token ensures the transfer matches an operation previously authorized by the user.

| Feature         | CSRF token                         | Action token                    |
| --------------- | ---------------------------------- | ------------------------------- |
| Main purpose    | Prevent cross-site request forgery | Authorize specific operation    |
| Scope           | Session/request                    | Specific business action        |
| Typical usage   | Forms and state-changing endpoints | Transfers, password changes     |
| Single use      | Not necessarily                    | Often designed to be single-use |
| Request binding | Session/origin-related             | Specific operation details      |

Other CSRF defenses, such as appropriate `SameSite` cookie settings and Origin/Referer validation, may also be necessary.

**Important:** A CSRF token is not a substitute for authentication or transaction authorization.

## **Q10. How would you prevent duplicate payments when a user clicks Confirm multiple times?**

Use multiple layers of protection.

### **Layer 1: Disable the Confirm button**

```javascript
<button
  disabled={loading}
  onClick={handleConfirm}
>
  {loading ? "Processing..." : "Confirm Payment"}
</button>
```

### **Layer 2: Use a synchronous ref guard**

```javascript
const processingRef = useRef(false);

async function handleConfirm() {
  if (processingRef.current) return;

  processingRef.current = true;
  setLoading(true);

  try {
    await submitPayment();
  } catch (error) {
    setError(error.message);
  } finally {
    processingRef.current = false;
    setLoading(false);
  }
}
```

### **Layer 3: Backend idempotency**

Send the same idempotency key for retries of the same payment operation.

### **Layer 4: Atomic transaction processing**

Backend should ensure:

- Action token is consumed only once.
- Payment operation is processed consistently.
- Duplicate idempotency keys return the original result.
- Database updates are transactional.

### **Complete architecture**

**React Confirm button**

Disable button + synchronous ref guard

**API request**

Action token + idempotency key

**Backend validation**

Authentication + authorization + expiry

**Database transaction**

Atomic token consumption + idempotent payment processing

**Interview answer:** I would use a disabled button and synchronous ref guard on the frontend, but I would never rely on those for financial transaction safety. The backend must enforce atomic action-token consumption and idempotent payment processing.

# **Final revision: Concepts you must distinguish**

| Concept                   | What problem does it solve?                     |
| ------------------------- | ----------------------------------------------- |
| Access token              | API access and authentication claims            |
| Action token              | Authorization of a specific sensitive operation |
| CSRF token                | Cross-site request forgery                      |
| Idempotency key           | Duplicate operation prevention                  |
| JWT                       | Signed token format                             |
| Request cancellation      | Stops unnecessary client-side requests          |
| Atomic database operation | Prevents concurrent state inconsistencies       |
| Refresh token             | Obtaining a new access token                    |

## **Five senior-level points to remember**

1. Never trust transaction amounts or authorization state maintained only in React.
2. A token should be bound to the exact operation, not just the user.
3. Single-use enforcement requires backend-side atomic consumption.
4. Token expiration and payment idempotency are separate concerns.
5. A network timeout does not mean a payment failed; always reconcile with backend transaction status.

**The strongest interview statement:**

"Frontend validation improves user experience, but backend validation establishes security. For sensitive operations, I combine context-bound authorization, CSRF protection where applicable, atomic token consumption, and idempotency keys to protect against tampering, replay attacks, and duplicate execution."
