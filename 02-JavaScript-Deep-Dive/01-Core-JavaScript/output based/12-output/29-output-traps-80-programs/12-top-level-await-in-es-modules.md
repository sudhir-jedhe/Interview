# Top-Level await in ES Modules (9.00.21 PM.png)

### 2. Top-Level `await` in ES Modules (`9.00.21 PM.png`)

```javascript
// module file
console.log(await "🤡");

```

* **Concept:** Top-level `await` is natively supported in ES modules (`.mjs` or `<script type="module">`). If an expression passed to `await` is not a promise, it is automatically wrapped via `Promise.resolve()` and unwrapped immediately.
* **Output:** `🤡`

---

