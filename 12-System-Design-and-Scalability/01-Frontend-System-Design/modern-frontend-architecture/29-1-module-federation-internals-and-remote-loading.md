# **1. Module Federation Internals and Remote Loading**

High priority

## **1.1 How does Module Federation work?**

Module Federation allows multiple independently built applications to share and consume JavaScript modules at runtime.

Consider:

```plaintext
Banking Shell (Host)
       |
       |-- Accounts Remote
       |
       |-- Payments Remote
       |
       |-- Transactions Remote
```

The Shell does not need to bundle all remote source code during its own build.

Instead, it loads the remote modules dynamically.

### **Important concepts**

| Concept        | Explanation                                               |
| -------------- | --------------------------------------------------------- |
| Host           | Application that consumes remote modules                  |
| Remote         | Application exposing modules                              |
| remoteEntry.js | Runtime container entry                                   |
| Exposes        | Modules made available by remote                          |
| Remotes        | Remote applications configured in host                    |
| Shared         | Dependencies shared between applications                  |
| Container      | Runtime interface for initializing and retrieving modules |

## **1.2 Implementation**

**Accounts remote configuration**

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

**Shell configuration**

```javascript
new ModuleFederationPlugin({
  name: "shell",

  remotes: {
    accounts:
      "accounts@http://localhost:3001/remoteEntry.js",

    payments:
      "payments@http://localhost:3002/remoteEntry.js"
  }
});
```

**Shell React component**

```typescript
const AccountsApp = React.lazy(
  () => import("accounts/AccountsApp")
);

function App() {
  return (
    <React.Suspense fallback={<p>Loading...</p>}>
      <AccountsApp />
    </React.Suspense>
  );
}
```

## **1.3 What happens internally when a remote loads?**

1. **User opens Accounts**

   Browser loads the Shell application.
2. **React Router matches the route**

   `/accounts` requires the Accounts remote.
3. **React.lazy triggers import**

   `import("accounts/AccountsApp")`.
4. **Remote entry downloads**

   Browser loads `remoteEntry.js`.
5. **Remote container initializes**

   Federation runtime initializes shared dependency scope.
6. **Exposed module is requested**

   Runtime retrieves `./AccountsApp`.
7. **Required chunks load**

   JavaScript and associated assets are fetched.
8. **React renders remote**

   Accounts appears inside the Shell application.

## **1.4 Senior-level scenario**

**Interviewer:** What happens if the Shell uses React 18 and Accounts uses React 19?

Answer:

- Check the required version ranges.
- Check the federation shared dependency configuration.
- Decide whether the versions can safely coexist.
- Prefer an aligned React version if the remote shares the same React runtime.
- Test the supported combinations before deployment.

Remember: `singleton: true` requests one shared instance; it does not magically make incompatible React versions compatible.

**What you should be able to explain:** Host, Remote, remoteEntry.js, exposed modules, shared dependency scope, dynamic loading and chunk loading.

