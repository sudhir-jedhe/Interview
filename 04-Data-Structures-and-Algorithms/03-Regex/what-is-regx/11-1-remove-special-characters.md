# 1\. Remove Special Characters

Allow only:

- Letters
- Numbers
- Spaces
- Underscores
- Hyphens

function sanitizeInput(input) {

  return input.replace(/[^a-zA-Z0-9 \_-]/g, "");

}

console.log(

  sanitizeInput("Hello@#$ World!!")

);

// Hello World

Uses an allowlist approach, which is generally preferred for validation. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html), [[bing.com]](https://bing.com/search?q=regex+input+sanitization)

---

