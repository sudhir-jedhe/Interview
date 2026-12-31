# Best Practices for Validating User Input

OWASP recommends validating input as early as possible and using **allowlists** rather than trying to block every bad pattern. [[cheatsheet....owasp.org]](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html), [[devguide.owasp.org]](https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/), [[owasp.deteact.com]](https://owasp.deteact.com/cheat/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 1\. Validate on Both Client and Server

Browser Validation

        +

API Validation

``

Never trust client-side validation alone. [[devguide.owasp.org]](https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/), [[owasp.deteact.com]](https://owasp.deteact.com/cheat/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 2\. Use Allowlist Validation

✅ Good

const usernameRegex =

  /^[a-zA-Z0-9_]{3,20}$/;

❌ Bad

value.includes("<script>");

Allow only expected input formats. [[devguide.owasp.org]](https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/), [[owasp.deteact.com]](https://owasp.deteact.com/cheat/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 3\. Validate Type, Length and Range

if (

  age < 18 ||

  age > 100

) {

  throw Error();

}

if (

  username.length > 20

) {

  throw Error();

}

OWASP explicitly recommends length and range validation. [[devguide.owasp.org]](https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/), [[owasp.deteact.com]](https://owasp.deteact.com/cheat/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 4\. Use Schema Validation Libraries

For React applications:

npm install zod

import { z } from "zod";

const UserSchema = z.object({

  email: z

    .string()

    .email(),

  age: z

    .number()

    .min(18),

});

Benefits:

- Reusable validation
- Type safety
- Better error handling

---

## 5\. Validate Email Correctly

const emailRegex =

  /^[^\s@]+@[^\s@]+.[^\s@]+$/;

Or use schema validation:

z.string().email()

---

## 6\. Validate File Uploads

Check:

file.type

file.size

file.extension

Example:

const allowedTypes = [

  "image/jpeg",

  "image/png",

  "image/webp",

];

OWASP recommends file validation beyond extension checks. [[devguide.owasp.org]](https://devguide.owasp.org/en/04-design/02-web-app-checklist/05-validate-inputs/)

---

## 7\. Escape User Input Used in Regex

function escapeRegex(str) {

  return str.replace(

    /[.\*+?^${}()|[]\]/g,

    "\{{22-raw-markdown-8e0b06f1-406f-43fe-b0db-0560a49a4b2c}}amp;"

  );

}

``

Prevents regex injection and broken searches.

---

## 8\. Encode on Output

Validation alone is not enough.

Validate Input

      +

Encode Output

OWASP treats output encoding as a complementary defence against injection attacks. [[deepwiki.com]](https://deepwiki.com/OWASP/CheatSheetSeries/4.5-input-validation-and-output-encoding), [[owasp.deteact.com]](https://owasp.deteact.com/cheat/cheatsheets/Input_Validation_Cheat_Sheet.html)

---

## 9\. Use React Hook Form + Zod (Recommended)

import { z } from "zod";

const schema = z.object({

  username: z

    .string()

    .min(3)

    .max(20),

  email: z

    .string()

    .email(),

});

This is a common enterprise React pattern, particularly aligned with your experience building reusable form and validation components in React applications. [Resume_Sudhir (2).pdf](https://persistentsystems-my.sharepoint.com/personal/sudhir_jedhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Resume_Sudhir%20%282%29.pdf?web=1&EntityRepresentationId=50419ff1-0696-4fde-92f3-8e3347c879e8) [[Resume_Sudhir (2) | PDF]](https://persistentsystems-my.sharepoint.com/personal/sudhir_jedhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Resume_Sudhir%20(2).pdf?web=1)

---

