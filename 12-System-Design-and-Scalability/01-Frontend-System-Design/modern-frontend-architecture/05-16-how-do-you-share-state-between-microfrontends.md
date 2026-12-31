# **16. How do you share state between microfrontends?**

This is a very important interview question.

Suppose:

- Accounts MFE displays account details.
- Payments MFE needs the selected account.
- Shell manages the logged-in user's navigation.

There are several approaches.

| Approach       | When to use                                          |
| -------------- | ---------------------------------------------------- |
| Props          | Parent-to-child communication                        |
| Context API    | Shared state within a React application boundary     |
| Redux          | Coordinated shared client state, if genuinely needed |
| Custom events  | Loosely coupled communication                        |
| URL parameters | Share navigation context                             |
| Backend API    | Shared business data and source of truth             |

### **Example: Custom event communication**

Accounts MFE:

```javascript
window.dispatchEvent(
  new CustomEvent("account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Payments MFE:

```javascript
useEffect(() => {
  function handleAccount(event) {
    console.log(event.detail.accountId);
  }

  window.addEventListener(
    "account-selected",
    handleAccount
  );

  return () => {
    window.removeEventListener(
      "account-selected",
      handleAccount
    );
  };
}, []);
```

This allows independent applications to communicate without directly importing each other's internal code.

**Production recommendation:** Define versioned event contracts and TypeScript interfaces. Don't use the browser's global event system as an uncontrolled shared-state mechanism.

For sensitive banking data, don't broadcast account balances, credentials or transaction details unnecessarily. Pass identifiers where appropriate and fetch authorized data from the backend.

