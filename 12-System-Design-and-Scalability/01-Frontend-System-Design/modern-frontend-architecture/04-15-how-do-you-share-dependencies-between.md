# **15. How do you share dependencies between microfrontends?**

Suppose Shell, Accounts and Payments each bundle their own React dependency.

This can cause:

- Duplicate JavaScript.
- Larger bundles.
- Increased download time.
- React context and hooks problems if different React instances are loaded.

We configure shared dependencies:

```javascript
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
```

### **What does **`singleton: true`** mean?**

It tells Module Federation to use a single shared instance of that dependency in the federation runtime.

Other useful options:

| Option            | Purpose                               |
| ----------------- | ------------------------------------- |
| `singleton`       | Use one shared instance               |
| `requiredVersion` | Specify compatible dependency version |
| `strictVersion`   | Reject incompatible versions          |
| `eager`           | Load shared dependency eagerly        |

**Senior interview point:** Share only dependencies that need to be shared. Don't share every library by default. React and React DOM are common singleton candidates.

