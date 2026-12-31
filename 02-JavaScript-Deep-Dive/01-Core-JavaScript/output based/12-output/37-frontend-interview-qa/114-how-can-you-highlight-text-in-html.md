# How can you highlight text in HTML?

### 5. How can you highlight text in HTML?

* **The Semantic `<mark>` Element:**
The native `<mark>` tag represents highlighted or referenced text for relevance in another context (e.g., matching search terms inside results).

```html
<p>Search results for <mark>JavaScript</mark>:</p>

```

*Default styling:* Renders with a yellow background (`background-color: mark; color: marktext;`) that can be styled via CSS.

* **Presentational/Arbitrary Highlight:** Wrap the phrase in `<span class="highlight">` styled with CSS background colors when the highlight does not represent semantic relevance.

---

