# Notable CSS hacks / workarounds

### 5. Notable CSS hacks / workarounds

* **The Checkbox Hack:** Using a hidden `<input type="checkbox">` paired with the `:checked` pseudo-class and sibling combinator (`+` or `~`) to build pure-CSS accordion menus, light/dark mode switches, and modals without running a single line of JavaScript.
* **Intrinsic Aspect-Ratio Hack (Padding-Bottom):** Before native `aspect-ratio: 16 / 9` was standardized, creating fluid containers using `padding-bottom: 56.25%` (since vertical padding percentages are calculated relative to parent *width*).
* **Scrollbar Width Compensation:** Setting `scrollbar-gutter: stable` or calculating viewport differences (`calc(100vw - 100%)`) to eliminate page jumps when modal backdrops lock page scrolling.

---

