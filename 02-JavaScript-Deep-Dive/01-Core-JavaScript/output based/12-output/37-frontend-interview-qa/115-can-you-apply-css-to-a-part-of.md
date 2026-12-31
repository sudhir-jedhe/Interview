# Can you apply CSS to a part of an HTML document only?

### 6. Can you apply CSS to a part of an HTML document only?

Yes, through multiple techniques:

* **Shadow DOM / Web Components (Strict Encapsulation):**
Attaching a Shadow Root scopes CSS completely. Styles declared inside do not leak out, and outer stylesheets do not penetrate inside:

```javascript
const shadow = container.attachShadow({ mode: 'open' });
shadow.innerHTML = `<style>p { color: red; }</style><p>Isolated Red Text</p>`;

```

* **CSS `@scope` (Native Modern CSS Scoping):**
Applies styles strictly between a root element and an optional slot/limit boundary:

```css
@scope (.card) to (.card-content) {
  p { color: blue; } /* Styles apply to .card, but stop at .card-content */
}

```

* **CSS Modules / BEM / Scoped Framework Styles:** Build tools rewrite selectors with unique hashes (e.g., `.button[data-v-123abc]`), simulating local scoping.
* **Deprecated Historical Feature:** The HTML5 `<style scoped>` attribute was previously specified to style only an enclosing parent element, but it was dropped from browser implementations.

---

