# Layout Shift / CLS with Images (10.48.45 PM.jpg)

### 5. Layout Shift / CLS with Images (`10.48.45 PM.jpg`)

```html
<img height="200px" src="./og.png" />

```

* **Issue:** Setting `height="200px"` in HTML attributes without an explicit `width` attribute causes the browser not to know the aspect ratio before the image downloads. This leads to a **Cumulative Layout Shift (CLS)** where surrounding text (`Gracefully`) jumps abruptly when the image finishes loading.
* **Fix:** Provide both numerical dimensions or use CSS `aspect-ratio`:

```html
<img width="300" height="200" src="./og.png" />

```

---

