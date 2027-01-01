# Question 6: How is JSX different from HTML?

### Question 6: How is JSX different from HTML?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** JSX compiles to JavaScript objects rather than raw HTML strings, requiring camelCased DOM attributes, `{}` for JavaScript expressions, explicit closing tags, and a single root return node.
- **Detailed Comparison:**

| Concern               | HTML                      | JSX                                      |
| --------------------- | ------------------------- | ---------------------------------------- |
| **CSS Class**         | `class="btn"`             | `className="btn"`                        |
| **Label Association** | `for="email"`             | `htmlFor="email"`                        |
| **Dynamic Values**    | String attributes         | `{expression}`                           |
| **Attribute Naming**  | Lowercase/kebab-case      | camelCase (except `aria-*` and `data-*`) |
| **Empty / Void Tags** | `<img src="...">` allowed | Must self-close: `<img src="..." />`     |

- **Example:**

```js
function LoginField() {
  return (
    <>
      <label htmlFor="user-input" className="label">
        Username
      </label>
      <input id="user-input" tabIndex={0} />
    </>
  );
}
```

- **Common Mistake:** Do not paste raw HTML into JSX without converting reserved words like `class` and `for` or closing void tags like `<br />` and `<input />`.

---
