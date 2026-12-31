# Dangerous Pattern to Avoid

<div

  dangerouslySetInnerHTML={{

    \_\_html: userInput,

  }}

/>

If:

userInput =

  '<script>alert("XSS")</script>';

the script may execute.

---

