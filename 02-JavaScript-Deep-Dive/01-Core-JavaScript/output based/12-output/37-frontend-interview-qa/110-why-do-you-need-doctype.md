# Why do you need doctype?

### 1. Why do you need doctype?

A doctype declaration (`<!DOCTYPE html>`) is required to trigger **Standards Mode** in web browsers. Without it (or with an outdated doctype), the browser falls back into **Quirks Mode**, emulating non-standard behavior from the late 1990s (such as buggy CSS box-model sizing, altered table font inheritance, and non-standard inline layout handling). In modern HTML5, `<!DOCTYPE html>` is not a DTD reference, but a simple switch that ensures adherence to current W3C/WHATWG specifications.

---

