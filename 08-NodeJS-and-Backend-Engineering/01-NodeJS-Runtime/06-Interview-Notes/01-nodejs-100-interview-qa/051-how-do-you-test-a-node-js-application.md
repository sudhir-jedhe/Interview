# How do you test a Node.js application? Name some popular testing frameworks

### 51. How do you test a Node.js application? Name some popular testing frameworks

Use a testing runner/framework such as **Jest**, **Mocha** (paired with Chai), or the built-in `node:test` runner.

```javascript
// math.test.js (using built-in node:test runner available in modern Node)
const test = require('node:test');
const assert = require('node:assert/strict');

function add(a, b) { return a + b; }

test('add() sums numbers correctly', () => {
  assert.equal(add(2, 3), 5);
});

```

---

