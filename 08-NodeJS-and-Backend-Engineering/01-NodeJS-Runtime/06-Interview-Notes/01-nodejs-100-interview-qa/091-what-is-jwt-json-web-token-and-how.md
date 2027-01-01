# What is JWT (JSON Web Token), and how does it work with Node.js?

### 91. What is JWT (JSON Web Token), and how does it work with Node.js?

A JWT is a compact, URL-safe token format consisting of three parts separated by dots: `Header.Payload.Signature`. The server verifies authenticity by hashing the incoming header and payload with its secret key and comparing the result to the signature, without needing to query a session database.

---

