# Standard Mode vs. Quirks Mode

### 14. Standard Mode vs. Quirks Mode

* **Standards Mode (Strict Mode):**
* Triggered by modern doctypes: `<!DOCTYPE html>`.
* The browser follows W3C/WHATWG specifications.
* Uses the **standard W3C Box Model** (`width` = content area only, excluding padding and border, unless overridden by `box-sizing: border-box`).

* **Quirks Mode:**
* Triggered by omitting the doctype or supplying legacy/invalid doctypes.
* The browser emulates legacy Netscape 4 and Internet Explorer 5 behavior.
* **Legacy Box Model:** `width` and `height` erroneously include padding and borders.
* **Font and Alignment Quirks:** Tables do not inherit parent font styles; images inside table cells gain automatic bottom margins; element sizing calculations deviate from specs.

* **Almost Standards Mode:** Triggered by older transitional doctypes; behaves like Standards Mode except for legacy vertical alignment handling of images inside table cells.

---

