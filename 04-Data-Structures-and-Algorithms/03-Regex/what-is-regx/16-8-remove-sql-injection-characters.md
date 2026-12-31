# 8\. Remove SQL Injection Characters

⚠️ Not a replacement for parameterised queries.

function sanitizeSqlInput(input) {

  return input.replace(

    /['";\]/g,

    ""

  );

}

Example:

admin'; DROP TABLE users;

↓

admin DROP TABLE users

Use parameterised queries instead of relying on sanitisation. [[dotnet-C#-...guidelines | PDF]](https://persistentsystems.sharepoint.com/sites/intranet/D&OE/ProcessDocumentsRepository/dotnet-C#-coding-guidelines.pdf?web=1), [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

