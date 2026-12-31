# **18. Practical implementation exercises**

I recommend completing these in order:

**Implementation checklist**

0/8 completed

**1. Shell application**

Create layout, navigation, authentication provider and protected routes.

**2. Accounts remote**

Expose AccountsApp and implement account listing and account selection.

**3. Payments remote**

Expose PaymentsApp and implement payment form and history.

**4. Module Federation**

Connect Shell to both remotes and configure shared dependencies.

**5. Shared state**

Pass selected account from Accounts to Payments through the Shell.

**6. Failure handling**

Simulate remote unavailable, API timeout and authentication expiry.

**7. Deployment**

Deploy remotes independently and test a remote version rollback.

**8. Testing**

Write unit, integration and Playwright tests for the complete journey.

**My recommendation for your senior React interview:** Focus especially on these three areas:

1. How Module Federation works internally: host, remote, remote entry, shared dependencies.
2. How authentication, routing and state are shared without tightly coupling applications.
3. How independent deployment, version compatibility and remote failure are handled.

These three topics distinguish someone who can build React components from someone who can design and maintain an enterprise React architecture.

