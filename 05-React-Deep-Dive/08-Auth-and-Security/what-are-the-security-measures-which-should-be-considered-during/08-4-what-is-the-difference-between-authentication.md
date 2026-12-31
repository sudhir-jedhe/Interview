# **4. What is the difference between Authentication, Authorization, and RBAC?**

These three concepts are related but solve different security problems.

## **Authentication**

Authentication answers:

**Who are you?**

Examples:

- Email and password.
- OTP verification.
- Biometric authentication.
- OAuth login.
- JWT verification.

```javascript
async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch {
    return res.sendStatus(401);
  }
}
```

## **Authorization**

Authorization answers:

**What are you allowed to do?**

For example:

- Customer can view their own accounts.
- Manager can approve certain transactions.
- Admin can manage users.

```javascript
function authorize(permission) {
  return (req, res, next) => {
    if (!req.user.permissions?.includes(permission)) {
      return res.sendStatus(403);
    }

    next();
  };
}
```

## **RBAC (Role-Based Access Control)**

RBAC is an authorization model in which permissions are assigned to roles, and users are assigned those roles.

Example:

**Users**

**Customer**

View own account

**Manager**

Approve transactions

**Admin**

Manage users

### **Comparison**

| Concept        | Question                      | Example      |
| -------------- | ----------------------------- | ------------ |
| Authentication | Who are you?                  | Login        |
| Authorization  | What can you access?          | View account |
| RBAC           | Which role grants permission? | Admin        |

### **Real-world implementation**

```javascript
const rolePermissions = {
  customer: ["account:read", "transaction:read"],
  manager: ["account:read", "transaction:read", "transaction:approve"],
  admin: ["user:read", "user:manage"],
};

function hasPermission(user, permission) {
  return rolePermissions[user.role]?.includes(permission);
}
```

Middleware:

```javascript
function requirePermission(permission) {
  return (req, res, next) => {
    if (!hasPermission(req.user, permission)) {
      return res.status(403).json({
        message: "Permission denied",
      });
    }

    next();
  };
}

app.post(
  "/transactions/:id/approve",
  authenticate,
  requirePermission("transaction:approve"),
  approveTransaction,
);
```

**Senior-level consideration:** RBAC alone may not be enough. Financial applications often need ABAC (Attribute-Based Access Control), where authorization also depends on attributes such as account ownership, transaction amount, organization, risk level, or approval status.

For example, a manager may approve transactions only within their assigned branch and approval limit.

