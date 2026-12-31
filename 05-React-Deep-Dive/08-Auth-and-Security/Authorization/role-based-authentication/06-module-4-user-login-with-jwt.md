# **Module 4 – User Login with JWT**

Now let's implement the login architecture.

## **1. Login architecture**

**React Login**

Email + Password

**POST /api/auth/login**

**Backend Authentication**

Find user + verify password + account status

**Access token**

Short-lived, held in frontend memory

**Refresh token**

HttpOnly Secure cookie

**React Auth State**

User profile + permissions + authentication status

## **2. Login request**

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

## **3. Login service**

The backend should:

1. Find the user.
2. Verify the password hash.
3. Check whether the account is active.
4. Load current roles and permissions.
5. Create a short-lived access token.
6. Create a refresh-token session.
7. Return the access token and set the refresh cookie.

A production implementation should store only a hash of the refresh token in the database and rotate it on refresh.

**Token design:**

| Property   | Access token           | Refresh token                  |
| ---------- | ---------------------- | ------------------------------ |
| Lifetime   | 5–15 minutes           | Longer, e.g. days              |
| Storage    | Frontend memory        | HttpOnly cookie                |
| Purpose    | API authorization      | Obtain new access token        |
| Rotation   | Usually no             | Yes                            |
| Revocation | Session/version checks | Server-side session revocation |

The refresh-token endpoint must also implement CSRF protection when using cookies. Use a token-family/session model to detect refresh-token reuse.

I suggest implementing the login controller and refresh-token service next, with the exact database session model and Axios refresh interceptor.

## **Your next interview challenge**

**Scenario: Simultaneous login refresh**

A user opens the application in two browser tabs.

1. Both tabs use the same login session.
2. The access token expires.
3. Both tabs make API requests simultaneously.
4. Both receive `401 Unauthorized`.
5. Both attempt to refresh the token.
6. The backend rotates the refresh token.

**Question:** How would you prevent two simultaneous refresh requests from invalidating each other's sessions, while ensuring both tabs continue working without forcing another login?

This tests refresh-token rotation, race conditions, Web Locks, BroadcastChannel and backend idempotency.

