# Question 1: What is JavaScript, and where can JavaScript code run?

### Question 1: What is JavaScript, and where can JavaScript code run?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** JavaScript is a high-level, dynamically typed programming language standardized as **ECMAScript**; it runs in web browsers and in non-browser runtimes such as **Node.js**.
- **Detailed Explanation:**
- **Browsers:** Execute JavaScript via engines like **V8** (Chrome/Edge), **SpiderMonkey** (Firefox), or **JavaScriptCore** (Safari), exposing Web APIs such as the DOM, `fetch`, timers, and `localStorage`.
- **Server Runtimes:** Environments like **Node.js**, Deno, and Bun execute JavaScript outside the browser, providing APIs for file systems (`fs`), networking, processes, and HTTP servers.
- **Other Environments:** Edge runtimes (Cloudflare Workers), desktop shells (Electron), mobile frameworks (React Native), build tools, and embedded systems.

- **Example:**

```javascript
// Core ECMAScript (runs anywhere)
const sum = [1, 2, 3].reduce((a, b) => a + b, 0);

// Browser Host API (fails in standard Node.js without polyfills)
// document.body.textContent = sum;

// Node.js Host API (fails in browsers)
// import fs from 'node:fs';
```

- **Interview Distinction:** JavaScript is the core language specification. The DOM, `fetch`, `localStorage`, and Node.js `fs` APIs are **environment (host) APIs**, not part of the ECMAScript language itself.

---

