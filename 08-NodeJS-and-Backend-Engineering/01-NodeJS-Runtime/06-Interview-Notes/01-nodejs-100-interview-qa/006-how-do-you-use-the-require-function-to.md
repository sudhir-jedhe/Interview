# How do you use the require() function to import a node module?

### 6. How do you use the `require()` function to import a node module?

`require()` is the CommonJS synchronous dependency resolver. It resolves paths, loads the script, wraps it in an execution function, runs it, and caches `module.exports`.

```javascript
// Built-in module
const path = require('path');

// Local module
const math = require('./math');

// Third-party package from node_modules
const lodash = require('lodash');

const fullPath = path.join(__dirname, 'uploads');

```

---

