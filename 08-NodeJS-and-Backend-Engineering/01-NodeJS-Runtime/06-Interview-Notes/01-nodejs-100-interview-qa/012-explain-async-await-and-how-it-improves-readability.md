# Explain async/await and how it improves readability for async function calls

### 12. Explain `async`/`await` and how it improves readability for async function calls

`async`/`await` is syntactic sugar over Promises built into the language. It enables developers to structure asynchronous code sequentially with standard `try...catch` blocks.

```javascript
const fs = require('fs/promises');

async function processConfigFile(path) {
  try {
    const rawData = await fs.readFile(path, 'utf-8');
    const config = JSON.parse(rawData);
    return config;
  } catch (error) {
    console.error(`Unable to process config at ${path}:`, error.message);
    throw error;
  }
}

```

---

