# **2. How do you handle two simultaneous payment requests from the same user?**

## **Problem**

A user clicks the Pay button twice.

Two requests arrive almost simultaneously:

```plaintext
Request A → Transfer ₹10,000
Request B → Transfer ₹10,000
```

Both requests might check the balance before either request deducts money.

This is a race condition.

