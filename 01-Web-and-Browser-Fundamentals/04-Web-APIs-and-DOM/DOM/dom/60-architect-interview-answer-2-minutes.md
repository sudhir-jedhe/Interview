# Architect Interview Answer (2 Minutes)

> `innerHTML` works by parsing an HTML string and generating DOM nodes, while `createElement()` builds DOM nodes programmatically. From a performance perspective, `innerHTML` can be efficient for inserting large static HTML blocks once, but frequent updates may require reparsing and recreating DOM structures. `createElement()` is generally better for incremental updates and preserving existing DOM state. From a security perspective, `innerHTML` can introduce XSS vulnerabilities when used with untrusted data, whereas `createElement()` combined with `textContent` safely renders user input as text. From a maintainability standpoint, `innerHTML` is concise for simple templates, but DOM APIs provide better structure, preserve event handlers and references, and scale better in complex applications. [2](https://www.javascripttutorial.net/javascript-dom/javascript-innerhtml-vs-createelement/)[3](https://stackoverflow.com/questions/2946656/advantages-of-createelement-over-innerhtml)[4](https://persistentsystemsnam.sharepoint.com/sites/KnowledgeCenter/Shared%20Documents/secure_coding.pdf?web=1)

---

## DOM Performance

### 4

**A page contains 50,000 rows in a data grid. Direct DOM rendering causes performance issues. Design a scalable solution.**

**Expected Discussion**

- Virtualization
- Windowing
- Infinite Scroll
- Intersection Observer
- React Virtualized / AG Grid

# Architect Question

## A page contains 50,000 rows in a data grid. Direct DOM rendering causes performance issues. Design a scalable solution

---

