# 7\. File Name Sanitisation

Prevent invalid characters.

function sanitizeFileName(name) {

  return name.replace(

    /[<>:"/\|?*]/g,

    ""

  );

}

sanitizeFileName(

  "report<2026>.pdf"

);

// report2026.pdf

---

