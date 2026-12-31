# Web, HTML, CSS, DOM & Browser Security — Quick Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Searchable Index:** [INDEX.md](INDEX.md) · **Start Lesson 1 →** [01-HTML/](01-HTML/README.md)

---

## 1. Critical Rendering Path (CRP)

```text
HTML ──▶ DOM Tree  ─┐
                    ├──▶ Render Tree ──▶ Layout (Reflow) ──▶ Paint ──▶ Composite (GPU)
CSS  ──▶ CSSOM Tree ┘
```

- **Layout (Reflow):** triggered by `width`, `height`, `top`, `left`, `margin`, `padding`, `font-size`.
- **Paint only:** triggered by `color`, `background`, `box-shadow`, `visibility`.
- **Composite only (fastest, 60fps):** `transform`, `opacity`, `filter` (offloaded to GPU layer).

---

## 2. CSS Specificity & Layout Quick Table

| Selector | Specificity `(ID, Class, Element)` |
| :--- | :---: |
| `!important` | Overrides normal cascade (avoid!) |
| Inline `style=""` | `(1, 0, 0, 0)` |
| `#header` | `(1, 0, 0)` |
| `.btn:hover[disabled]` | `(0, 3, 0)` |
| `div p::before` | `(0, 0, 3)` |
| `*` / `:where()` | `(0, 0, 0)` |

| Layout Need | Best Choice |
| :--- | :--- |
| 1D row **or** column alignment | **Flexbox** |
| 2D rows **and** columns / dashboards | **CSS Grid** |
| Responsive card grid without media queries | `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` |
| Sticky header inside scroll container | `position: sticky; top: 0` (no `overflow: hidden` ancestor) |

---

## 3. Core Web Security Threats

| Attack | Mechanism | Primary Defense |
| :--- | :--- | :--- |
| **XSS** | Injects attacker JS into DOM | Escape output, avoid `innerHTML`, strict **CSP** |
| **CSRF** | Tricks browser into sending cookies | `SameSite=Lax/Strict`, CSRF token, origin check |
| **Clickjacking** | Hidden `<iframe>` overlay | `Content-Security-Policy: frame-ancestors 'none'` |
| **CORS misuse** | Overly permissive `Access-Control-Allow-Origin` | Allowlist exact origins; never `*` with credentials |
| **MIME sniffing** | Browser guesses executable type | `X-Content-Type-Options: nosniff` |

---

## 4. Self-Check Quiz (Try Before Expanding!)

### Q1. `<script>` vs. `<script defer>` vs. `<script async>` — which guarantees execution order AND waits for HTML parsing?
<details><summary>Show Answer</summary>

`defer`. It downloads in parallel with HTML parsing and executes **in document order** right before `DOMContentLoaded`. `async` downloads in parallel but executes immediately on finish (order not guaranteed).
</details>

### Q2. Why do `transform: translateX(100px)` animations outperform `left: 100px`?
<details><summary>Show Answer</summary>

`left` triggers **Layout (reflow) → Paint → Composite** on the main thread every frame. `transform` skips Layout and Paint and runs on the **compositor thread** (GPU).
</details>

### Q3. Why is `event.target` different from `event.currentTarget`?
<details><summary>Show Answer</summary>

`event.target` is the deepest element that **originated** the event; `event.currentTarget` is the element the **event listener is attached to** (crucial for event delegation).
</details>

### Q4. Which CSS property creates a new stacking context unexpectedly?
<details><summary>Show Answer</summary>

Any of `opacity < 1`, `transform != none`, `filter != none`, `position: fixed/sticky`, `isolation: isolate`, or `z-index` on a flex/grid child.
</details>
