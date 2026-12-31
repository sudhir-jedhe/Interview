# Immediately Invoked Arrow Function in Template Literal (4.19.47 AM.png)

### 10. Immediately Invoked Arrow Function in Template Literal (`4.19.47 AM.png`)

```javascript
`${(x => x)('I love')} JS`;

```

* **Step-by-step:**

1. The IIFE `(x => x)('I love')` executes and returns `'I love'`.
2. The string interpolates with `' JS'`.

* **Output:** `"I love JS"`
