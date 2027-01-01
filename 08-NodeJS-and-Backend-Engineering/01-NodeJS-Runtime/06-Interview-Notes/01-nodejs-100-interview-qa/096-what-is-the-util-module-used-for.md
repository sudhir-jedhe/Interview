# What is the util module used for?

### 96. What is the `util` module used for?

The `util` module provides internal utility functions, most notably:

* `util.promisify()`: Converts legacy error-first callback APIs into Promise-returning functions.
* `util.inspect()`: Returns detailed string representations of deep objects for debugging.

```javascript
const util = require('util');
const fs = require('fs');

const readFilePromise = util.promisify(fs.readFile);
readFilePromise('package.json', 'utf8').then(console.log);

```

---

