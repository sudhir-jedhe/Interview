# Senior Frontend Interview Question

### Validate Password Without Regex

function validatePassword(password) {

  return (

    /[A-Z]/.test(password) &&

    /[a-z]/.test(password) &&

    /\d/.test(password) &&

    /[@$!%*?&]/.test(password) &&

    password.length >= 8

  );

}

Interviewers often ask:

> "Would you use one complex regex or multiple simple regex checks?"

**Recommended Answer:**

> Multiple simple regex checks improve readability, maintainability, debugging, and error messaging compared to a single complex pattern.

Common regex syntax such as `\d`, `\w`, character classes, anchors (`^`, `$`), quantifiers (`+`, `*`, `{n}`) and validation patterns are documented in regex references and training materials. [[developer....ozilla.org]](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/write-regular-expressions/), [[JavaScript PPT-v2 2 | PDF]](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)

