# 10\. Escape Regex Special Characters

Common interview question.

If user types:

React.js?

And you build:

new RegExp(userInput)

it can break the regex.

Safe version:

function escapeRegex(input) {

  return input.replace(

    /[.\*+?^${}()|[]\]/g,

    "\{{18-raw-markdown-b4cdb7c6-2161-45ba-acef-77dbb19d1a50}}amp;"

  );

}

Example:

escapeRegex("React.js?");

Result:

React.js?

This prevents regex injection and unexpected matching behaviour. [[codingtechroom.com]](https://codingtechroom.com/question/sanitize-user-input-regex)

---

