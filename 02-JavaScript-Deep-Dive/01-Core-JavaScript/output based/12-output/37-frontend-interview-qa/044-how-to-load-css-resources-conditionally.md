# How to load CSS resources conditionally?

### 25. How to load CSS resources conditionally?

* **Via media attributes in HTML:**

```html
<link rel="stylesheet" href="mobile.css" media="(max-width: 600px)">

```

* **Dynamically with JavaScript:**

```javascript
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'dark-theme.css';
document.head.appendChild(link);

```

* **CSS `@import` (Performance anti-pattern):**

```css
@import url("desktop.css") screen and (min-width: 1024px);

```

---

