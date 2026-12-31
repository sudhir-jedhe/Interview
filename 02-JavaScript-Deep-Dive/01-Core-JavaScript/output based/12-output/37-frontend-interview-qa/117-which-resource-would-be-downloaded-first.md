# Which resource would be downloaded first?

### 8. Which resource would be downloaded first?

Browsers prioritize resource downloads based on type and viewport relevance using an internal **Resource Fetch Priority** heuristic:

```html
Critical CSS in <head>  -->  Synchronous JS in <head>  -->  Visible <img> in Viewport  -->  <script defer>  -->  Off-screen <img> (lazy)

```

1. **Highest Priority:**

* CSS stylesheets in `<head>` (render-blocking).
* Synchronous `<script>` tags in `<head>`.
* Web fonts referenced by critical CSS (`rel="preload"` fonts execute immediately).

1. **Medium Priority:**

* Images located directly inside the initial above-the-fold viewport.
* `<script defer>` / `<script type="module">` scripts.

1. **Lowest Priority:**

* `<script async>` (executed as soon as downloaded, fetched with low/medium priority).
* Below-the-fold images (`loading="lazy"`).
* Prefetched resources (`<link rel="prefetch">`).

* *Manual Override:* You can explicitly influence download priority using the `fetchpriority` attribute (e.g., `<img src="hero.jpg" fetchpriority="high">`).

---

