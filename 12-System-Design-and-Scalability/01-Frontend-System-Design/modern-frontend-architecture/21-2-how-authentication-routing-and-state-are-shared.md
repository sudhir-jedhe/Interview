# **2. How authentication, routing and state are shared without tight coupling**

The biggest mistake in microfrontend architecture is allowing every application to depend directly on the internal implementation of another application.

For example:

```plaintext
Payments imports Accounts Redux store
Payments imports Accounts API service
Payments imports Accounts internal components
```

This creates tight coupling.

Instead, I would define clear contracts between Shell and remote applications.

## **2.1 Authentication: centralize identity, decentralize authorization**

Consider this scenario:

A customer logs into the banking application. They should be able to navigate between Accounts and Payments without logging in again.

I would use this architecture:

**Shell**

Login / Logout / Session integration

**Identity Provider**

OIDC / OAuth 2.0

**Secure session / BFF**

HttpOnly session cookie

**Accounts**

Calls authorized APIs

**Payments**

Calls authorized APIs

### **Authentication responsibilities**

**Shell:**

- Starts the login flow.
- Handles the identity provider callback.
- Maintains session status.
- Handles logout.
- Provides user/session information to the UI.

**Accounts and Payments:**

- Consume the authenticated session.
- Display permitted UI actions.
- Handle session-expiry responses.
- Never assume that being loaded by an authenticated Shell grants API access.

**Backend:**

- Validates the session or access token.
- Checks user permissions.
- Validates account ownership.
- Authorizes each transaction.

### **How does a remote know the user is logged in?**

With a BFF-based session architecture, the browser sends the session cookie to the appropriate backend endpoint.

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

The browser handles the cookie according to its domain, path, Secure and SameSite settings.

If the Shell and remotes use different origins, cookie and CORS configuration must be designed carefully. A shared login does not automatically mean cookies are sent to every domain.

### **What should we share between applications?**

Share a minimal user/session contract, not credentials.

```typescript
export type CurrentUser = {
  id: string;
  displayName: string;
  roles: string[];
};

export type AuthState = {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};
```

Example:

```typescript
const auth = useAuth();

if (!auth.isAuthenticated) {
  return <p>Please sign in.</p>;
}
```

This is a UI-level check. The backend still performs authorization.

**Senior interview point:** Authentication establishes identity; authorization determines what that identity can access. Centralize identity integration, but enforce authorization independently at every backend boundary.

## **2.2 Routing: Shell owns top-level routes, remotes own feature routes**

Suppose the banking application has these routes:

```plaintext
/dashboard

/accounts
/accounts/overview
/accounts/statements
/accounts/details

/payments
/payments/new
/payments/history
```

I would divide ownership as follows:

| Route                  | Owner           |
| ---------------------- | --------------- |
| `/dashboard`           | Shell           |
| `/accounts/*`          | Accounts remote |
| `/payments/*`          | Payments remote |
| `/accounts/statements` | Accounts remote |
| `/payments/history`    | Payments remote |

### **Shell routing**

```typescript
<BrowserRouter>
  <Routes>
    <Route
      path="/dashboard"
      element={<Dashboard />}
    />

    <Route
      path="/accounts/*"
      element={<AccountsApp />}
    />

    <Route
      path="/payments/*"
      element={<PaymentsApp />}
    />
  </Routes>
</BrowserRouter>
```

### **Accounts routing**

```typescript
function AccountsApp() {
  return (
    <Routes>
      <Route
        index
        element={<AccountsOverview />}
      />

      <Route
        path="overview"
        element={<AccountsOverview />}
      />

      <Route
        path="statements"
        element={<Statements />}
      />

      <Route
        path="details"
        element={<AccountDetails />}
      />
    </Routes>
  );
}
```

### **Payments routing**

```typescript
function PaymentsApp() {
  return (
    <Routes>
      <Route
        index
        element={<NewPayment />}
      />

      <Route
        path="new"
        element={<NewPayment />}
      />

      <Route
        path="history"
        element={<PaymentHistory />}
      />
    </Routes>
  );
}
```

### **Important routing consideration**

In this example, the remotes consume the Shell's React Router context. Therefore:

