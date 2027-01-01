# Problem Statement

Animating dynamic-height elements (like accordions) from `height: 0` to `height: auto` has historically required JavaScript measurements or hacky `max-height` values.

With modern CSS, the cleanest way is **interpolating CSS Grid rows from `0fr` to `1fr**`, or using native **`--radix-accordion-content-height` CSS variables**.

---

