# **2. Authentication and State Sharing Between Remotes**

High priority

This is where many senior candidates struggle.

The interviewer wants to know how independent applications work together without becoming tightly coupled.

## **2.1 Authentication architecture**

Scenario:

A customer logs into the banking application and navigates between Accounts and Payments.

They should not need to log in again.

Recommended architecture:

**Shell**

Login · Logout · Session management

**Identity Provider**

OAuth 2.0 / OpenID Connect

**BFF / Secure Session**

HttpOnly · Secure · SameSite cookie

Accounts API

Payments API

### **Responsibilities**

| Application | Responsibility                           |
| ----------- | ---------------------------------------- |
| Shell       | Login, logout, session status            |
| Accounts    | Consume session and call Accounts API    |
| Payments    | Consume session and call Payments API    |
| Backend     | Validate identity and authorize requests |

Example:

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

The backend validates the session cookie and checks the user's permissions.

For cross-origin deployments, cookie scope, SameSite, CORS and CSRF protections must be configured correctly.

**Important:** Authentication is centralized, but backend authorization must remain independent.

## **2.2 How do you share state?**

Suppose a user selects an account in Accounts and wants to use it in Payments.

There are four main approaches.

### **Approach A: Props and callbacks**

```typescript
<AccountsApp
  selectedAccountId={selectedAccountId}
  onAccountSelect={setSelectedAccountId}
/>

<PaymentsApp
  selectedAccountId={selectedAccountId}
/>
```

Best when Shell coordinates a small number of interactions.

### **Approach B: Shared Redux store**

Use when multiple remotes need coordinated client-side state.

The store and its React context must be shared consistently.

### **Approach C: Custom events**

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: { accountId: "ACC101" }
  })
);
```

Useful for loosely coupled notifications, but not reliable as durable state because a remote might not be mounted when the event is sent.

### **Approach D: URL state**

```plaintext
/payments/new?accountId=ACC101
```

Useful for selections that should survive refresh and browser navigation.

## **2.3 My recommended architecture**

| State            | Owner                     |
| ---------------- | ------------------------- |
| Authentication   | Shell / Auth provider     |
| Selected account | Shell or URL              |
| Account balance  | Accounts / TanStack Query |
| Payment form     | Payments local state      |
| Payment history  | Payments / TanStack Query |
| Navigation       | React Router              |

**Senior interview answer:**

"I would avoid sharing the entire application state across micro-frontends. I would use Shell-owned state for cross-feature coordination, TanStack Query for server data, local state for feature-specific UI and URL state for navigation. For authentication, I would centralize identity integration and session management while enforcing authorization at the backend."

