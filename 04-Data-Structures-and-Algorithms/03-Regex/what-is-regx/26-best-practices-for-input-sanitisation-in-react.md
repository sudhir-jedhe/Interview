# Best Practices for Input Sanitisation in React

## 1\. Use Allowlist Validation

✅ Good

const usernameRegex =

  /^[a-zA-Z0-9_]{3,20}$/;

❌ Bad

input.replace(/[<>]/g, "");

Allow only what is expected rather than trying to block every attack pattern. OWASP recommends allowlist-style validation where possible. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 2\. Validate on Both Client and Server

User

  ↓

React Validation

  ↓

API Validation

  ↓

Database

Never trust browser-side validation alone. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html), [[dotnet-C#-...guidelines | PDF]](https://persistentsystems.sharepoint.com/sites/intranet/D&OE/ProcessDocumentsRepository/dotnet-C#-coding-guidelines.pdf?web=1)

---

## 3\. Sanitize Input During Entry

Example:

const handleChange = (e) => {

  const cleaned =

    e.target.value.replace(

      /[^a-zA-Z0-9 ]/g,

      ""

    );

  setValue(cleaned);

};

Useful for:

- Names
- Search boxes
- Usernames

[[bing.com]](https://bing.com/search?q=regex+input+sanitization)

---

## 4\. Escape User-Supplied Regex

If users can search using text:

function escapeRegex(value) {

  return value.replace(

    /[.\*+?^${}()|[]\]/g,

    "\{{13-raw-markdown-3ae2ed6d-5b66-4a10-b77f-44f3d6639fd4}}amp;"

  );

}

This helps prevent regex injection and broken patterns. [[codingtechroom.com]](https://codingtechroom.com/question/sanitize-user-input-regex)

---

## 5\. Never Build SQL Queries from User Input

❌ Bad

const sql =

  `SELECT * FROM users</span></div><div class="scriptor-paragraph"><span attribution="{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;userInfo&quot;:{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;},&quot;timestamp&quot;:1784706000000,&quot;dataSource&quot;:0}">&nbsp;&nbsp; WHERE name='${name}'`;

✅ Good

db.query(

  "SELECT \* FROM users WHERE name=?",

  [name]

);

Security guidance recommends parameterised queries rather than sanitisation-based SQL protection. [[dotnet-C#-...guidelines | PDF]](https://persistentsystems.sharepoint.com/sites/intranet/D&OE/ProcessDocumentsRepository/dotnet-C#-coding-guidelines.pdf?web=1), [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 6\. Validate File Uploads

Check:

const allowedTypes = [

  "image/jpeg",

  "image/png",

  "image/webp",

];

Also validate on the backend.

---

## 7\. Validate Length

if (value.length > 100) {

  return;

}

Prevents abuse and large payload attacks.

OWASP recommends enforcing length constraints as part of input validation. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 8\. Never Trust URL Parameters

const id =

  Number(params.id);

``

Validate type, format and range before using.

---

