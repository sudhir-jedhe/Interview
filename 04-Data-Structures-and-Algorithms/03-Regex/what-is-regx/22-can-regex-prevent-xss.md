# Can Regex Prevent XSS?

**Short answer: No.**

Regex can help **detect or remove simple patterns**, but it **cannot reliably prevent XSS (Cross-Site Scripting)** because attackers can use countless encoding and obfuscation techniques. OWASP recommends input validation as a defence layer, but not as the primary XSS prevention mechanism. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html), [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/sanitize-html/README.md?web=1)

### ❌ Unsafe Approach

input.replace(/<script._?>._?</script>/gi, "");

Attackers can bypass this with:

<img src=x onerror=alert(=alert(1)>

<scr<script>ipt>alert(1)</scr</script>ipt>

![](../../../Assets/images/extracted/22-can-regex-prevent-xss-f95cf11d-01.png)

Regex alone is insufficient for these cases. [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/sanitize-html/README.md?web=1), [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

