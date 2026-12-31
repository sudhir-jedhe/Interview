# **1. How Module Federation works internally**

## **1.1 Understand the architecture first**

**Shell – Host**

localhost:3000

Loads remoteEntry.js at runtime

**Accounts remote**

3001

remoteEntry.js

AccountsApp exposed module

**Payments remote**

3002

remoteEntry.js

PaymentsApp exposed module

**Shared dependency scope**

React · React DOM · Shared libraries

The key idea:

**The Shell doesn't need the remote component's source code during its own build. It can load the remote module at runtime.**

## **1.2 What is a Host?**

A Host is the application that consumes modules exposed by other applications.

In our example, Shell is the Host.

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

The Host knows:

- Remote application names.
- Remote entry locations.
- Shared dependencies.
- Which modules it wants to consume.

## **1.3 What is a Remote?**

A Remote is an independently built application that exposes selected modules.

Accounts configuration:

```javascript
new ModuleFederationPlugin({
  name: "accounts",

  filename: "remoteEntry.js",

  exposes: {
    "./AccountsApp": "./src/App",
    "./AccountSummary": "./src/components/AccountSummary"
  }
});
```

The `exposes` configuration determines which modules can be consumed by another application.

The remote does not expose its entire source code automatically.

## **1.4 What exactly is remoteEntry.js?**

This is a very important interview question.

When you build the Accounts application, Webpack generates:

```plaintext
dist/
│
├── remoteEntry.js
├── main.js
├── 482.js
├── 739.js
└── styles.css
```

`remoteEntry.js` is the runtime entry for the federated application.

It provides the information and mechanisms required by the federation runtime to:

1. Identify the remote container.
2. Initialize its shared dependency scope.
3. Resolve exposed modules.
4. Load the required chunks.
5. Return the requested module factory.

Think of it as a runtime manifest and module-loading interface, rather than the complete Accounts application bundle.

## **1.5 What happens internally when the Shell loads Accounts?**

Suppose the user opens:

```plaintext
https://bank.example.com/accounts
```

The execution flow is approximately:

1. **Browser loads Shell**

   Shell JavaScript and initial application assets are downloaded.
2. **React Router matches **`/accounts`

   Shell determines that the Accounts remote is required.
3. **React.lazy initiates the import**

   ```javascript
   const AccountsApp = lazy(
     () => import("accounts/AccountsApp")
   );
   ```

4. **Federation runtime loads remoteEntry.js**

   The browser requests the Accounts remote entry from its configured URL.
5. **Container initialization**

   The runtime initializes the remote's container and coordinates shared dependencies.
6. **Exposed module is requested**

   The runtime requests `./AccountsApp` from the remote container.
7. **Required JavaScript chunks are loaded**

   The remote module and its dependent assets are downloaded.
8. **React renders AccountsApp**

   The Accounts application appears inside the Shell's React tree.

There is an important distinction:

- `remoteEntry.js` is loaded first to access the remote container.
- The exposed module's actual JavaScript may be in separate chunks.
- The browser does not necessarily download every remote asset immediately.

The exact chunk-loading and initialization order depends on the federation runtime and bundler configuration.

## **1.6 What is the difference between static and dynamic remote loading?**

**Static remote configuration:**

```javascript
remotes: {
  accounts:
    "accounts@https://accounts.example.com/remoteEntry.js"
}
```

The URL is known during the Shell build.

Disadvantage: Changing the remote URL may require rebuilding the Shell.

**Dynamic remote configuration:**

The Shell gets the remote URL from a runtime configuration endpoint.

```json
{
  "accounts": "https://accounts.example.com/releases/2.1/remoteEntry.js",
  "payments": "https://payments.example.com/releases/1.4/remoteEntry.js"
}
```

This allows remote URLs to be changed independently of the Shell build.

Dynamic loading needs a proper loader that resolves the URL, loads the container, initializes sharing and gets the exposed module. Merely downloading a JSON configuration does not implement all those steps.

Senior interview point: Runtime remote configuration is useful for independent deployment, environment management and rollback.

## **1.7 How does shared dependency management work internally?**

This is probably the most important Module Federation concept.

Imagine:

- Shell uses React 18.
- Accounts uses React 18.
- Payments uses React 18.

If each application loads its own React instance, problems can occur, particularly with React context and hooks across federated component boundaries.

We configure:

```javascript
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
```

### **What happens internally?**

Module Federation uses a shared dependency scope.

At runtime:

1. Each application registers the shared dependencies it provides.
2. Applications initialize the shared scope.
3. The runtime checks available versions against requirements.
4. It selects a compatible shared instance according to the sharing configuration.
5. The applications consume the selected dependency.

For example:

**Shell**

Requires React

**Accounts**

Requires React

**Payments**

Requires React

**Federation shared scope**

Singleton React instance

### **Important configuration options**

| Option                | Explanation                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `singleton: true`     | Request one shared instance of a dependency.                                                        |
| `requiredVersion`     | Declares the acceptable version range.                                                              |
| `strictVersion: true` | Rejects incompatible versions rather than silently accepting them.                                  |
| `eager: true`         | Makes a shared dependency available eagerly rather than relying on normal asynchronous consumption. |
| `import: false`       | Does not provide a local fallback implementation for that shared dependency.                        |

**Senior-level nuance:** `singleton: true` does not guarantee that every version conflict will automatically be resolved safely. You need compatible version policies, initialization order and testing. A singleton can still produce runtime problems if an incompatible version is selected.

### **Interview scenario**

Interviewer asks:

"Shell uses React 18, but Accounts uses React 19. What happens?"

My answer:

- I would first establish a supported React version policy.
- Check the remote and host version requirements.
- Decide whether the two versions are compatible with the chosen federation setup.
- If not, align versions or isolate the remote rather than assuming singleton sharing will fix it.
- Test hooks, context, rendering and production builds before rollout.

