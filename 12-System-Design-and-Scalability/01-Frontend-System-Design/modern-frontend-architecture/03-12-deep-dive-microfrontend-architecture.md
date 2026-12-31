# **12. Deep dive: Microfrontend architecture**

Let's assume our banking company has four frontend teams.

| Team   | Ownership   | Responsibility                       |
| ------ | ----------- | ------------------------------------ |
| Team A | Accounts    | Balance, statements, account details |
| Team B | Payments    | Payment initiation and history       |
| Team C | Cards       | Card details, block/unblock          |
| Team D | Investments | Portfolio and investments            |

Each team owns its own frontend application.

### **How do these applications work together?**

There are three important concepts:

1. Shell application (Host).
2. Remote applications.
3. Module Federation.

## **13. What is Module Federation?**

Module Federation is a feature that allows independently built JavaScript applications to expose and consume modules at runtime.

In simple words:

**One React application can load a component from another React application without bundling that component into its own build at compile time.**

Example:

- Banking Shell exposes the main layout.
- Accounts application exposes `AccountsPage`.
- Payments application exposes `PaymentsPage`.
- The Shell dynamically loads these pages.

[Webpack Module Federation: Clearly Explained With a Simple Example | by Lovepreet Singh | Frontend For Everyone | Medium](https://images.openai.com/static-rsc-4/YlFqlQkHU28Sit7DqegEIP62eOJW5cHbNlo5Uvg8jQbKcNTSbaxtZquRXaM52hfac-fri-zT2FUtt5bq8-KHInFiGXYb1bC1Hr623bf672510Tn4sKNOLkFMoCQ4wQhomElPYBwZQdTqxIVvQ9CsgMF-t8nu8hACcqggaTKrTsA?purpose=inline)

[medium.com](https://medium.com/frontend-for-everyone/module-federation-clearly-explained-with-a-simple-example-5aa761bfef8c?utm_source=chatgpt.com)

### **Important terminology**

| Term                | Meaning                                                   |
| ------------------- | --------------------------------------------------------- |
| Host                | Application that loads remote modules.                    |
| Remote              | Application that exposes modules.                         |
| Exposes             | Components/modules made available by a remote.            |
| Remotes             | Remote applications configured in a host.                 |
| Shared dependencies | Libraries shared across host and remotes.                 |
| Runtime loading     | Loading a remote module while the application is running. |

## **14. Practical implementation using React + Webpack 5**

Let's implement a simplified banking example.

We will create:

```plaintext
banking-mf/
│
├── shell/              # Host application
│
├── accounts/           # Remote application
│
└── payments/           # Remote application
```

Assume:

- Shell runs on port 3000.
- Accounts runs on port 3001.
- Payments runs on port 3002.

### **Step 1: Configure the Accounts remote**

Install the Module Federation-capable Webpack 5 setup and configure its plugin.

`accounts/webpack.config.js`

```javascript

const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  output: {
    publicPath: "auto"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "accounts",
      filename: "remoteEntry.js",

      exposes: {
        "./AccountsPage":
          "./src/AccountsPage"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0"
        }
      }
    })
  ]
};

```

What happens here?

- `name`: identifies the remote.
- `filename`: generates the remote entry file.
- `exposes`: publishes the AccountsPage component.
- `shared`: allows React dependencies to be shared.

### **Step 2: Create the exposed component**

`accounts/src/AccountsPage.tsx`

```typescript

import React from "react";

export default function AccountsPage() {
  return (
    <div>
      <h2>My Accounts</h2>

      <p>Savings Account: ₹1,50,000</p>
      <p>Current Account: ₹80,000</p>
    </div>
  );
}

```

This component is now available for consumption by the Shell.

### **Step 3: Configure the Shell host**

`shell/webpack.config.js`

```javascript

const ModuleFederationPlugin =
  require("webpack").container.ModuleFederationPlugin;

module.exports = {
  output: {
    publicPath: "auto"
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "shell",

      remotes: {
        accounts:
          "accounts@http://localhost:3001/remoteEntry.js",

        payments:
          "payments@http://localhost:3002/remoteEntry.js"
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0"
        }
      }
    })
  ]
};

```

The Shell now knows where to find the remote applications.

### **Step 4: Load the remote dynamically**

`shell/src/App.tsx`

```typescript

import React, { lazy, Suspense } from "react";

const AccountsPage = lazy(
  () => import("accounts/AccountsPage")
);

const PaymentsPage = lazy(
  () => import("payments/PaymentsPage")
);

export default function App() {
  return (
    <div>
      <h1>Banking Dashboard</h1>

      <Suspense fallback={<p>Loading Accounts...</p>}>
        <AccountsPage />
      </Suspense>

      <Suspense fallback={<p>Loading Payments...</p>}>
        <PaymentsPage />
      </Suspense>
    </div>
  );
}

```

In a TypeScript project, declare the remote module types (or generate them through your federation tooling), so TypeScript can understand these imports.

For example:

```typescript
declare module "accounts/AccountsPage" {
  import { ComponentType } from "react";

  const AccountsPage: ComponentType;
  export default AccountsPage;
}
```

### **Step 5: What happens at runtime?**

1. **User opens banking application**

   Browser loads Shell from port 3000.
2. **Shell initializes Module Federation**

   It identifies the configured remote applications.
3. **Shell loads remoteEntry.js**

   It fetches the Accounts remote entry from port 3001.
4. **Shell requests AccountsPage**

   The remote module is loaded and evaluated.
5. **React renders AccountsPage**

   The Accounts component appears inside the Shell.

This is runtime composition rather than a traditional compile-time import from a local source folder.

The configuration above is a simplified Webpack 5 illustration. Production setup also needs compatible bundler configuration, remote type handling, asset paths, deployment URLs, error boundaries and version management. 

[image](https://www.google.com/s2/favicons?domain=https://module-federation.io\&sz=32)

Module federation+1

