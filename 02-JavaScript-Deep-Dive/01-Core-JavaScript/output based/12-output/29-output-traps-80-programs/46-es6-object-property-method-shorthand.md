# ES6 Object Property & Method Shorthand (9.17.31 PM.png)

### 8. ES6 Object Property & Method Shorthand (`9.17.31 PM.png`)

The code demonstrates ES5 object syntax with redundant key-value pairs:

```javascript
const lang = 'js';
const lib = 'react';
const key = 'version';

const obj = {
  lang: lang,
  lib: lib,
  getLang: function() {}
};

```

* **Modern ES6 Shorthand Optimization:**

```javascript
const obj = {
  lang,                      // Property shorthand
  lib,                       // Property shorthand
  [key]: "18.0.0",           // Computed property name
  getLang() {}               // Method definition shorthand
};

```

---

