# React Auth, RBAC & Security — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. AuthN vs AuthZ
- **Authentication (AuthN):** *Who are you?* (login, JWT, session cookie, OAuth/OIDC)
- **Authorization (AuthZ):** *What are you allowed to do?* (RBAC roles, ABAC policies, ownership checks — **ALWAYS enforce on backend!**)

## 2. Token Refresh Flow
- Short-lived **access token** (5–15 min) + rotating **refresh token** in `HttpOnly; Secure; SameSite` cookie.
- Queue concurrent 401 requests behind a **single refresh promise** to avoid refresh-token storms!
