# **3. How would you prevent IDOR in a financial application?**

IDOR means Insecure Direct Object Reference.

Imagine a financial application:

```plaintext
GET /api/accounts/1001
GET /api/accounts/1002
```

User A owns account 1001.

User B owns account 1002.

If User A changes the URL to 1002 and receives User B's account information, the application has an IDOR vulnerability.

## **Incorrect implementation**

```javascript
app.get("/accounts/:id", async (req, res) => {
  const account = await Account.findById(req.params.id);

  return res.json(account);
});
```

The application checks whether an account exists but not whether the user owns it.

## **Correct implementation**

```javascript
app.get("/accounts/:id", authenticate, async (req, res) => {
  const account = await Account.findOne({
    _id: req.params.id,
    ownerId: req.user.id,
  });

  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  return res.json(account);
});
```

## **Better architecture: Authorization service**

```javascript
async function getAuthorizedAccount(userId, accountId) {
  return Account.findOne({
    _id: accountId,
    ownerId: userId,
    status: "ACTIVE",
  });
}
```

Use the same authorization logic across account, transaction, statement, and payment endpoints.

### **Financial application security checks**

- Verify account ownership.
- Verify user permissions.
- Verify account status.
- Validate transaction ownership.
- Enforce tenant isolation.
- Verify access to nested resources.
- Apply authorization to exports and downloads too.

**Important:** Hiding a button in React is not authorization. Every protected operation must be verified on the backend.

