# !typeof Operator Precedence with String Comparison (4.18.49 AM.png)

### 5. `!typeof` Operator Precedence with String Comparison (`4.18.49 AM.png`)

```javascript
const FOO = 'FrontendMaster';

console.log(!typeof FOO == 'object');
console.log(!typeof FOO == 'string');

```

* **Step-by-step:**

1. `typeof FOO` evaluates to `"string"`.
2. `!"string"` evaluates to `false` (non-empty strings are truthy).
3. `false == 'object'` $\rightarrow$ `false` (coerces to `0 == NaN`).
4. `false == 'string'` $\rightarrow$ `false` (coerces to `0 == NaN`).

* **Output:**

```text
false
false

```

---

