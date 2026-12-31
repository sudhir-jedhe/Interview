# **Micro-Frontend Architecture – 15 Senior React Interview Questions and Answers**

These are senior-level answers using a real-world banking application. I'll include the concept, implementation approach and important points to mention during an interview.

## **1. What is the difference between a monolithic frontend and a micro-frontend?**

**Monolithic frontend:** The entire application is developed, maintained and generally deployed as one frontend application.

**Micro-frontend:** The application is divided into smaller business-domain applications that can be developed and deployed independently.

| Monolithic frontend                         | Micro-frontend                                    |
| ------------------------------------------- | ------------------------------------------------- |
| Single frontend application                 | Multiple frontend applications                    |
| Usually one deployment unit                 | Independent deployment possible                   |
| Shared codebase                             | Separate codebases or independently owned modules |
| Centralized release process                 | Team-level release processes                      |
| Easier initial setup                        | More architectural complexity                     |
| Scaling team ownership can become difficult | Supports independent team ownership               |

**Real-world example:**

In a banking application:

- Monolithic: Accounts, Payments, Cards and Investments are all part of one React application.
- Micro-frontend: Accounts, Payments, Cards and Investments are separate applications integrated through a Shell.

**Interview answer:**

"I would choose a monolithic frontend for a small or medium-sized application because it is easier to develop, test and maintain. For a large enterprise application with multiple teams working on different business domains and requiring independent deployments, I would consider micro-frontends."

## **2. What is the difference between a monorepo and micro-frontends?**

This is a frequently asked architecture question.

**Monorepo is a repository management strategy. Micro-frontend is an application architecture.**

A monorepo means multiple applications and shared libraries are maintained in a single Git repository.

Example:

```plaintext
banking-platform/
│
├── apps/
│   ├── shell/
│   ├── accounts/
│   └── payments/
│
├── packages/
│   ├── ui-components/
│   ├── shared-utils/
│   └── contracts/
│
└── package.json
```

Micro-frontends can exist inside a monorepo or across separate repositories.

| Monorepo                                 | Micro-frontends                               |
| ---------------------------------------- | --------------------------------------------- |
| Repository strategy                      | Frontend architecture                         |
| Multiple projects in one repository      | Multiple independently owned frontend modules |
| Shared code is easier to manage          | Communication needs explicit contracts        |
| Does not imply independent deployment    | Can support independent deployment            |
| Can contain monoliths or micro-frontends | Can use one or multiple repositories          |

**Interview answer:**

"I can implement micro-frontends inside a monorepo using Nx or Turborepo. The repository is shared, but Accounts and Payments can still have separate build and deployment pipelines. So monorepo and micro-frontends are not competing approaches."

## **3. How does Module Federation work internally?**

Module Federation allows one frontend application to consume modules exposed by another application at runtime.

It uses a Host and Remote architecture.

- Host: Consumes remote modules.
- Remote: Exposes modules.
- Remote entry: Provides the remote container interface.
- Shared dependencies: Coordinate dependencies such as React.

Example:

**Accounts remote:**

```javascript
new ModuleFederationPlugin({
  name: "accounts",

  filename: "remoteEntry.js",

  exposes: {
    "./AccountsApp": "./src/App"
  },

  shared: {
    react: {
      singleton: true,
      requiredVersion: "^18.3.0"
    },
    "react-dom": {
      singleton: true,
      requiredVersion: "^18.3.0"
    }
  }
});
```

**Shell host:**

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@http://localhost:3001/remoteEntry.js"
  }
});
```

Shell consumes it:

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);
```

**Internal execution flow:**

1. Shell starts.
2. User navigates to Accounts.
3. React.lazy requests the remote module.
4. Federation runtime loads `remoteEntry.js`.
5. The remote container is initialized.
6. Shared dependencies are negotiated.
7. The exposed module and its required chunks are loaded.
8. React renders the remote component.

**Important:** Module Federation provides runtime code composition. It does not automatically provide authentication, state management or application security.

## **4. What is the purpose of **`remoteEntry.js`**?**

`remoteEntry.js` is the runtime entry point generated for a federated remote application.

It exposes the remote container interface.

Its responsibilities include:

- Identifying the remote container.
- Providing initialization of shared dependency scopes.
- Making exposed modules available.
- Loading the chunks required by requested modules.
- Returning the requested module factory to the consumer.

Example:

