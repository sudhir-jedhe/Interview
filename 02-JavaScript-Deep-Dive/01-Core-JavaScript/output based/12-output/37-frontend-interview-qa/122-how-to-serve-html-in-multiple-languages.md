# How to serve HTML in multiple languages

### 13. How to serve HTML in multiple languages

1. **Root Language Tag:** Declare the language and text direction on the root element:

```html
<html lang="es" dir="ltr">

```

1. **SEO Metadata (`hreflang`):** Inform search engines about all alternate localized versions:

```html
<link rel="alternate" hreflang="en" href="https://example.com/en/page">
<link rel="alternate" hreflang="es" href="https://example.com/es/page">
<link rel="alternate" hreflang="x-default" href="https://example.com/page">

```

1. **URL Strategy:** Use clear subdirectories (`[example.com/fr/](https://example.com/fr/)`) or ccTLDs (`example.fr`) rather than URL query parameters or cookie-only switching so each version is uniquely crawlable.
2. **Encoding & Headers:** Always serve `Content-Type: text/html; charset=UTF-8` and configure the HTTP `Content-Language` header.
3. **Dynamic Formatting:** Format numbers, currencies, and dates on the client side using the browser's native `Intl` API.

---

