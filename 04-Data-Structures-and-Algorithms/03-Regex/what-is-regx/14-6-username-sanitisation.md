# 6\. Username Sanitisation

Allow:

- a-z
- A-Z
- 0-9
- underscore

function sanitizeUsername(input) {

  return input.replace(

    /[^a-zA-Z0-9_]/g,

    ""

  );

}

``

Example:

john@doe#123

↓

johndoe123

---

