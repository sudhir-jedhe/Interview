# How to Implement DOMPurify in React

**DOMPurify** is a widely used HTML sanitiser that removes dangerous HTML, SVG and MathML content before rendering, helping protect against XSS attacks. [[npmjs.com]](https://www.npmjs.com/package/dompurify), [[github.com]](https://github.com/cure53/DOMPurify)

## 1\. Install DOMPurify

npm install dompurify

DOMPurify is specifically designed to sanitise HTML and remove dangerous content that could lead to XSS. [[npmjs.com]](https://www.npmjs.com/package/dompurify), [[dompurify.org]](https://dompurify.org/)

---

## 2\. Basic Usage

### Unsafe HTML

const dirtyHtml = `</span></div><div class="scriptor-paragraph"><span attribution="{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;userInfo&quot;:{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;},&quot;timestamp&quot;:1784706000000,&quot;dataSource&quot;:0}">&nbsp; &lt;h1&gt;Hello&lt;/h1&gt;</span></div><div class="scriptor-paragraph"><span attribution="{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;userInfo&quot;:{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;},&quot;timestamp&quot;:1784706000000,&quot;dataSource&quot;:0}">&nbsp; &lt;script&gt;alert("XSS")&lt;/script&gt;</span></div><div class="scriptor-paragraph"><span attribution="{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;userInfo&quot;:{&quot;name&quot;:&quot;Copilot&quot;,&quot;oid&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;,&quot;id&quot;:&quot;E64C3D4F-5E12-4514-AD9B-893A6FAFD00C&quot;},&quot;timestamp&quot;:1784706000000,&quot;dataSource&quot;:0}">`;

### Sanitise Before Rendering

import DOMPurify from "dompurify";

const cleanHtml =

  DOMPurify.sanitize(dirtyHtml);

<div

  dangerouslySetInnerHTML={{

    \_\_html: cleanHtml,

  }}

/>

DOMPurify removes dangerous tags and attributes before the content is inserted into the DOM. [[bing.com]](https://bing.com/search?q=DOMPurify+React+sanitize+HTML), [[npmjs.com]](https://www.npmjs.com/package/dompurify)

---

## 3\. Create a Reusable SafeHtml Component

import DOMPurify from "dompurify";

function SafeHtml({ html }) {

  const sanitized =

    DOMPurify.sanitize(html);

  return (

    <div

      dangerouslySetInnerHTML={{

        \_\_html: sanitized,

      }}

    />

  );

}

export default SafeHtml;

Usage:

<SafeHtml html={userComment} />

---

## 4\. Restrict Allowed Tags

Allow only safe formatting tags:

const cleanHtml =

  DOMPurify.sanitize(html, {

    ALLOWED_TAGS: [

      "b",

      "i",

      "p",

      "ul",

      "li",

    ],

  });

``

DOMPurify supports configuration of allowed tags and attributes. [[bing.com]](https://bing.com/search?q=DOMPurify+React+sanitize+HTML)

---

## 5\. Restrict Attributes

const cleanHtml =

  DOMPurify.sanitize(html, {

    ALLOWED_ATTR: [

      "href",

      "target",

    ],

  });

``

---

## 6\. Enterprise Pattern

For CMS or Rich Text Editor content:

CKEditor

     ↓

API

     ↓

DOMPurify

     ↓

React Component

Never render raw HTML directly.

// Avoid

<div

  dangerouslySetInnerHTML={{

    \_\_html: apiHtml,

  }}

/>

Always sanitise first.

<div

  dangerouslySetInnerHTML={{

    \_\_html:

      DOMPurify.sanitize(apiHtml),

  }}

/>

[[stackoverflow.com]](https://stackoverflow.com/questions/69938112/how-to-sanitized-html-in-react), [[dev.to]](https://dev.to/joshydev/safely-handling-html-in-react-ba)

---

