# Splitting with Regex Delimiters (10.52.58 PM.png)

### 9. Splitting with Regex Delimiters (`10.52.58 PM.png`)

To split by both comma `,` and semicolon `;`:

```javascript
const list = "apple, samsung;vivo";

// Split using RegExp matching either comma or semicolon (with optional whitespace)
const devices = list.split(/[,;]\s*/);

console.log(devices); // ['apple', 'samsung', 'vivo']

```

---

