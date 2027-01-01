# Question 20: What is a React Fragment?

### Question 20: What is a React Fragment?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A React Fragment (`<>...</>` or `<Fragment>...</Fragment>`) groups multiple sibling JSX elements without injecting an extra wrapper node into the real DOM.
- **Detailed Explanation:**
- Prevents breaking CSS Grid/Flexbox layouts or invalid HTML nesting (such as wrapping `<td>` elements inside a `<div>`).
- Use the explicit `<Fragment key="{item.id}">` syntax when returning grouped siblings inside a `.map()` loop.

- **Example:**

```js
import { Fragment } from "react";

function Glossary({ terms }) {
  return (
    <dl>
      {terms.map(({ id, term, def }) => (
        <Fragment key={id}>
          <dt>{term}</dt>
          <dd>{def}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
```

- **Interview Tip:** Fragments satisfy JSX's single-root rule while keeping the rendered DOM clean and semantic.

---
