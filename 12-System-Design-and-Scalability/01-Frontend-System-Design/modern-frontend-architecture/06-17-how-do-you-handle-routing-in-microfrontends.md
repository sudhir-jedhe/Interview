# **17. How do you handle routing in microfrontends?**

There are two common approaches.

**Approach A: Shell owns routing**

```plaintext
/banking/accounts/*       → Accounts MFE
/banking/payments/*       → Payments MFE
/banking/cards/*          → Cards MFE
/banking/investments/*    → Investments MFE
```

The Shell decides which remote should be loaded.

**Approach B: Each remote owns its internal routing**

```plaintext
/banking/accounts
    /overview
    /statements
    /details

/banking/payments
    /history
    /beneficiary
    /transfer
```

My recommendation:

- Shell owns top-level navigation.
- Each remote owns its internal feature routes.
- Define a routing contract between Shell and remote.
- Support browser back/forward navigation.
- Ensure deep links work after a page refresh.

