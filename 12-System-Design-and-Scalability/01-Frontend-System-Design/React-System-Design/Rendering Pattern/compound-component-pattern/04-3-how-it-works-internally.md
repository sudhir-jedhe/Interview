# 3. How It Works Internally

A Compound Component uses **React Context** internally to share state between parent and children.

Flow:

```txt
Parent Component
    ↓
Provides shared state via Context
    ↓
Child Components consume context
    ↓
Composition remains flexible
```

Consumers see the API as clean and declarative.

---