- Share compatible `react-router-dom` dependencies.
- Avoid creating another `BrowserRouter` inside the remote.
- Use consistent route ownership.
- Test browser back and forward.
- Test direct navigation to nested routes.
- Configure the web server to return the Shell's entry HTML for application routes.

For example, refreshing `/accounts/statements` must load the Shell, which then loads the Accounts remote.

### **What if the remote needs to navigate to another remote?**

Suppose Payments has a button called "View Account".

It should not directly import Accounts components.

Instead:

```typescript
import { useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/accounts/overview")}
    >
      View Account
    </button>
  );
}
```

This uses the agreed route contract.

**Senior-level recommendation:** Publish route constants or route contracts in a shared package, rather than hardcoding route strings across multiple teams.

```typescript
export const BANKING_ROUTES = {
  dashboard: "/dashboard",
  accounts: "/accounts",
  payments: "/payments",
  paymentHistory: "/payments/history"
};
```

## **2.3 State management: what should be shared?**

This is a common architecture interview question.

Suppose we have the following state:

| State              | Recommended owner                       |
| ------------------ | --------------------------------------- |
| Logged-in user     | Shell / authentication layer            |
| Selected account   | Shell or URL, depending on workflow     |
| Account balance    | Accounts remote / server-state cache    |
| Payment form       | Payments remote                         |
| Payment history    | Payments remote / server-state cache    |
| Sidebar visibility | Shell                                   |
| Search filter      | Feature or URL                          |
| Transaction status | Backend, reflected through server state |

The key principle:

**Don't share all application state just because you are using microfrontends.**

Share only the state that genuinely needs to cross application boundaries.

### **Option A: Props and callbacks**

This is my first choice for a small number of interactions.

Shell:

```typescript
function BankingShell() {
  const [selectedAccount, setSelectedAccount] =
    useState<string | null>(null);

  return (
    <AccountsApp
      selectedAccountId={selectedAccount}
      onAccountSelect={setSelectedAccount}
    />
  );
}
```

Payments:

```typescript
<PaymentsApp
  selectedAccountId={selectedAccount}
/>
```

Advantages:

- Explicit dependency.
- Easy to test.
- Type-safe.
- No hidden global state.

Disadvantage: Passing many props through multiple levels can become cumbersome.

### **Option B: Shared Redux store**

Use a shared store when several features genuinely need coordinated client-side state.

Example:

```typescript
import { configureStore, createSlice } from "@reduxjs/toolkit";

const bankingSlice = createSlice({
  name: "banking",
  initialState: {
    selectedAccountId: null as string | null
  },
  reducers: {
    setSelectedAccount(state, action) {
      state.selectedAccountId = action.payload;
    }
  }
});

export const { setSelectedAccount } =
  bankingSlice.actions;

export const store = configureStore({
  reducer: {
    banking: bankingSlice.reducer
  }
});
```

Shell:

```typescript
<Provider store={store}>
  <BankingApp />
</Provider>
```

The remotes can consume the same store if they are configured to use the same React Redux context and compatible shared dependencies.

However, this introduces a stronger coupling to the Shell's state contract. I would expose a stable shared state interface rather than allow remotes to import arbitrary Shell internals.

### **Option C: Custom events**

Use custom events for loosely coupled notifications.

Example:

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Good use cases:

- Account selected.
- Navigation requested.
- Session expired notification.
- Refresh a feature after a relevant event.

Less suitable for:

- Large, frequently changing state.
- Complex transactional workflows.
- Sensitive data broadcasting.

Events are not durable state: a remote loaded later may miss them.

### **Option D: URL as shared state**

For state that should survive refresh and navigation, use URL parameters.

```plaintext
/payments/new?accountId=ACC101
```

Payments:

```typescript
const [searchParams] = useSearchParams();

const accountId = searchParams.get("accountId");
```

Advantages:

- Refresh-friendly.
- Supports browser history.
- Easy to debug.
- Can support deep linking.

For sensitive information, only put appropriate non-secret identifiers in the URL. The backend must still validate authorization.

### **My recommended combination**

**Banking application state strategy**

Authentication

**Shell / identity layer**

Server data

**TanStack Query**

Cross-feature client state

**Shell / Redux where justified**

Feature-specific state

**Local React state**

Navigation state

**React Router / URL**

