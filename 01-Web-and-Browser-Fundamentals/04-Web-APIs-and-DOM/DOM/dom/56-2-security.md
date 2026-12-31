# 2. Security

## The Biggest Difference

### Dangerous

```javascript
container.innerHTML = userInput;
```

If:

```javascript
userInput = "<script>alert('XSS')</script>";
```

the content may be interpreted as HTML and create security issues. Secure coding guidance specifically warns about using `innerHTML` with untrusted input and discusses HTML injection/XSS risks. [4](https://persistentsystemsnam.sharepoint.com/sites/KnowledgeCenter/Shared%20Documents/secure_coding.pdf?web=1)

---

### Safer

```javascript
const div = document.createElement("div");

div.textContent = userInput;
```

Output:

```html
<div>&lt;script&gt;alert('XSS')&lt;/script&gt;</div>
```

Rendered as text instead of executable markup. Secure coding guidance recommends using safe DOM APIs such as text-based insertion or DOM element creation where possible. [4](https://persistentsystemsnam.sharepoint.com/sites/KnowledgeCenter/Shared%20Documents/secure_coding.pdf?web=1)

---

## Architect Rule

```text
Trusted HTML
      ↓
innerHTML

Untrusted User Input
      ↓
createElement + textContent
```

[4](https://persistentsystemsnam.sharepoint.com/sites/KnowledgeCenter/Shared%20Documents/secure_coding.pdf?web=1)

---