```plaintext
accounts/
  remoteEntry.js
  main.js
  123.js
  456.js
```

When Shell requests:

```typescript
import("accounts/AccountsApp");
```

The federation runtime uses the remote entry to locate and retrieve the exposed `AccountsApp` module.

**Interview answer:**

"I consider remoteEntry.js the runtime entry point of a federated application. It provides the container interface through which the host initializes the remote, shares dependencies and requests exposed modules. It is not necessarily the complete application bundle; additional chunks can be loaded when required."

## **5. How do you share React dependencies between remotes?**

Suppose:

- Shell uses React 18.
- Accounts uses React 18.
- Payments uses React 18.

If each application loads its own React instance, problems can occur with hooks, context and component integration.

I would configure React and React DOM as shared singleton dependencies.

```javascript
shared: {
  react: {
    singleton: true,
    requiredVersion: "^18.3.0",
    strictVersion: true
  },

  "react-dom": {
    singleton: true,
    requiredVersion: "^18.3.0",
    strictVersion: true
  }
}
```

### **What do these properties mean?**

| Property          | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `singleton`       | Requests one shared instance             |
| `requiredVersion` | Specifies acceptable dependency versions |
| `strictVersion`   | Rejects incompatible versions            |
| `eager`           | Makes dependency available eagerly       |
| `import: false`   | Does not provide a local fallback        |

**Senior-level scenario:**

What if Shell uses React 18 and Payments uses React 19?

I would:

1. Check compatibility requirements.
2. Maintain an approved dependency version policy.
3. Align React versions if the applications share the same React runtime.
4. Test the supported host/remote combinations.
5. Avoid assuming singleton automatically resolves incompatible versions.

## **6. How do you handle authentication across multiple micro-frontends?**

Consider a customer logging into the banking application.

The customer should not need to log in separately when navigating from Accounts to Payments.

I would centralize identity integration in the Shell or Backend-for-Frontend (BFF) architecture.

**Shell**

Login · Logout · Session management

**Identity Provider**

OAuth 2.0 / OpenID Connect

**Secure session**

HttpOnly · Secure · SameSite cookie

Accounts API

Payments API

### **Responsibilities**

**Shell:**

- Login and logout.
- Identity provider integration.
- Session status.
- Session expiry handling.

**Remote applications:**

- Consume the authenticated session.
- Display appropriate UI.
- Handle 401 and 403 responses.

**Backend:**

- Validate the session.
- Verify user permissions.
- Check account ownership.
- Authorize every sensitive operation.

Example:

```typescript
const response = await fetch("/api/accounts", {
  credentials: "include"
});
```

**Senior interview point:** Authentication should be centralized where practical, but authorization must be enforced by every backend service. Never trust a role or permission just because the frontend displays it.

## **7. How do you manage routing between Shell and remote applications?**

I would divide routing responsibilities.

- Shell owns top-level routes.
- Remote applications own their internal feature routes.

Example:

```plaintext
/dashboard

/accounts/*
    /accounts/overview
    /accounts/statements
    /accounts/details

/payments/*
    /payments/new
    /payments/history
```

**Shell routing:**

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

**Accounts remote:**

```typescript
function AccountsApp() {
  return (
    <Routes>
      <Route
        path="overview"
        element={<AccountsOverview />}
      />

      <Route
        path="statements"
        element={<Statements />}
      />
    </Routes>
  );
}
```

### **Important considerations**

- Share compatible React Router dependencies.
- Avoid another BrowserRouter inside a federated remote.
- Support browser back and forward.
- Support direct navigation and page refresh.
- Ensure the server serves the Shell entry HTML for nested routes.

**Scenario:** Payments wants to navigate to Accounts.

```typescript
const navigate = useNavigate();

navigate("/accounts/overview");
```

The remote navigates through the agreed route contract rather than importing another remote's internal components.

## **8. How do you share state between independent applications?**

I would avoid sharing the entire Redux store across all micro-frontends.

Instead, I would choose a strategy based on the type of state.

| State                       | Recommended approach            |
| --------------------------- | ------------------------------- |
| Authentication status       | Shell / Auth provider           |
| Selected account            | Shell-owned state or URL        |
| Account balance             | Accounts server-state cache     |
| Payment form                | Payments local state            |
| Payment history             | Payments server-state cache     |
| Navigation                  | React Router                    |
| Cross-feature notifications | Custom events where appropriate |

