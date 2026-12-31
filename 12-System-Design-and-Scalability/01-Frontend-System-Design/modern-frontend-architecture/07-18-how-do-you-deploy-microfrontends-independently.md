# **18. How do you deploy microfrontends independently?**

This is one of the biggest advantages of Module Federation.

Suppose the Accounts team makes a change.

They can:

1. Build the Accounts application.
2. Run unit, integration and contract tests.
3. Deploy the new remote assets.
4. Publish the new remote manifest or entry reference.
5. Verify the remote with the Shell.
6. Roll back to the previous version if required.

The Shell doesn't necessarily need to be redeployed.

**Independent deployment**

**Shell**

v1.0

Deployed separately

**Accounts**

v2.1

Updated independently

**Payments**

v1.4

No deployment required

**Cards**

v1.2

No deployment required

Illustrative version numbers.

### **Important production considerations**

- Use immutable, versioned asset filenames.
- Publish remote manifests atomically.
- Keep old assets available during deployment transitions.
- Maintain backward-compatible contracts.
- Use staged rollout and rollback.
- Test the Shell against the exact remote versions being promoted.

Independent deployments introduce a risk called **version skew**: the Shell and remote may be running versions that were not tested together.

