# **Scenario 6: Design an Enterprise Authentication Platform**

[Understanding OAuth 2.0: A Step-by-Step Guide | CodeNx](https://images.openai.com/static-rsc-4/_Rw_H0KQDgBOJaYbq0cqbTuKd5iwhZwteK-847RSU7L8XuvEnxPxMF9B8OpcLYpecCUjfGI9tKT1B5MXp1pu3-EbQZ_0RQMXalDrk605UxTGLGbkyNfu-zNsb1NDTsYu2Aant-5t3YOv6h7CiRMIcp9PKIg7CvcUDhXuM0n2NG0?purpose=inline)

[medium.com](https://medium.com/codenx/oauth-2-0-4cddd6c7471f?utm_source=chatgpt.com)

## **6.1 Business requirements**

Design a centralized authentication system for multiple applications:

- Customer portal.
- Admin portal.
- Employee portal.
- Mobile application.

Features:

- Login.
- Logout.
- Password reset.
- Multi-factor authentication.
- Role-based access.
- Session expiration.
- Single Sign-On (SSO).
- Permission management.

## **6.2 High-level architecture**

**Customer Portal**

**Admin Portal**

**Employee Portal**

**Mobile App**

**Identity Provider**

OAuth 2.0 · OpenID Connect · MFA · SSO

**Backend Authentication and Authorization**

Session validation · Permissions · Resource ownership

**Protected Backend Services**

## **6.3 Authentication vs authorization**

| Authentication                | Authorization                          |
| ----------------------------- | -------------------------------------- |
| Verifies identity             | Determines permissions                 |
| Who are you?                  | What can you access?                   |
| Login, MFA, identity provider | Roles, permissions, resource ownership |

Example:

A user successfully logs in, but may not have permission to access the admin dashboard.

Authentication succeeded; authorization failed.

## **6.4 Protected routes**

```jsx
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Role-based UI route:

```jsx
function AdminRoute({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.roles.includes("ADMIN")) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

These guards improve user experience. They are not security boundaries. Backend endpoints must independently enforce permissions.

## **6.5 Permission-based access control**

Instead of hardcoding role checks everywhere, define permissions.

```js
const permissions = {
  ADMIN: [
    "USER_READ",
    "USER_WRITE",
    "REPORT_READ"
  ],

  CUSTOMER: [
    "ACCOUNT_READ",
    "TRANSACTION_READ"
  ]
};
```

A reusable permission check:

```js
function hasPermission(user, permission) {
  return user.permissions?.includes(permission) ?? false;
}
```

Usage:

```js
function TransferButton({ user }) {
  if (!hasPermission(user, "TRANSFER_CREATE")) {
    return null;
  }

  return <button>Transfer Money</button>;
}
```

Again, the backend must independently check the permission.

## **6.6 Token and session architecture**

For browser applications, a server-managed session with an `HttpOnly`, `Secure`, appropriately configured `SameSite` cookie is often a good approach.

If using OAuth 2.0 / OpenID Connect:

- Use Authorization Code Flow with PKCE for public browser clients.
- Validate issuer, audience, signature, expiry, and other required token properties on the backend.
- Use appropriate token rotation and revocation strategies.
- Protect cookie-authenticated state-changing requests against CSRF.

Avoid putting sensitive authentication tokens in localStorage by default.

## **6.7 Authentication state in React**

```jsx
import { createContext, useContext } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ user, children }) {
  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

In a real application, authentication state should be initialized through a secure session-checking flow rather than assuming a hardcoded user object.

### **Interview questions**

1. How do you implement SSO across multiple React applications?
2. What is the difference between authentication and authorization?
3. How do you implement role-based and permission-based access?
4. How do you handle token expiration?
5. How do you protect routes?
6. What is the difference between OAuth 2.0 and OpenID Connect?
7. How do you prevent CSRF and XSS?
8. How do you handle logout across multiple applications?

**Senior-level insight:** Centralize identity management, but do not centralize all authorization decisions in React. Every backend service must enforce its own resource-level authorization.

