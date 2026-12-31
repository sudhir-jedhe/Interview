# How do you change the direction of HTML text?

### 4. How do you change the direction of HTML text?

1. **HTML `dir` Attribute (Structural/Semantic - Preferred):**

* `<html dir="rtl">` sets document-wide direction (e.g., Arabic, Hebrew).
* `<p dir="ltr">` or `<p dir="auto">` (browser infers direction from the first strongly typed directional character).

1. **Bi-Directional Isolation Tag (`<bdi>`):**

* Isolates text that might have an unknown direction (e.g., user-generated names in an RTL layout) so it does not distort surrounding punctuation:

```html
<p>User <bdi>مرحبا</bdi>: 5 posts.</p>

```

1. **Bi-Directional Override Tag (`<bdo>`):**

* Forces a strict visual override of directional algorithms:

```html
<bdo dir="rtl">This text will render right-to-left character by character.</bdo>

```

1. **CSS (Presentational):** `direction: rtl; unicode-bidi: bidi-override;` (HTML attributes should always be preferred over CSS for text direction because direction affects content meaning).

---

