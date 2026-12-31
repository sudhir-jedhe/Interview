# Best way to create a DOM element: innerHTML vs createElement

### 10. Best way to create a DOM element: `innerHTML` vs `createElement`

| Consideration       | `document.createElement()`                                                        | `element.innerHTML`                                                                 |
| ------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **Security**        | **Safe from XSS**. User input assigned to `.textContent` is never parsed as code. | **High XSS risk** if concatenating unsanitized user data.                           |
| **Performance**     | Optimal for single/few elements or dynamic node references.                       | Faster for parsing large chunks of static, complex HTML at once.                    |
| **Event Listeners** | Existing event listeners inside target container remain intact.                   | **Destroys and re-parses** all child nodes, stripping all attached event listeners. |
| **Maintainability** | Provides direct JS references to append events or attributes immediately.         | Requires re-querying the DOM after insertion to attach logic.                       |

*Verdict:* Use `document.createElement` (or `<template>` tags) for dynamic components with event bindings. Use `innerHTML` (or `insertAdjacentHTML`) only with trusted/sanitized HTML templates.

---

