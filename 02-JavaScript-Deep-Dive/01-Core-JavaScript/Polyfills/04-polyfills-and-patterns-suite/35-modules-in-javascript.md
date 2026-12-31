# Modules in JavaScript

### 2. **Modules in JavaScript**

Modules allow you to split your code into separate files and import/export functionality between them. This helps to organize code, reduce duplication, and make it more maintainable.

#### Example

- **Exporting module:**

  ```javascript
  // utils.js
  export function sum(a, b) {
    return a + b;
  }

  export const pi = 3.14159;
  ```

- **Importing module:**

  ```javascript
  // main.js
  import { sum, pi } from './utils.js';

  console.log(sum(2, 3)); // 5
  console.log(pi); // 3.14159
  ```

Modules can be either ES6-style (using `import/export`) or CommonJS-style (using `require` in Node.js).

---

