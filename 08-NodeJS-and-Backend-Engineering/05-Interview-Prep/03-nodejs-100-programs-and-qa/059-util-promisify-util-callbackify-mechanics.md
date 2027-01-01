# util.promisify() & util.callbackify() Mechanics

### 59. `util.promisify()` & `util.callbackify()` Mechanics

**Deep Dive:**
`util.promisify(fn)` converts Node-style error-first callbacks `(err, value) => ...` into Promise-returning functions:

* **Multi-Argument Callbacks:** Functions like `child_process.exec` pass `(err, stdout, stderr)`. Node attaches a special `[util.promisify.custom]` symbol on `exec` so `promisify(exec)` resolves to an object `{ stdout, stderr }` rather than dropping `stderr`.
* **Reverse Bridge:** `util.callbackify(asyncFn)` converts an `async` function back into an error-first callback function when integrating modern code into legacy callback-driven plugins.

```javascript
// custom-promisify.mjs
import { promisify } from "node:util";

function legacyLookup(key, cb) {
  setTimeout(() => cb(null, `val:${key}`, { cached: true }), 10);
}

legacyLookup[promisify.custom] = (key) =>
  new Promise((resolve, reject) => {
    legacyLookup(key, (err, value, meta) => {
      if (err) return reject(err);
      resolve({ value, meta });
    });
  });

const lookupAsync = promisify(legacyLookup);
console.log(await lookupAsync("user:42")); // { value: 'val:user:42', meta: { cached: true } }

```

---

