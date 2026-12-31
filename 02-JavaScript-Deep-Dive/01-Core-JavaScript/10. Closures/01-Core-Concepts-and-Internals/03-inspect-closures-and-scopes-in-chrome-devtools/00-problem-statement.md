# Setup Code Example

You can inspect closures and their internal `[[Scopes]]` array in Chrome DevTools using two primary approaches: **live breakpoint debugging** in the Sources panel or **logging function instances** directly in the Console.

---

### Setup Code Example

Paste this snippet into your browser console or a local script:

```javascript
function makeAccount(accountHolder) {
  let balance = 1500;
  const bankCode = "HDFC001"; // Never accessed by inner functions -> pruned by V8

  function deposit(amount) {
    balance += amount;
    return `${accountHolder}, new balance: ${balance}`;
  }

  return deposit;
}

const myDeposit = makeAccount("Kiara");

```

---

