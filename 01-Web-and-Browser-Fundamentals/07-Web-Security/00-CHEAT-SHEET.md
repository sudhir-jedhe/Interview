# Browser & Web Security — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Security Headers Quick Table
| Header | Protects Against |
| :--- | :--- |
| `Content-Security-Policy` | XSS & unauthorized scripts/iframes |
| `Strict-Transport-Security` | SSL stripping / HTTP downgrade |
| `X-Content-Type-Options: nosniff` | MIME sniffing attacks |
| `Referrer-Policy: strict-origin-when-cross-origin` | URL token/path leakage |

## 2. Cookie Flags for Sessions
Always set: **`HttpOnly`** (blocks JS `document.cookie`), **`Secure`** (HTTPS only), **`SameSite=Lax`** (or `Strict`) to block CSRF.

## 3. Self-Check
### Q1. Why is storing JWTs in `HttpOnly` cookies safer than `localStorage`?
<details><summary>Show Answer</summary>
Any XSS vulnerability can immediately read `localStorage.getItem("token")`. `HttpOnly` cookies are invisible to JavaScript—pair with `SameSite` + CSRF tokens for full defense.
</details>
