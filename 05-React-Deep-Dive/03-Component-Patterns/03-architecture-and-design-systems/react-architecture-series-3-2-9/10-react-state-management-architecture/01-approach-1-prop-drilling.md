### **Approach 1: Prop drilling**

Pass props through every component.

```jsx
<App account={account}>
  <Dashboard account={account}>
    <AccountSummary account={account} />
  </Dashboard>
</App>
```

Suitable for small component trees and explicit data ownership.

