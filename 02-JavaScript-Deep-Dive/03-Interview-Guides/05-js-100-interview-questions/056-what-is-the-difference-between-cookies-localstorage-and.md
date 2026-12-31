# Question 56: What is the difference between cookies, localStorage, and sessionStorage?

### Question 56: What is the difference between cookies, `localStorage`, and `sessionStorage`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Cookies are small HTTP state sent automatically with matching requests and configurable with `HttpOnly`/`Secure`/`SameSite`; `localStorage` and `sessionStorage` are synchronous origin-scoped string stores (~5–10 MB) differing in persistence across tabs and sessions.
- **Detailed Explanation:**
- **Cookies (~4 KB):** Sent in HTTP headers; `HttpOnly` blocks JS access (mitigating XSS token theft), while `SameSite` mitigates CSRF.
- **`localStorage`:** Shared across all tabs of the same origin and persists indefinitely until explicitly cleared.
- **`sessionStorage`:** Isolated to a single browser tab/top-level browsing context and cleared when that tab closes.

- **Example:**

```javascript
localStorage.setItem("theme", "dark");
sessionStorage.setItem("draftStep", "2");
```

- **Interview Answer:** Choose storage based on transport requirements, XSS/CSRF threat model, lifetime, and data size (use `IndexedDB` for large structured datasets).

---

