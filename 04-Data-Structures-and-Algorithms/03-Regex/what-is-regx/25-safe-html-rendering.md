# Safe HTML Rendering

If HTML rendering is required:

npm install dompurify

import DOMPurify from "dompurify";

const safeHtml =

  DOMPurify.sanitize(userHtml);

<div

  dangerouslySetInnerHTML={{

    \_\_html: safeHtml,

  }}

/>

Enterprise guidance and HTML sanitisation libraries specifically recommend sanitising HTML rather than relying on regex. [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/sanitize-html/README.md?web=1)

---

