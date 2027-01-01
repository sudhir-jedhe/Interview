# What is Node.js, and how is it different from a browser's runtime environment?

### 1. What is Node.js, and how is it different from a browser's runtime environment?

Node.js is an open-source, cross-platform runtime environment built on Google Chrome's V8 JavaScript engine. It executes JavaScript outside the browser on the host operating system.

| Dimension            | Browser Runtime                          | Node.js Runtime                               |
| -------------------- | ---------------------------------------- | --------------------------------------------- |
| **Global Object**    | `window`, `document`                     | `global`, `globalThis`                        |
| **DOM / BOM Access** | Full access to DOM, canvas, window       | None (no visual viewport)                     |
| **System Access**    | Sandboxed; no raw file or network access | Direct access to file system, raw sockets, OS |
| **Module Systems**   | ES Modules (`import`/`export`)           | CommonJS (`require`) & ES Modules             |

```javascript
// Browser:
// document.getElementById('btn').addEventListener('click', () => {});

// Node.js: Direct access to operating system metrics
const os = require('os');
console.log(`Platform: ${os.platform()}, Free Memory: ${os.freemem()} bytes`);

```

---

